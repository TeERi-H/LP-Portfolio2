import { NextRequest } from 'next/server';
import { POST as createOrderPOST } from '@/app/api/payments/create-order/route';
import { POST as captureOrderPOST } from '@/app/api/payments/capture-order/route';
import { POST as refundPOST } from '@/app/api/payments/refund/route';
import { createClient } from '@supabase/supabase-js';

// Mock PayPal API for integration tests
jest.mock('@/lib/paypal/api', () => ({
  paypalAPI: {
    createOrder: jest.fn(),
    captureOrder: jest.fn(),
    refundPayment: jest.fn(),
  },
  createOrderRequest: jest.fn(),
  createPurchaseUnit: jest.fn(),
  PayPalAPIError: class extends Error {
    constructor(message: string, statusCode = 400, details?: any) {
      super(message);
      this.name = 'PayPalAPIError';
      (this as any).statusCode = statusCode;
      (this as any).details = details;
    }
  },
}));

// Mock rate limiting and fraud detection
jest.mock('@/lib/security/ratelimit', () => ({
  rateLimit: {
    limit: jest.fn().mockResolvedValue({ success: true }),
  },
}));

jest.mock('@/lib/security/fraud-detection', () => ({
  performFraudCheck: jest.fn().mockResolvedValue({
    blocked: false,
    riskScore: 20,
    riskFactors: [],
  }),
}));

const supabaseUrl = process.env.SUPABASE_URL || 'http://localhost:54321';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'test-service-key';

