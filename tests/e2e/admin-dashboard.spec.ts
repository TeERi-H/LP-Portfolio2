import { test, expect, Page } from '@playwright/test';

const ADMIN_USER = {
  email: 'admin@lp-portfolio.com',
  password: 'AdminSecure123!',
};

const TEST_PORTFOLIO = {
  title: 'E2E Test Portfolio',
  description: 'A portfolio created during E2E testing',
  price: 199.99,
  category: 'E-commerce',
  features: ['Responsive Design', 'Payment Integration', 'Admin Dashboard'],
  technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  tags: ['Modern', 'Professional', 'E-commerce'],
};

class AdminDashboard {
  constructor(private page: Page) {}

  async login() {
    await this.page.goto('/auth/login');
    await this.page.fill('[name="email"]', ADMIN_USER.email);
    await this.page.fill('[name="password"]', ADMIN_USER.password);
    await this.page.click('button[type="submit"]');
    await expect(this.page).toHaveURL('/admin/dashboard');
  }

  async goto() {
    await this.page.goto('/admin/dashboard');
  }

  async navigateToTab(tabName: string) {
    await this.page.click(`[data-testid="${tabName}-tab"]`);
  }

  async expectDashboardVisible() {
    await expect(this.page.locator('[data-testid="admin-dashboard"]')).toBeVisible();
  }
}

class PortfolioManagement {
  constructor(private page: Page) {}

  async createPortfolio(portfolio: typeof TEST_PORTFOLIO) {
    await this.page.click('[data-testid="create-portfolio-button"]');
    
    // Fill form
    await this.page.fill('[name="title"]', portfolio.title);
    await this.page.fill('[name="description"]', portfolio.description);
    await this.page.fill('[name="price"]', portfolio.price.toString());
    await this.page.selectOption('[name="category"]', portfolio.category);
    
    // Add features
    for (const feature of portfolio.features) {
      await this.page.fill('[data-testid="feature-input"]', feature);
      await this.page.click('[data-testid="add-feature-button"]');
    }
    
    // Add technologies
    for (const tech of portfolio.technologies) {
      await this.page.fill('[data-testid="technology-input"]', tech);
      await this.page.click('[data-testid="add-technology-button"]');
    }
    
    // Add tags
    for (const tag of portfolio.tags) {
      await this.page.fill('[data-testid="tag-input"]', tag);
      await this.page.click('[data-testid="add-tag-button"]');
    }
    
    // Upload image (mock)
    await this.page.setInputFiles('[data-testid="image-upload"]', {
      name: 'test-portfolio.jpg',
      mimeType: 'image/jpeg',
      buffer: Buffer.from('fake image data'),
    });
    
    await this.page.click('[data-testid="save-portfolio-button"]');
  }

  async editPortfolio(portfolioId: string, updates: Partial<typeof TEST_PORTFOLIO>) {
    await this.page.click(`[data-testid="edit-portfolio-${portfolioId}"]`);
    
    if (updates.title) {
      await this.page.fill('[name="title"]', updates.title);
    }
    if (updates.description) {
      await this.page.fill('[name="description"]', updates.description);
    }
    if (updates.price) {
      await this.page.fill('[name="price"]', updates.price.toString());
    }
    
    await this.page.click('[data-testid="save-portfolio-button"]');
  }

  async deletePortfolio(portfolioId: string) {
    await this.page.click(`[data-testid="delete-portfolio-${portfolioId}"]`);
    await this.page.click('[data-testid="confirm-delete-button"]');
  }

  async expectPortfolioExists(title: string) {
    await expect(this.page.locator(`[data-testid="portfolio-item"]:has-text("${title}")`)).toBeVisible();
  }

  async expectPortfolioNotExists(title: string) {
    await expect(this.page.locator(`[data-testid="portfolio-item"]:has-text("${title}")`)).not.toBeVisible();
  }
}

class OrderManagement {
  constructor(private page: Page) {}

  async viewOrderDetails(orderNumber: string) {
    await this.page.click(`[data-testid="order-${orderNumber}"]`);
  }

