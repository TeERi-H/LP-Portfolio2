import { NextRequest } from 'next/server';
import { POST } from '@/app/api/payments/create-order/route';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { paypalAPI } from '@/lib/paypal/api';
import { rateLimit } from '@/lib/security/ratelimit';
import { performFraudCheck } from '@/lib/security/fraud-detection';

// Mock dependencies
jest.mock('@/lib/supabase/server');
jest.mock('@/lib/paypal/api');
jest.mock('@/lib/security/ratelimit');
jest.mock('@/lib/security/fraud-detection');

const mockSupabaseClient = {
  auth: {
    getSession: jest.fn(),
  },
  from: jest.fn(() => ({
    select: jest.fn(() => ({
      eq: jest.fn(() => ({
        single: jest.fn(),
      })),
    })),
    insert: jest.fn(),
  })),
};

const mockPayPalOrder = {
  id: 'PAYPAL_ORDER_123',
  status: 'CREATED',
  links: [
    {
      href: 'https://api.sandbox.paypal.com/v2/checkout/orders/PAYPAL_ORDER_123',
      rel: 'self',
      method: 'GET',
    },
  ],
};

describe('/api/payments/create-order', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    
    (createServerSupabaseClient as jest.Mock).mockReturnValue(mockSupabaseClient);
    (rateLimit.limit as jest.Mock).mockResolvedValue({ success: true });
    (performFraudCheck as jest.Mock).mockResolvedValue({
      blocked: false,
      riskScore: 20,
      riskFactors: [],
    });
    (paypalAPI.createOrder as jest.Mock).mockResolvedValue(mockPayPalOrder);
    
    mockSupabaseClient.auth.getSession.mockResolvedValue({
      data: { session: { user: { id: 'user123' } } },
      error: null,
    });
    
    mockSupabaseClient.from().insert.mockResolvedValue({ error: null });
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

  test('creates order successfully with valid data', async () => {
    const requestBody = {
      amount: '100.00',
      currency: 'USD',
      portfolioId: 'portfolio123',
      description: 'Portfolio template purchase',
    };

    mockSupabaseClient.from().select().eq().single.mockResolvedValue({
      data: { id: 'portfolio123', title: 'Test Portfolio', price: 100 },
      error: null,
    });

    const request = createRequest(requestBody);
    const response = await POST(request);
    const responseData = await response.json();

    expect(response.status).toBe(200);
    expect(responseData.success).toBe(true);
    expect(responseData.data.id).toBe('PAYPAL_ORDER_123');
    expect(paypalAPI.createOrder).toHaveBeenCalled();
  });

  test('returns 429 when rate limit exceeded', async () => {
    (rateLimit.limit as jest.Mock).mockResolvedValue({ success: false });

    const request = createRequest({ amount: '100.00', currency: 'USD' });
    const response = await POST(request);

    expect(response.status).toBe(429);
    const responseData = await response.json();
    expect(responseData.error).toBe('RATE_LIMIT_EXCEEDED');
  });

  test('returns 401 when user not authenticated', async () => {
    mockSupabaseClient.auth.getSession.mockResolvedValue({
      data: { session: null },
      error: null,
    });

    const request = createRequest({ amount: '100.00', currency: 'USD' });
    const response = await POST(request);

    expect(response.status).toBe(401);
    const responseData = await response.json();
    expect(responseData.error).toBe('Authentication required');
  });

  test('returns 404 when portfolio not found', async () => {
    mockSupabaseClient.from().select().eq().single.mockResolvedValue({
      data: null,
      error: { message: 'Portfolio not found' },
    });

    const request = createRequest({
      amount: '100.00',
      currency: 'USD',
      portfolioId: 'nonexistent',
    });

    const response = await POST(request);

    expect(response.status).toBe(404);
    const responseData = await response.json();
    expect(responseData.error).toBe('Portfolio not found');
  });

  test('returns 400 when amount does not match portfolio price', async () => {
    mockSupabaseClient.from().select().eq().single.mockResolvedValue({
      data: { id: 'portfolio123', title: 'Test Portfolio', price: 200 },
      error: null,
    });

    const request = createRequest({
      amount: '100.00',
      currency: 'USD',
      portfolioId: 'portfolio123',
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    const responseData = await response.json();
    expect(responseData.error).toBe('AMOUNT_MISMATCH');
  });

  test('blocks payment when fraud detection triggers', async () => {
    (performFraudCheck as jest.Mock).mockResolvedValue({
      blocked: true,
      riskScore: 95,
      blockReason: 'High-risk transaction detected',
    });

    const request = createRequest({
      amount: '100.00',
      currency: 'USD',
      metadata: { customer_email: 'test@example.com' },
    });

    const response = await POST(request);

    expect(response.status).toBe(403);
    const responseData = await response.json();
    expect(responseData.error).toBe('PAYMENT_BLOCKED');
  });

  test('logs high-risk payments but allows them', async () => {
    const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
    
    (performFraudCheck as jest.Mock).mockResolvedValue({
      blocked: false,
      riskScore: 75,
      riskFactors: ['suspicious_email', 'unusual_amount'],
    });

    const request = createRequest({
      amount: '1000.00',
      currency: 'USD',
      metadata: { customer_email: 'suspicious@example.com' },
    });

    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(consoleSpy).toHaveBeenCalledWith(
      'High-risk payment detected:',
      expect.objectContaining({
        riskScore: 75,
        customerEmail: 'suspicious@example.com',
      })
    );

    consoleSpy.mockRestore();
  });

  test('handles validation errors', async () => {
    const request = createRequest({
      amount: 'invalid',
      currency: 'INVALID_CURRENCY',
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    const responseData = await response.json();
    expect(responseData.error).toBe('VALIDATION_ERROR');
  });

  test('handles PayPal API errors', async () => {
    const paypalError = new Error('PayPal API Error');
    paypalError.name = 'PayPalAPIError';
    (paypalError as any).statusCode = 400;
    (paypalError as any).details = { debug_id: 'abc123' };
    
    (paypalAPI.createOrder as jest.Mock).mockRejectedValue(paypalError);

    const request = createRequest({
      amount: '100.00',
      currency: 'USD',
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    const responseData = await response.json();
    expect(responseData.error).toBe('PAYPAL_API_ERROR');
  });

  test('creates order with items array', async () => {
    const requestBody = {
      amount: '150.00',
      currency: 'USD',
      items: [
        {
          name: 'Portfolio Template',
          unit_amount: { currency_code: 'USD', value: '150.00' },
          quantity: '1',
        },
      ],
    };

    const request = createRequest(requestBody);
    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(paypalAPI.createOrder).toHaveBeenCalledWith(
      expect.objectContaining({
        purchase_units: expect.arrayContaining([
          expect.objectContaining({
            items: requestBody.items,
          }),
        ]),
      })
    );
  });

  test('stores order in database with correct data', async () => {
    const request = createRequest({
      amount: '100.00',
      currency: 'USD',
      customerId: 'customer123',
    });

    await POST(request);

    expect(mockSupabaseClient.from).toHaveBeenCalledWith('orders');
    expect(mockSupabaseClient.from().insert).toHaveBeenCalledWith(
      expect.objectContaining({
        customer_id: 'customer123',
        amount: 100,
        currency: 'USD',
        paypal_order_id: 'PAYPAL_ORDER_123',
        status: 'inquiry',
        payment_status: 'pending',
      })
    );
  });

  test('continues execution even if database insertion fails', async () => {
    mockSupabaseClient.from().insert.mockResolvedValueOnce({
      error: { message: 'Database error' },
    });

    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

    const request = createRequest({
      amount: '100.00',
      currency: 'USD',
    });

    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(consoleSpy).toHaveBeenCalledWith('Database error:', expect.any(Object));

    consoleSpy.mockRestore();
  });
});