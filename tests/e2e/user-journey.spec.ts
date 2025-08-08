import { test, expect, Page } from '@playwright/test';

// Test data
const TEST_USER = {
  email: `test-${Date.now()}@example.com`,
  password: 'TestPassword123!',
  name: 'Test User',
};

const TEST_CONTACT = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  company: 'Test Company',
  message: 'I am interested in your portfolio templates and would like to discuss a custom project.',
};

class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
  }

  async clickGetStarted() {
    await this.page.click('text=Get Started');
  }

  async navigateToPortfolio() {
    await this.page.click('text=Portfolio');
  }

  async navigateToContact() {
    await this.page.click('text=Contact');
  }

  async navigateToPricing() {
    await this.page.click('text=Pricing');
  }
}

class PortfolioPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/portfolio');
  }

  async filterByCategory(category: string) {
    await this.page.selectOption('[data-testid="category-filter"]', category);
  }

  async searchPortfolios(query: string) {
    await this.page.fill('[data-testid="search-input"]', query);
    await this.page.press('[data-testid="search-input"]', 'Enter');
  }

  async selectPortfolio(index: number = 0) {
    await this.page.click(`[data-testid="portfolio-card"]:nth-child(${index + 1}) [data-testid="view-details"]`);
  }

  async purchasePortfolio(index: number = 0) {
    await this.page.click(`[data-testid="portfolio-card"]:nth-child(${index + 1}) [data-testid="purchase-button"]`);
  }
}

class ContactPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/contact');
  }

  async fillContactForm(contact: typeof TEST_CONTACT) {
    await this.page.fill('[name="name"]', contact.name);
    await this.page.fill('[name="email"]', contact.email);
    await this.page.fill('[name="company"]', contact.company);
    await this.page.fill('[name="message"]', contact.message);
  }

  async submitForm() {
    await this.page.click('button[type="submit"]');
  }

  async expectSuccessMessage() {
    await expect(this.page.locator('[data-testid="success-message"]')).toBeVisible();
  }
}

class AuthPage {
  constructor(private page: Page) {}

  async gotoLogin() {
    await this.page.goto('/auth/login');
  }

  async gotoRegister() {
    await this.page.goto('/auth/register');
  }

  async login(email: string, password: string) {
    await this.page.fill('[name="email"]', email);
    await this.page.fill('[name="password"]', password);
    await this.page.click('button[type="submit"]');
  }

  async register(user: typeof TEST_USER) {
    await this.page.fill('[name="name"]', user.name);
    await this.page.fill('[name="email"]', user.email);
    await this.page.fill('[name="password"]', user.password);
    await this.page.click('button[type="submit"]');
  }

  async expectLoginSuccess() {
    await expect(this.page).toHaveURL('/dashboard');
  }

  async expectRegisterSuccess() {
    await expect(this.page.locator('[data-testid="registration-success"]')).toBeVisible();
  }
}

class CheckoutPage {
  constructor(private page: Page) {}

  async expectCheckoutPage() {
    await expect(this.page).toHaveURL(/\/checkout/);
  }

  async fillBillingInfo() {
    await this.page.fill('[name="billing.name"]', 'John Doe');
    await this.page.fill('[name="billing.email"]', 'john.doe@example.com');
    await this.page.fill('[name="billing.company"]', 'Test Company');
  }

  async selectPayPalPayment() {
    await this.page.click('[data-testid="paypal-payment-option"]');
  }

  async proceedToPayment() {
    await this.page.click('[data-testid="proceed-to-payment"]');
  }

  async expectPayPalButton() {
    await expect(this.page.locator('[data-testid="paypal-button"]')).toBeVisible();
  }

  // Mock PayPal payment completion
  async completePayPalPayment() {
    // In real tests, this would interact with PayPal sandbox
    await this.page.evaluate(() => {
      window.dispatchEvent(new CustomEvent('paypal-payment-success', {
        detail: { orderID: 'TEST_ORDER_123' }
      }));
    });
  }

  async expectPaymentSuccess() {
    await expect(this.page.locator('[data-testid="payment-success"]')).toBeVisible();
  }
}