  async updateOrderStatus(orderNumber: string, status: string) {
    await this.page.click(`[data-testid="order-${orderNumber}"] [data-testid="status-dropdown"]`);
    await this.page.selectOption(`[data-testid="order-${orderNumber}"] [data-testid="status-dropdown"]`, status);
    await this.page.click(`[data-testid="update-status-${orderNumber}"]`);
  }

  async processRefund(orderNumber: string, amount: string) {
    await this.page.click(`[data-testid="refund-${orderNumber}"]`);
    await this.page.fill('[data-testid="refund-amount"]', amount);
    await this.page.fill('[data-testid="refund-reason"]', 'E2E test refund');
    await this.page.click('[data-testid="process-refund-button"]');
  }

  async expectOrderStatus(orderNumber: string, status: string) {
    await expect(this.page.locator(`[data-testid="order-${orderNumber}"] [data-testid="status"]`)).toContainText(status);
  }
}

class Analytics {
  constructor(private page: Page) {}

  async expectRevenueChart() {
    await expect(this.page.locator('[data-testid="revenue-chart"]')).toBeVisible();
  }

  async expectOrdersChart() {
    await expect(this.page.locator('[data-testid="orders-chart"]')).toBeVisible();
  }

  async expectTopPortfolios() {
    await expect(this.page.locator('[data-testid="top-portfolios"]')).toBeVisible();
  }

  async changeTimeRange(range: string) {
    await this.page.selectOption('[data-testid="time-range-selector"]', range);
    await this.page.waitForLoadState('networkidle');
  }

  async exportData(format: 'csv' | 'pdf') {
    await this.page.click(`[data-testid="export-${format}-button"]`);
    
    // Wait for download
    const downloadPromise = this.page.waitForEvent('download');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain(format);
  }
}

class Settings {
  constructor(private page: Page) {}

  async updateSiteSettings(settings: { siteName?: string; siteDescription?: string; contactEmail?: string }) {
    if (settings.siteName) {
      await this.page.fill('[name="siteName"]', settings.siteName);
    }
    if (settings.siteDescription) {
      await this.page.fill('[name="siteDescription"]', settings.siteDescription);
    }
    if (settings.contactEmail) {
      await this.page.fill('[name="contactEmail"]', settings.contactEmail);
    }
    
    await this.page.click('[data-testid="save-settings-button"]');
  }

  async updatePaymentSettings(settings: { paypalClientId?: string; currency?: string; taxRate?: string }) {
    await this.page.click('[data-testid="payment-settings-tab"]');
    
    if (settings.paypalClientId) {
      await this.page.fill('[name="paypalClientId"]', settings.paypalClientId);
    }
    if (settings.currency) {
      await this.page.selectOption('[name="currency"]', settings.currency);
    }
    if (settings.taxRate) {
      await this.page.fill('[name="taxRate"]', settings.taxRate);
    }
    
    await this.page.click('[data-testid="save-payment-settings-button"]');
  }

  async expectSuccessMessage() {
    await expect(this.page.locator('[data-testid="settings-success-message"]')).toBeVisible();
  }
}

