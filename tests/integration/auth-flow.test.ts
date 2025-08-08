import { createClient } from '@supabase/supabase-js';
import { NextRequest } from 'next/server';
import { POST as loginPOST } from '@/app/api/auth/login/route';
import { POST as registerPOST } from '@/app/api/auth/register/route';
import { POST as logoutPOST } from '@/app/api/auth/logout/route';

// Mock rate limiting for integration tests
jest.mock('@/lib/security/ratelimit', () => ({
  rateLimit: {
    limit: jest.fn().mockResolvedValue({ success: true }),
  },
}));

// Test database configuration
const supabaseUrl = process.env.SUPABASE_URL || 'http://localhost:54321';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'test-service-key';

describe('Authentication Flow Integration Tests', () => {
  let testEmail: string;
  let testPassword: string;
  let userId: string;

  beforeAll(() => {
    testEmail = `test-${Date.now()}@example.com`;
    testPassword = 'TestPassword123!';
  });

  afterAll(async () => {
    // Clean up test user if created
    if (userId) {
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      await supabase.auth.admin.deleteUser(userId);
    }
  });

  const createRequest = (body: any, headers: Record<string, string> = {}) => {
    return {
      json: async () => body,
      ip: '127.0.0.1',
      headers: {
        get: (key: string) => headers[key] || null,
      },
    } as unknown as NextRequest;
  };

  describe('User Registration', () => {
    test('registers new user successfully', async () => {
      const request = createRequest({
        email: testEmail,
        password: testPassword,
        name: 'Test User',
      });

      const response = await registerPOST(request);
      const responseData = await response.json();

      expect(response.status).toBe(201);
      expect(responseData.success).toBe(true);
      expect(responseData.data.user.email).toBe(testEmail);
      
      userId = responseData.data.user.id;
    });

    test('prevents duplicate registration', async () => {
      const request = createRequest({
        email: testEmail,
        password: testPassword,
        name: 'Test User Duplicate',
      });

      const response = await registerPOST(request);
      const responseData = await response.json();

      expect(response.status).toBe(400);
      expect(responseData.error).toBe('USER_ALREADY_EXISTS');
    });

    test('validates email format during registration', async () => {
      const request = createRequest({
        email: 'invalid-email-format',
        password: testPassword,
        name: 'Test User',
      });

      const response = await registerPOST(request);

      expect(response.status).toBe(400);
    });

    test('validates password strength during registration', async () => {
      const request = createRequest({
        email: 'another-test@example.com',
        password: '123',
        name: 'Test User',
      });

      const response = await registerPOST(request);

      expect(response.status).toBe(400);
    });
  });

  describe('User Login', () => {
    test('logs in with valid credentials', async () => {
      // First, confirm the user email (in real tests, this would be done via email)
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      await supabase.auth.admin.updateUserById(userId, {
        email_confirm: true,
      });

      const request = createRequest({
        email: testEmail,
        password: testPassword,
      });

      const response = await loginPOST(request);
      const responseData = await response.json();

      expect(response.status).toBe(200);
      expect(responseData.success).toBe(true);
      expect(responseData.data.user.email).toBe(testEmail);
      expect(responseData.data.session.access_token).toBeDefined();
    });

    test('rejects login with wrong password', async () => {
      const request = createRequest({
        email: testEmail,
        password: 'WrongPassword123!',
      });

      const response = await loginPOST(request);

      expect(response.status).toBe(401);
    });

    test('rejects login with non-existent email', async () => {
      const request = createRequest({
        email: 'nonexistent@example.com',
        password: testPassword,
      });

      const response = await loginPOST(request);

      expect(response.status).toBe(401);
    });
  });

  describe('Session Management', () => {
    let accessToken: string;
    let refreshToken: string;

    beforeAll(async () => {
      // Login to get tokens
      const request = createRequest({
        email: testEmail,
        password: testPassword,
      });

      const response = await loginPOST(request);
      const responseData = await response.json();

      accessToken = responseData.data.session.access_token;
      refreshToken = responseData.data.session.refresh_token;
    });

    test('handles token refresh', async () => {
      const request = createRequest({
        refresh_token: refreshToken,
      });

      const { POST: refreshPOST } = await import('@/app/api/auth/refresh/route');
      const response = await refreshPOST(request);
      const responseData = await response.json();

      expect(response.status).toBe(200);
      expect(responseData.success).toBe(true);
      expect(responseData.data.session.access_token).toBeDefined();
      expect(responseData.data.session.access_token).not.toBe(accessToken);
    });

    test('logs out successfully', async () => {
      const request = createRequest({}, {
        'authorization': `Bearer ${accessToken}`,
      });

      const response = await logoutPOST(request);
      const responseData = await response.json();

      expect(response.status).toBe(200);
      expect(responseData.success).toBe(true);
    });

    test('rejects requests with invalid token after logout', async () => {
      const request = createRequest({}, {
        'authorization': `Bearer ${accessToken}`,
      });

      // Try to access a protected endpoint
      const response = await logoutPOST(request);
      
      // The token should now be invalid
      expect(response.status).toBeGreaterThanOrEqual(401);
    });
  });

  describe('Password Reset Flow', () => {
    test('initiates password reset', async () => {
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      
      const { error } = await supabase.auth.resetPasswordForEmail(testEmail, {
        redirectTo: 'http://localhost:3000/auth/reset-password',
      });

      expect(error).toBeNull();
    });

    test('handles invalid email for password reset', async () => {
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      
      // This should not throw an error but also not send an email
      const { error } = await supabase.auth.resetPasswordForEmail('nonexistent@example.com');

      expect(error).toBeNull(); // Supabase doesn't expose if email exists for security
    });
  });

  describe('Account Security', () => {
    test('prevents brute force attacks with rate limiting', async () => {
      // Override rate limiting mock for this test
      const { rateLimit } = await import('@/lib/security/ratelimit');
      (rateLimit.limit as jest.Mock).mockResolvedValue({ success: false });

      const request = createRequest({
        email: testEmail,
        password: 'WrongPassword',
      });

      const response = await loginPOST(request);

      expect(response.status).toBe(429);

      // Restore mock
      (rateLimit.limit as jest.Mock).mockResolvedValue({ success: true });
    });

    test('validates session tokens', async () => {
      const request = createRequest({}, {
        'authorization': 'Bearer invalid_token',
      });

      const response = await logoutPOST(request);

      expect(response.status).toBeGreaterThanOrEqual(401);
    });
  });

  describe('User Profile Management', () => {
    test('updates user profile', async () => {
      // First login to get a valid session
      const loginRequest = createRequest({
        email: testEmail,
        password: testPassword,
      });

      const loginResponse = await loginPOST(loginRequest);
      const loginData = await loginResponse.json();
      const accessToken = loginData.data.session.access_token;

      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      
      const { error } = await supabase.auth.updateUser({
        data: { name: 'Updated Test User' }
      });

      expect(error).toBeNull();
    });

    test('validates profile data updates', async () => {
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      
      // Try to update with invalid data
      const { error } = await supabase.auth.updateUser({
        email: 'invalid-email-format'
      });

      expect(error).toBeTruthy();
    });
  });
});