test.describe('Complete User Journey', () => {
  let homePage: HomePage;
  let portfolioPage: PortfolioPage;
  let contactPage: ContactPage;
  let authPage: AuthPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    portfolioPage = new PortfolioPage(page);
    contactPage = new ContactPage(page);
    authPage = new AuthPage(page);
    checkoutPage = new CheckoutPage(page);
  });

  test('Visitor browses and contacts - Complete Journey', async ({ page }) => {
    // 1. Visit homepage
    await homePage.goto();
    await expect(page).toHaveTitle(/LP Portfolio/);

    // 2. Navigate through sections
    await homePage.navigateToPortfolio();
    await expect(page).toHaveURL(/\/portfolio/);

    // 3. Browse portfolios
    await portfolioPage.searchPortfolios('e-commerce');
    await expect(page.locator('[data-testid="portfolio-card"]')).toHaveCount.greaterThan(0);

    // 4. Filter by category
    await portfolioPage.filterByCategory('E-commerce');
    await page.waitForLoadState('networkidle');

    // 5. View portfolio details
    await portfolioPage.selectPortfolio(0);
    await expect(page.locator('[data-testid="portfolio-detail"]')).toBeVisible();

    // 6. Navigate to contact
    await homePage.navigateToContact();

    // 7. Fill and submit contact form
    await contactPage.fillContactForm(TEST_CONTACT);
    await contactPage.submitForm();
    await contactPage.expectSuccessMessage();

    // 8. Navigate to pricing
    await homePage.navigateToPricing();
    await expect(page).toHaveURL(/\/pricing/);
    await expect(page.locator('[data-testid="pricing-plans"]')).toBeVisible();

    // 9. View testimonials or portfolio samples
    await expect(page.locator('[data-testid="portfolio-samples"]')).toBeVisible();
  });

  test('User registration and authentication flow', async ({ page }) => {
    // 1. Go to registration page
    await authPage.gotoRegister();

    // 2. Register new user
    await authPage.register(TEST_USER);
    await authPage.expectRegisterSuccess();

    // 3. Go to login page
    await authPage.gotoLogin();

    // 4. Login with registered credentials
    await authPage.login(TEST_USER.email, TEST_USER.password);
    await authPage.expectLoginSuccess();

    // 5. Verify user is authenticated
    await expect(page.locator('[data-testid="user-menu"]')).toBeVisible();
    await expect(page.locator('[data-testid="logout-button"]')).toBeVisible();

    // 6. Access protected routes
    await page.goto('/admin/dashboard');
    await expect(page.locator('[data-testid="admin-dashboard"]')).toBeVisible();

    // 7. Logout
    await page.click('[data-testid="logout-button"]');
    await expect(page).toHaveURL('/');
  });

  test('Complete purchase flow with PayPal', async ({ page }) => {
    // 1. Login first
    await authPage.gotoLogin();
    await authPage.login(TEST_USER.email, TEST_USER.password);
    await authPage.expectLoginSuccess();

    // 2. Browse portfolios
    await portfolioPage.goto();
    await expect(page.locator('[data-testid="portfolio-card"]')).toHaveCount.greaterThan(0);

    // 3. Select and purchase a portfolio
    await portfolioPage.purchasePortfolio(0);
    await checkoutPage.expectCheckoutPage();

    // 4. Fill billing information
    await checkoutPage.fillBillingInfo();

    // 5. Select PayPal payment
    await checkoutPage.selectPayPalPayment();
    await checkoutPage.expectPayPalButton();

    // 6. Proceed to payment
    await checkoutPage.proceedToPayment();

    // 7. Complete PayPal payment (mocked)
    await checkoutPage.completePayPalPayment();
    await checkoutPage.expectPaymentSuccess();

    // 8. Verify order in dashboard
    await page.goto('/admin/orders');
    await expect(page.locator('[data-testid="order-list"]')).toBeVisible();
    await expect(page.locator('[data-testid="recent-order"]').first()).toContainText('TEST_ORDER_123');
  });

  test('Admin dashboard functionality', async ({ page }) => {
    // 1. Login as admin
    await authPage.gotoLogin();
    await authPage.login('admin@example.com', 'AdminPassword123!');

    // 2. Access admin dashboard
    await page.goto('/admin/dashboard');
    await expect(page.locator('[data-testid="admin-dashboard"]')).toBeVisible();

    // 3. View analytics
    await page.click('[data-testid="analytics-tab"]');
    await expect(page.locator('[data-testid="analytics-charts"]')).toBeVisible();

    // 4. Manage portfolios
    await page.click('[data-testid="portfolios-tab"]');
    await expect(page.locator('[data-testid="portfolio-management"]')).toBeVisible();

    // 5. View orders
    await page.click('[data-testid="orders-tab"]');
    await expect(page.locator('[data-testid="orders-table"]')).toBeVisible();

    // 6. Check settings
    await page.click('[data-testid="settings-tab"]');
    await expect(page.locator('[data-testid="settings-form"]')).toBeVisible();
  });

  test('Mobile responsive design', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // 1. Visit homepage on mobile
    await homePage.goto();
    await expect(page.locator('[data-testid="mobile-menu-button"]')).toBeVisible();

    // 2. Open mobile menu
    await page.click('[data-testid="mobile-menu-button"]');
    await expect(page.locator('[data-testid="mobile-menu"]')).toBeVisible();

    // 3. Navigate through mobile menu
    await page.click('[data-testid="mobile-menu"] a[href="/portfolio"]');
    await expect(page).toHaveURL(/\/portfolio/);

    // 4. Test portfolio grid on mobile
    await expect(page.locator('[data-testid="portfolio-grid"]')).toBeVisible();
    
    // 5. Test contact form on mobile
    await page.click('[data-testid="mobile-menu-button"]');
    await page.click('[data-testid="mobile-menu"] a[href="/contact"]');
    
    await contactPage.fillContactForm(TEST_CONTACT);
    await contactPage.submitForm();
    await contactPage.expectSuccessMessage();
  });

  test('Accessibility compliance', async ({ page }) => {
    // 1. Visit homepage
    await homePage.goto();

    // 2. Check for proper heading hierarchy
    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);

    // 3. Check for alt text on images
    const images = await page.locator('img').all();
    for (const image of images) {
      const alt = await image.getAttribute('alt');
      expect(alt).toBeTruthy();
    }

    // 4. Check for proper form labels
    await contactPage.goto();
    const inputs = await page.locator('input, textarea, select').all();
    for (const input of inputs) {
      const id = await input.getAttribute('id');
      if (id) {
        const label = page.locator(`label[for="${id}"]`);
        await expect(label).toBeVisible();
      }
    }

    // 5. Check keyboard navigation
    await page.keyboard.press('Tab');
    const focusedElement = await page.evaluate(() => document.activeElement?.tagName);
    expect(['A', 'BUTTON', 'INPUT'].includes(focusedElement || '')).toBeTruthy();

    // 6. Check color contrast (basic check)
    const backgroundColor = await page.evaluate(() => {
      const body = document.body;
      return window.getComputedStyle(body).backgroundColor;
    });
    expect(backgroundColor).toBeTruthy();
  });

  test('Performance and loading', async ({ page }) => {
    // 1. Measure page load time
    const startTime = Date.now();
    await homePage.goto();
    const loadTime = Date.now() - startTime;
    
    // Should load within 3 seconds
    expect(loadTime).toBeLessThan(3000);

    // 2. Check for lazy loading of images
    await expect(page.locator('[data-testid="portfolio-image"][loading="lazy"]')).toHaveCount.greaterThan(0);

    // 3. Verify critical resources are loaded
    await expect(page.locator('[data-testid="hero-section"]')).toBeVisible();
    await expect(page.locator('[data-testid="navigation"]')).toBeVisible();

    // 4. Test infinite scroll or pagination
    await portfolioPage.goto();
    const initialPortfolioCount = await page.locator('[data-testid="portfolio-card"]').count();
    
    // Scroll to bottom
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2000);
    
    const finalPortfolioCount = await page.locator('[data-testid="portfolio-card"]').count();
    expect(finalPortfolioCount).toBeGreaterThanOrEqual(initialPortfolioCount);
  });

  test('Error handling and edge cases', async ({ page }) => {
    // 1. Test 404 page
    await page.goto('/non-existent-page');
    await expect(page.locator('[data-testid="404-page"]')).toBeVisible();

    // 2. Test network failure simulation
    await page.route('**/api/contact', route => route.abort());
    await contactPage.goto();
    await contactPage.fillContactForm(TEST_CONTACT);
    await contactPage.submitForm();
    await expect(page.locator('[data-testid="error-message"]')).toBeVisible();

    // 3. Test form validation
    await page.unroute('**/api/contact');
    await contactPage.goto();
    await page.fill('[name="email"]', 'invalid-email');
    await contactPage.submitForm();
    await expect(page.locator('[data-testid="email-error"]')).toBeVisible();

    // 4. Test empty search results
    await portfolioPage.goto();
    await portfolioPage.searchPortfolios('nonexistentquery12345');
    await expect(page.locator('[data-testid="no-results"]')).toBeVisible();

    // 5. Test payment failure
    await authPage.gotoLogin();
    await authPage.login(TEST_USER.email, TEST_USER.password);
    await portfolioPage.goto();
    await portfolioPage.purchasePortfolio(0);
    
    // Mock payment failure
    await page.evaluate(() => {
      window.dispatchEvent(new CustomEvent('paypal-payment-error', {
        detail: { error: 'Payment failed' }
      }));
    });
    
    await expect(page.locator('[data-testid="payment-error"]')).toBeVisible();
  });
});