test.describe('Admin Dashboard E2E Tests', () => {
  let adminDashboard: AdminDashboard;
  let portfolioManagement: PortfolioManagement;
  let orderManagement: OrderManagement;
  let analytics: Analytics;
  let settings: Settings;

  test.beforeEach(async ({ page }) => {
    adminDashboard = new AdminDashboard(page);
    portfolioManagement = new PortfolioManagement(page);
    orderManagement = new OrderManagement(page);
    analytics = new Analytics(page);
    settings = new Settings(page);

    await adminDashboard.login();
  });

  test('Dashboard overview displays correctly', async ({ page }) => {
    await adminDashboard.expectDashboardVisible();
    
    // Check key metrics are displayed
    await expect(page.locator('[data-testid="total-revenue"]')).toBeVisible();
    await expect(page.locator('[data-testid="total-orders"]')).toBeVisible();
    await expect(page.locator('[data-testid="total-portfolios"]')).toBeVisible();
    await expect(page.locator('[data-testid="conversion-rate"]')).toBeVisible();
    
    // Check recent activity
    await expect(page.locator('[data-testid="recent-orders"]')).toBeVisible();
    await expect(page.locator('[data-testid="recent-contacts"]')).toBeVisible();
  });

  test('Portfolio management workflow', async ({ page }) => {
    await adminDashboard.navigateToTab('portfolios');
    
    // Create new portfolio
    await portfolioManagement.createPortfolio(TEST_PORTFOLIO);
    await expect(page.locator('[data-testid="portfolio-created-success"]')).toBeVisible();
    await portfolioManagement.expectPortfolioExists(TEST_PORTFOLIO.title);
    
    // Edit portfolio
    const updatedTitle = 'Updated E2E Test Portfolio';
    await portfolioManagement.editPortfolio('1', { title: updatedTitle });
    await expect(page.locator('[data-testid="portfolio-updated-success"]')).toBeVisible();
    await portfolioManagement.expectPortfolioExists(updatedTitle);
    
    // Delete portfolio
    await portfolioManagement.deletePortfolio('1');
    await expect(page.locator('[data-testid="portfolio-deleted-success"]')).toBeVisible();
    await portfolioManagement.expectPortfolioNotExists(updatedTitle);
  });

  test('Order management functionality', async ({ page }) => {
    await adminDashboard.navigateToTab('orders');
    
    // Verify orders table is visible
    await expect(page.locator('[data-testid="orders-table"]')).toBeVisible();
    
    // Check if there are orders to manage
    const orderCount = await page.locator('[data-testid="order-row"]').count();
    
    if (orderCount > 0) {
      const firstOrderNumber = await page.locator('[data-testid="order-row"]').first().getAttribute('data-order-number');
      
      if (firstOrderNumber) {
        // View order details
        await orderManagement.viewOrderDetails(firstOrderNumber);
        await expect(page.locator('[data-testid="order-details"]')).toBeVisible();
        
        // Update order status
        await orderManagement.updateOrderStatus(firstOrderNumber, 'processing');
        await orderManagement.expectOrderStatus(firstOrderNumber, 'processing');
        
        // Process refund (if order allows it)
        const orderStatus = await page.locator(`[data-testid="order-${firstOrderNumber}"] [data-testid="status"]`).textContent();
        if (orderStatus?.includes('completed')) {
          await orderManagement.processRefund(firstOrderNumber, '50.00');
          await expect(page.locator('[data-testid="refund-success"]')).toBeVisible();
        }
      }
    }
  });

  test('Analytics and reporting', async ({ page }) => {
    await adminDashboard.navigateToTab('analytics');
    
    // Check charts are loaded
    await analytics.expectRevenueChart();
    await analytics.expectOrdersChart();
    await analytics.expectTopPortfolios();
    
    // Test time range filtering
    await analytics.changeTimeRange('last-30-days');
    await analytics.expectRevenueChart(); // Charts should update
    
    await analytics.changeTimeRange('last-year');
    await analytics.expectRevenueChart();
    
    // Test data export
    await analytics.exportData('csv');
    // await analytics.exportData('pdf'); // Enable if PDF export is implemented
  });

  test('Settings management', async ({ page }) => {
    await adminDashboard.navigateToTab('settings');
    
    // Update site settings
    await settings.updateSiteSettings({
      siteName: 'Updated LP Portfolio',
      siteDescription: 'Updated description for E2E testing',
      contactEmail: 'updated-contact@example.com',
    });
    await settings.expectSuccessMessage();
    
    // Update payment settings
    await settings.updatePaymentSettings({
      currency: 'EUR',
      taxRate: '21.0',
    });
    await settings.expectSuccessMessage();
    
    // Verify settings were saved
    await page.reload();
    const siteName = await page.inputValue('[name="siteName"]');
    expect(siteName).toBe('Updated LP Portfolio');
  });

  test('User management and permissions', async ({ page }) => {
    await adminDashboard.navigateToTab('users');
    
    // Check users table
    await expect(page.locator('[data-testid="users-table"]')).toBeVisible();
    
    // Create new user (if functionality exists)
    const createUserButton = page.locator('[data-testid="create-user-button"]');
    if (await createUserButton.isVisible()) {
      await createUserButton.click();
      
      await page.fill('[name="email"]', 'newuser@example.com');
      await page.fill('[name="name"]', 'New Test User');
      await page.selectOption('[name="role"]', 'editor');
      await page.click('[data-testid="save-user-button"]');
      
      await expect(page.locator('[data-testid="user-created-success"]')).toBeVisible();
    }
  });

  test('File upload and media management', async ({ page }) => {
    await adminDashboard.navigateToTab('media');
    
    // Check media library
    await expect(page.locator('[data-testid="media-library"]')).toBeVisible();
    
    // Upload new file
    await page.setInputFiles('[data-testid="file-upload"]', {
      name: 'test-image.jpg',
      mimeType: 'image/jpeg',
      buffer: Buffer.from('fake image data'),
    });
    
    await expect(page.locator('[data-testid="upload-success"]')).toBeVisible();
    
    // Verify file appears in library
    await expect(page.locator('[data-testid="media-item"]:has-text("test-image.jpg")')).toBeVisible();
    
    // Delete file
    await page.click('[data-testid="media-item"]:has-text("test-image.jpg") [data-testid="delete-button"]');
    await page.click('[data-testid="confirm-delete"]');
    
    await expect(page.locator('[data-testid="media-item"]:has-text("test-image.jpg")')).not.toBeVisible();
  });

  test('System health and monitoring', async ({ page }) => {
    await adminDashboard.navigateToTab('system');
    
    // Check system status
    await expect(page.locator('[data-testid="system-status"]')).toBeVisible();
    await expect(page.locator('[data-testid="database-status"]')).toContainText('Connected');
    await expect(page.locator('[data-testid="redis-status"]')).toContainText('Connected');
    
    // Check error logs
    await page.click('[data-testid="error-logs-tab"]');
    await expect(page.locator('[data-testid="error-logs"]')).toBeVisible();
    
    // Check performance metrics
    await page.click('[data-testid="performance-tab"]');
    await expect(page.locator('[data-testid="performance-metrics"]')).toBeVisible();
  });

  test('Backup and data management', async ({ page }) => {
    await adminDashboard.navigateToTab('backup');
    
    // Create backup
    await page.click('[data-testid="create-backup-button"]');
    await expect(page.locator('[data-testid="backup-in-progress"]')).toBeVisible();
    
    // Wait for backup completion
    await expect(page.locator('[data-testid="backup-completed"]')).toBeVisible({ timeout: 30000 });
    
    // Verify backup appears in list
    await expect(page.locator('[data-testid="backup-list"] [data-testid="backup-item"]').first()).toBeVisible();
    
    // Download backup
    const downloadPromise = page.waitForEvent('download');
    await page.click('[data-testid="backup-item"]').first().locator('[data-testid="download-backup"]');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/backup.*\.zip$/);
  });

  test('Responsive design on tablet and mobile', async ({ page }) => {
    // Test tablet view
    await page.setViewportSize({ width: 768, height: 1024 });
    await adminDashboard.goto();
    
    await expect(page.locator('[data-testid="mobile-sidebar-toggle"]')).toBeVisible();
    await page.click('[data-testid="mobile-sidebar-toggle"]');
    await expect(page.locator('[data-testid="mobile-sidebar"]')).toBeVisible();
    
    // Test mobile view
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.locator('[data-testid="mobile-dashboard"]')).toBeVisible();
    
    // Test navigation in mobile
    await page.click('[data-testid="mobile-menu-toggle"]');
    await page.click('[data-testid="mobile-nav-portfolios"]');
    await expect(page.locator('[data-testid="portfolios-mobile-view"]')).toBeVisible();
  });
});