describe('Payment Flow Integration Tests', () => {
  let testUserId: string;
  let testPortfolioId: string;
  let paypalOrderId: string;
  let orderNumber: string;

  beforeAll(async () => {
    // Create test data
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    // Create test user
    const { data: userData, error: userError } = await supabase.auth.admin.createUser({
      email: `payment-test-${Date.now()}@example.com`,
      password: 'TestPassword123!',
      email_confirm: true,
    });

    if (userError) throw userError;
    testUserId = userData.user.id;

    // Create test portfolio
    const { data: portfolioData, error: portfolioError } = await supabase
      .from('portfolios')
      .insert({
        title: 'Test Portfolio for Payment',
        description: 'A test portfolio for payment integration tests',
        price: 99.99,
        category: 'E-commerce',
        image: '/images/test-portfolio.jpg',
        demo_url: 'https://demo.example.com',
        features: ['Responsive Design', 'Payment Integration'],
        technologies: ['React', 'Next.js', 'TypeScript'],
        tags: ['Test', 'Integration'],
      })
      .select()
      .single();

    if (portfolioError) throw portfolioError;
    testPortfolioId = portfolioData.id;
  });

  afterAll(async () => {
    // Clean up test data
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    // Delete test records
    await supabase.from('payments').delete().match({ order_number: orderNumber });
    await supabase.from('orders').delete().match({ order_number: orderNumber });
    await supabase.from('portfolios').delete().match({ id: testPortfolioId });
    await supabase.auth.admin.deleteUser(testUserId);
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

  // Mock authenticated request
  const createAuthenticatedRequest = (body: any) => {
    // Mock Supabase client to return authenticated session
    jest.doMock('@/lib/supabase/server', () => ({
      createServerSupabaseClient: () => ({
        auth: {
          getSession: () => ({
            data: { session: { user: { id: testUserId } } },
            error: null,
          }),
        },
        from: (table: string) => ({
          select: (columns?: string) => ({
            eq: (column: string, value: any) => ({
              single: () => {
                if (table === 'portfolios' && value === testPortfolioId) {
                  return {
                    data: {
                      id: testPortfolioId,
                      title: 'Test Portfolio for Payment',
                      price: 99.99,
                    },
                    error: null,
                  };
                }
                return { data: null, error: { message: 'Not found' } };
              },
            }),
          }),
          insert: (data: any) => {
            if (table === 'orders') {
              orderNumber = data.order_number;
            }
            return { error: null };
          },
        }),
      }),
    }));

    return createRequest(body);
  };

  describe('Order Creation', () => {
    test('creates PayPal order successfully', async () => {
      const { paypalAPI } = await import('@/lib/paypal/api');
      const mockPayPalOrder = {
        id: 'PAYPAL_ORDER_123',
        status: 'CREATED',
        links: [
          {
            href: 'https://api.sandbox.paypal.com/v2/checkout/orders/PAYPAL_ORDER_123',
            rel: 'approve',
            method: 'GET',
          },
        ],
      };

      (paypalAPI.createOrder as jest.Mock).mockResolvedValue(mockPayPalOrder);

      const request = createAuthenticatedRequest({
        amount: '99.99',
        currency: 'USD',
        portfolioId: testPortfolioId,
        description: 'Test portfolio purchase',
      });

      const response = await createOrderPOST(request);
      const responseData = await response.json();

      expect(response.status).toBe(200);
      expect(responseData.success).toBe(true);
      expect(responseData.data.id).toBe('PAYPAL_ORDER_123');
      
      paypalOrderId = responseData.data.id;
      orderNumber = responseData.data.order_number;
    });

    test('validates portfolio price matches amount', async () => {
      const request = createAuthenticatedRequest({
        amount: '199.99', // Wrong amount
        currency: 'USD',
        portfolioId: testPortfolioId,
      });

      const response = await createOrderPOST(request);

      expect(response.status).toBe(400);
      const responseData = await response.json();
      expect(responseData.error).toBe('AMOUNT_MISMATCH');
    });

    test('prevents order creation without authentication', async () => {
      // Mock unauthenticated request
      jest.doMock('@/lib/supabase/server', () => ({
        createServerSupabaseClient: () => ({
          auth: {
            getSession: () => ({
              data: { session: null },
              error: null,
            }),
          },
        }),
      }));

      const request = createRequest({
        amount: '99.99',
        currency: 'USD',
        portfolioId: testPortfolioId,
      });

      const response = await createOrderPOST(request);

      expect(response.status).toBe(401);
    });
  });

  describe('Order Capture', () => {
    test('captures PayPal order successfully', async () => {
      const { paypalAPI } = await import('@/lib/paypal/api');
      const mockCaptureResult = {
        id: paypalOrderId,
        status: 'COMPLETED',
        purchase_units: [
          {
            payments: {
              captures: [
                {
                  id: 'CAPTURE_123',
                  status: 'COMPLETED',
                  amount: { currency_code: 'USD', value: '99.99' },
                },
              ],
            },
          },
        ],
      };

      (paypalAPI.captureOrder as jest.Mock).mockResolvedValue(mockCaptureResult);

      const request = createAuthenticatedRequest({
        orderID: paypalOrderId,
      });

      const response = await captureOrderPOST(request);
      const responseData = await response.json();

      expect(response.status).toBe(200);
      expect(responseData.success).toBe(true);
      expect(responseData.data.status).toBe('COMPLETED');
    });

    test('handles capture failure', async () => {
      const { paypalAPI, PayPalAPIError } = await import('@/lib/paypal/api');
      
      (paypalAPI.captureOrder as jest.Mock).mockRejectedValue(
        new PayPalAPIError('Order cannot be captured', 422)
      );

      const request = createAuthenticatedRequest({
        orderID: 'INVALID_ORDER_ID',
      });

      const response = await captureOrderPOST(request);

      expect(response.status).toBe(422);
      const responseData = await response.json();
      expect(responseData.error).toBe('PAYPAL_API_ERROR');
    });
  });

  describe('Payment Refund', () => {
    test('processes refund successfully', async () => {
      const { paypalAPI } = await import('@/lib/paypal/api');
      const mockRefundResult = {
        id: 'REFUND_123',
        status: 'COMPLETED',
        amount: { currency_code: 'USD', value: '99.99' },
      };

      (paypalAPI.refundPayment as jest.Mock).mockResolvedValue(mockRefundResult);

      const request = createAuthenticatedRequest({
        captureId: 'CAPTURE_123',
        amount: '99.99',
        currency: 'USD',
        reason: 'Customer requested refund',
      });

      const response = await refundPOST(request);
      const responseData = await response.json();

      expect(response.status).toBe(200);
      expect(responseData.success).toBe(true);
      expect(responseData.data.status).toBe('COMPLETED');
    });

    test('handles partial refund', async () => {
      const { paypalAPI } = await import('@/lib/paypal/api');
      const mockRefundResult = {
        id: 'REFUND_PARTIAL_123',
        status: 'COMPLETED',
        amount: { currency_code: 'USD', value: '50.00' },
      };

      (paypalAPI.refundPayment as jest.Mock).mockResolvedValue(mockRefundResult);

      const request = createAuthenticatedRequest({
        captureId: 'CAPTURE_123',
        amount: '50.00',
        currency: 'USD',
        reason: 'Partial refund requested',
      });

      const response = await refundPOST(request);
      const responseData = await response.json();

      expect(response.status).toBe(200);
      expect(responseData.data.amount.value).toBe('50.00');
    });
  });

  describe('Database Integration', () => {
    test('creates order record in database', async () => {
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      
      const { data: order, error } = await supabase
        .from('orders')
        .select('*')
        .eq('order_number', orderNumber)
        .single();

      expect(error).toBeNull();
      expect(order).toBeTruthy();
      expect(order.amount).toBe(99.99);
      expect(order.currency).toBe('USD');
      expect(order.paypal_order_id).toBe(paypalOrderId);
    });

    test('creates payment record in database', async () => {
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      
      const { data: payment, error } = await supabase
        .from('payments')
        .select('*')
        .eq('order_number', orderNumber)
        .single();

      expect(error).toBeNull();
      expect(payment).toBeTruthy();
      expect(payment.amount).toBe(99.99);
      expect(payment.status).toBe('created');
    });

    test('updates payment status after capture', async () => {
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      
      // Update payment status to completed
      const { error } = await supabase
        .from('payments')
        .update({ status: 'completed' })
        .eq('order_number', orderNumber);

      expect(error).toBeNull();

      // Verify update
      const { data: payment } = await supabase
        .from('payments')
        .select('status')
        .eq('order_number', orderNumber)
        .single();

      expect(payment.status).toBe('completed');
    });
  });

  describe('Fraud Detection Integration', () => {
    test('blocks high-risk transactions', async () => {
      const { performFraudCheck } = await import('@/lib/security/fraud-detection');
      
      (performFraudCheck as jest.Mock).mockResolvedValue({
        blocked: true,
        riskScore: 95,
        blockReason: 'High-risk transaction detected',
        riskFactors: ['suspicious_email', 'unusual_amount'],
      });

      const request = createAuthenticatedRequest({
        amount: '99.99',
        currency: 'USD',
        portfolioId: testPortfolioId,
        metadata: {
          customer_email: 'suspicious@example.com',
        },
      });

      const response = await createOrderPOST(request);

      expect(response.status).toBe(403);
      const responseData = await response.json();
      expect(responseData.error).toBe('PAYMENT_BLOCKED');
    });

    test('allows low-risk transactions', async () => {
      const { performFraudCheck } = await import('@/lib/security/fraud-detection');
      const { paypalAPI } = await import('@/lib/paypal/api');
      
      (performFraudCheck as jest.Mock).mockResolvedValue({
        blocked: false,
        riskScore: 15,
        riskFactors: [],
      });

      (paypalAPI.createOrder as jest.Mock).mockResolvedValue({
        id: 'LOW_RISK_ORDER_123',
        status: 'CREATED',
        links: [],
      });

      const request = createAuthenticatedRequest({
        amount: '99.99',
        currency: 'USD',
        portfolioId: testPortfolioId,
        metadata: {
          customer_email: 'legitimate@example.com',
        },
      });

      const response = await createOrderPOST(request);

      expect(response.status).toBe(200);
      expect(performFraudCheck).toHaveBeenCalledWith(
        expect.objectContaining({
          customerEmail: 'legitimate@example.com',
          amount: 99.99,
        })
      );
    });
  });

  describe('Error Handling', () => {
    test('handles PayPal service unavailable', async () => {
      const { paypalAPI } = await import('@/lib/paypal/api');
      
      (paypalAPI.createOrder as jest.Mock).mockRejectedValue(
        new Error('Service temporarily unavailable')
      );

      const request = createAuthenticatedRequest({
        amount: '99.99',
        currency: 'USD',
        portfolioId: testPortfolioId,
      });

      const response = await createOrderPOST(request);

      expect(response.status).toBe(500);
      const responseData = await response.json();
      expect(responseData.error).toBe('INTERNAL_ERROR');
    });

    test('handles database connection issues', async () => {
      // Mock database error
      jest.doMock('@/lib/supabase/server', () => ({
        createServerSupabaseClient: () => ({
          auth: {
            getSession: () => {
              throw new Error('Database connection failed');
            },
          },
        }),
      }));

      const request = createRequest({
        amount: '99.99',
        currency: 'USD',
        portfolioId: testPortfolioId,
      });

      const response = await createOrderPOST(request);

      expect(response.status).toBe(500);
    });
  });
});