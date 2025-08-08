import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate, Trend, Counter } from 'k6/metrics';

// Custom metrics
const errorRate = new Rate('errors');
const responseTimeTrend = new Trend('response_time');
const requestCount = new Counter('requests');

// Test configuration
export const options = {
  stages: [
    { duration: '2m', target: 10 }, // Warm up
    { duration: '5m', target: 50 }, // Stay at 50 users
    { duration: '10m', target: 100 }, // Ramp up to 100 users
    { duration: '5m', target: 100 }, // Stay at 100 users
    { duration: '3m', target: 200 }, // Ramp up to 200 users
    { duration: '5m', target: 200 }, // Stay at 200 users
    { duration: '10m', target: 0 }, // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'], // 95% of requests under 2s
    http_req_failed: ['rate<0.1'], // Error rate under 10%
    errors: ['rate<0.1'],
    response_time: ['p(95)<2000'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

// Test data
const portfolioIds = ['1', '2', '3', '4', '5'];
const searchQueries = ['react', 'nextjs', 'ecommerce', 'portfolio', 'modern'];

export default function () {
  const testScenarios = [
    () => testHomepage(),
    () => testPortfolioListing(),
    () => testPortfolioDetail(),
    () => testContactForm(),
    () => testSearch(),
    () => testAPIEndpoints(),
  ];

  // Randomly select a test scenario
  const scenario = testScenarios[Math.floor(Math.random() * testScenarios.length)];
  scenario();

  sleep(Math.random() * 3 + 1); // Random sleep 1-4 seconds
}

function testHomepage() {
  group('Homepage Load Test', () => {
    const response = http.get(`${BASE_URL}/`);
    
    check(response, {
      'homepage status is 200': (r) => r.status === 200,
      'homepage loads in <2s': (r) => r.timings.duration < 2000,
      'homepage contains hero section': (r) => r.body.includes('hero-section'),
      'homepage contains navigation': (r) => r.body.includes('navigation'),
    });

    recordMetrics(response);
  });
}

function testPortfolioListing() {
  group('Portfolio Listing Test', () => {
    const response = http.get(`${BASE_URL}/portfolio`);
    
    check(response, {
      'portfolio page status is 200': (r) => r.status === 200,
      'portfolio page loads in <2s': (r) => r.timings.duration < 2000,
      'portfolio page contains grid': (r) => r.body.includes('portfolio-grid'),
      'portfolio page has pagination/filtering': (r) => r.body.includes('filter') || r.body.includes('pagination'),
    });

    recordMetrics(response);
  });
}

function testPortfolioDetail() {
  group('Portfolio Detail Test', () => {
    const portfolioId = portfolioIds[Math.floor(Math.random() * portfolioIds.length)];
    const response = http.get(`${BASE_URL}/portfolio/${portfolioId}`);
    
    check(response, {
      'portfolio detail status is 200 or 404': (r) => [200, 404].includes(r.status),
      'portfolio detail loads in <2s': (r) => r.timings.duration < 2000,
    });

    if (response.status === 200) {
      check(response, {
        'portfolio detail contains title': (r) => r.body.includes('portfolio-title'),
        'portfolio detail contains description': (r) => r.body.includes('portfolio-description'),
        'portfolio detail contains price': (r) => r.body.includes('price') || r.body.includes('$'),
      });
    }

    recordMetrics(response);
  });
}

function testContactForm() {
  group('Contact Form Test', () => {
    const response = http.get(`${BASE_URL}/contact`);
    
    check(response, {
      'contact page status is 200': (r) => r.status === 200,
      'contact page loads in <2s': (r) => r.timings.duration < 2000,
      'contact page contains form': (r) => r.body.includes('form') && r.body.includes('contact'),
    });

    recordMetrics(response);

    // Test form submission
    if (response.status === 200) {
      const formData = {
        name: 'Load Test User',
        email: 'loadtest@example.com',
        company: 'K6 Testing',
        message: 'This is a load test message',
      };

      const submitResponse = http.post(`${BASE_URL}/api/contact`, JSON.stringify(formData), {
        headers: { 'Content-Type': 'application/json' },
      });

      check(submitResponse, {
        'contact form submission status': (r) => [200, 201, 429].includes(r.status), // 429 for rate limiting
        'contact form submission time <3s': (r) => r.timings.duration < 3000,
      });

      recordMetrics(submitResponse);
    }
  });
}

function testSearch() {
  group('Search Functionality Test', () => {
    const query = searchQueries[Math.floor(Math.random() * searchQueries.length)];
    const response = http.get(`${BASE_URL}/api/portfolios?search=${query}`);
    
    check(response, {
      'search API status is 200': (r) => r.status === 200,
      'search API responds in <1s': (r) => r.timings.duration < 1000,
      'search API returns JSON': (r) => r.headers['Content-Type'] && r.headers['Content-Type'].includes('application/json'),
    });

    if (response.status === 200) {
      try {
        const data = JSON.parse(response.body);
        check(data, {
          'search results contain data array': (d) => Array.isArray(d.data),
          'search results have reasonable count': (d) => d.data.length >= 0 && d.data.length <= 50,
        });
      } catch (e) {
        errorRate.add(1);
      }
    }

    recordMetrics(response);
  });
}

function testAPIEndpoints() {
  group('API Endpoints Test', () => {
    const endpoints = [
      '/api/portfolios',
      '/api/analytics',
      '/api/portfolios/featured',
    ];

    const endpoint = endpoints[Math.floor(Math.random() * endpoints.length)];
    const response = http.get(`${BASE_URL}${endpoint}`);
    
    check(response, {
      'API endpoint status is 200 or 401/403': (r) => [200, 401, 403].includes(r.status),
      'API endpoint responds in <1.5s': (r) => r.timings.duration < 1500,
      'API endpoint returns JSON': (r) => {
        if (r.status === 200) {
          return r.headers['Content-Type'] && r.headers['Content-Type'].includes('application/json');
        }
        return true; // Skip check for non-200 responses
      },
    });

    recordMetrics(response);
  });
}

// Test authentication endpoints with rate limiting
function testAuthEndpoints() {
  group('Authentication Load Test', () => {
    const loginData = {
      email: 'loadtest@example.com',
      password: 'TestPassword123!',
    };

    const response = http.post(`${BASE_URL}/api/auth/login`, JSON.stringify(loginData), {
      headers: { 'Content-Type': 'application/json' },
    });

    check(response, {
      'auth endpoint responds': (r) => [200, 401, 429].includes(r.status), // Include rate limiting
      'auth endpoint responds in <2s': (r) => r.timings.duration < 2000,
    });

    recordMetrics(response);
  });
}

// Test payment endpoints (should be rate limited)
function testPaymentEndpoints() {
  group('Payment Endpoints Test', () => {
    const paymentData = {
      amount: '99.99',
      currency: 'USD',
      portfolioId: '1',
    };

    const response = http.post(`${BASE_URL}/api/payments/create-order`, JSON.stringify(paymentData), {
      headers: { 'Content-Type': 'application/json' },
    });

    check(response, {
      'payment endpoint responds with rate limit or auth error': (r) => [401, 429].includes(r.status),
      'payment endpoint responds quickly': (r) => r.timings.duration < 2000,
    });

    recordMetrics(response);
  });
}

function recordMetrics(response) {
  requestCount.add(1);
  responseTimeTrend.add(response.timings.duration);
  
  const isError = response.status >= 400 && response.status !== 401 && response.status !== 403 && response.status !== 429;
  errorRate.add(isError ? 1 : 0);
}

// Setup function - runs once at the beginning
export function setup() {
  console.log(`🚀 Starting load test against ${BASE_URL}`);
  
  // Verify the server is responding
  const response = http.get(`${BASE_URL}/`);
  if (response.status !== 200) {
    throw new Error(`Server not responding correctly. Status: ${response.status}`);
  }
  
  console.log('✅ Server is ready for load testing');
  return { baseUrl: BASE_URL };
}

// Teardown function - runs once at the end
export function teardown(data) {
  console.log('🏁 Load test completed');
  console.log(`📊 Total requests: ${requestCount.value}`);
  console.log(`❌ Error rate: ${(errorRate.rate * 100).toFixed(2)}%`);
  console.log(`⏱️ Average response time: ${responseTimeTrend.avg.toFixed(2)}ms`);
  console.log(`📈 95th percentile: ${responseTimeTrend.p95.toFixed(2)}ms`);
}

// Stress test scenario
export function stressTest() {
  const stressOptions = {
    stages: [
      { duration: '2m', target: 100 },
      { duration: '5m', target: 100 },
      { duration: '2m', target: 200 },
      { duration: '5m', target: 200 },
      { duration: '2m', target: 300 },
      { duration: '5m', target: 300 },
      { duration: '2m', target: 400 },
      { duration: '5m', target: 400 },
      { duration: '10m', target: 0 },
    ],
  };

  // More aggressive testing
  testHomepage();
  testPortfolioListing();
  testAPIEndpoints();
  
  sleep(Math.random() * 2 + 0.5); // Shorter sleep for stress test
}

// Spike test scenario
export function spikeTest() {
  const spikeOptions = {
    stages: [
      { duration: '10s', target: 100 },
      { duration: '1m', target: 100 },
      { duration: '10s', target: 1400 }, // Sudden spike
      { duration: '3m', target: 1400 },
      { duration: '10s', target: 100 },
      { duration: '3m', target: 100 },
      { duration: '10s', target: 0 },
    ],
  };

  // Quick succession of requests
  testHomepage();
  testPortfolioListing();
  
  sleep(0.1); // Very short sleep for spike test
}