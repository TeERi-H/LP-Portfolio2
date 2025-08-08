import { NextRequest } from 'next/server';
import { POST } from '@/app/api/auth/login/route';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { rateLimit } from '@/lib/security/ratelimit';

// Mock dependencies
jest.mock('@/lib/supabase/server');
jest.mock('@/lib/security/ratelimit');

const mockSupabaseClient = {
  auth: {
    signInWithPassword: jest.fn(),
  },
};

describe('/api/auth/login', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    
    (createServerSupabaseClient as jest.Mock).mockReturnValue(mockSupabaseClient);
    (rateLimit.limit as jest.Mock).mockResolvedValue({ success: true });
  });

  const createRequest = (body: any, ip = '127.0.0.1') => {
    return {
      json: async () => body,
      ip,
    } as unknown as NextRequest;
  };

  test('logs in successfully with valid credentials', async () => {
    const mockUser = {
      id: 'user123',
      email: 'test@example.com',
      user_metadata: { name: 'Test User' },
    };

    const mockSession = {
      access_token: 'access_token_123',
      refresh_token: 'refresh_token_123',
      expires_in: 3600,
    };

    mockSupabaseClient.auth.signInWithPassword.mockResolvedValue({
      data: { user: mockUser, session: mockSession },
      error: null,
    });

    const request = createRequest({
      email: 'test@example.com',
      password: 'validpassword123',
    });

    const response = await POST(request);
    const responseData = await response.json();

    expect(response.status).toBe(200);
    expect(responseData.success).toBe(true);
    expect(responseData.data.user.email).toBe('test@example.com');
    expect(responseData.data.session.access_token).toBe('access_token_123');
  });

  test('returns 429 when rate limit exceeded', async () => {
    (rateLimit.limit as jest.Mock).mockResolvedValue({ success: false });

    const request = createRequest({
      email: 'test@example.com',
      password: 'password123',
    });

    const response = await POST(request);

    expect(response.status).toBe(429);
    const responseData = await response.json();
    expect(responseData.error).toBe('RATE_LIMIT_EXCEEDED');
  });

  test('returns 401 with invalid credentials', async () => {
    mockSupabaseClient.auth.signInWithPassword.mockResolvedValue({
      data: { user: null, session: null },
      error: { message: 'Invalid login credentials' },
    });

    const request = createRequest({
      email: 'test@example.com',
      password: 'wrongpassword',
    });

    const response = await POST(request);

    expect(response.status).toBe(401);
    const responseData = await response.json();
    expect(responseData.error).toBe('INVALID_CREDENTIALS');
  });

  test('returns 400 with missing email', async () => {
    const request = createRequest({
      password: 'password123',
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    const responseData = await response.json();
    expect(responseData.error).toBe('VALIDATION_ERROR');
  });

  test('returns 400 with missing password', async () => {
    const request = createRequest({
      email: 'test@example.com',
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    const responseData = await response.json();
    expect(responseData.error).toBe('VALIDATION_ERROR');
  });

  test('returns 400 with invalid email format', async () => {
    const request = createRequest({
      email: 'invalid-email',
      password: 'password123',
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    const responseData = await response.json();
    expect(responseData.error).toBe('VALIDATION_ERROR');
  });

  test('returns 400 with weak password', async () => {
    const request = createRequest({
      email: 'test@example.com',
      password: '123',
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    const responseData = await response.json();
    expect(responseData.error).toBe('VALIDATION_ERROR');
  });

  test('handles network errors gracefully', async () => {
    mockSupabaseClient.auth.signInWithPassword.mockRejectedValue(
      new Error('Network error')
    );

    const request = createRequest({
      email: 'test@example.com',
      password: 'password123',
    });

    const response = await POST(request);

    expect(response.status).toBe(500);
    const responseData = await response.json();
    expect(responseData.error).toBe('INTERNAL_ERROR');
  });

  test('calls rate limiting with correct parameters', async () => {
    const request = createRequest({
      email: 'test@example.com',
      password: 'password123',
    }, '192.168.1.1');

    await POST(request);

    expect(rateLimit.limit).toHaveBeenCalledWith('auth-login', '192.168.1.1');
  });

  test('uses anonymous identifier when IP is missing', async () => {
    const request = {
      json: async () => ({
        email: 'test@example.com',
        password: 'password123',
      }),
      ip: undefined,
    } as unknown as NextRequest;

    await POST(request);

    expect(rateLimit.limit).toHaveBeenCalledWith('auth-login', 'anonymous');
  });

  test('handles account locked error', async () => {
    mockSupabaseClient.auth.signInWithPassword.mockResolvedValue({
      data: { user: null, session: null },
      error: { message: 'Account temporarily locked' },
    });

    const request = createRequest({
      email: 'test@example.com',
      password: 'password123',
    });

    const response = await POST(request);

    expect(response.status).toBe(423);
    const responseData = await response.json();
    expect(responseData.error).toBe('ACCOUNT_LOCKED');
  });

  test('handles email not confirmed error', async () => {
    mockSupabaseClient.auth.signInWithPassword.mockResolvedValue({
      data: { user: null, session: null },
      error: { message: 'Email not confirmed' },
    });

    const request = createRequest({
      email: 'test@example.com',
      password: 'password123',
    });

    const response = await POST(request);

    expect(response.status).toBe(401);
    const responseData = await response.json();
    expect(responseData.error).toBe('EMAIL_NOT_CONFIRMED');
  });

  test('sanitizes user data in response', async () => {
    const mockUser = {
      id: 'user123',
      email: 'test@example.com',
      user_metadata: { name: 'Test User' },
      sensitive_field: 'should_not_be_exposed',
    };

    mockSupabaseClient.auth.signInWithPassword.mockResolvedValue({
      data: { 
        user: mockUser, 
        session: { access_token: 'token123' }
      },
      error: null,
    });

    const request = createRequest({
      email: 'test@example.com',
      password: 'password123',
    });

    const response = await POST(request);
    const responseData = await response.json();

    expect(responseData.data.user).not.toHaveProperty('sensitive_field');
    expect(responseData.data.user).toHaveProperty('id');
    expect(responseData.data.user).toHaveProperty('email');
  });
});