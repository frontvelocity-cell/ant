const { test, expect } = require('@playwright/test');

test.describe('Ant Design Message Page - Navigation and Layout', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the message component page
    await page.goto('/components/message', { waitUntil: 'networkidle' });
    
    // Wait for the page to be fully loaded
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000); // Additional wait for dynamic content
  });

  test('should load the message component page successfully', async ({ page }) => {
    // Verify page title contains expected text
    await expect(page).toHaveTitle(/Message.*Ant Design/, { timeout: 15000 });
    
    // Check if main content area is visible
    const mainContent = page.locator('main, .main-content, [role="main"]').first();
    await expect(mainContent).toBeVisible({ timeout: 15000 });
    
    // Verify the Message component heading is present
    const heading = page.locator('h1, .ant-typography-title').filter({ hasText: /Message/i }).first();
    await expect(heading).toBeVisible({ timeout: 15000 });
  });

  test('should display navigation menu and sidebar', async ({ page }) => {
    // Check if navigation menu is visible
    const navigation = page.locator('nav, .ant-menu, .site-nav').first();
    await expect(navigation).toBeVisible({ timeout: 15000 });
    
    // Verify sidebar with component list exists
    const sidebar = page.locator('.ant-menu-vertical, .components-overview-menu, aside').first();
    await expect(sidebar).toBeVisible({ timeout: 15000 });
    
    // Check if Message is highlighted in the menu
    const messageMenuItem = page.locator('.ant-menu-item-selected, .active').filter({ hasText: /Message/i }).first();
    await expect(messageMenuItem).toBeVisible({ timeout: 10000 });
  });

  test('should have proper page structure and accessibility', async ({ page }) => {
    // Check for proper heading hierarchy
    const h1Elements = page.locator('h1');
    await expect(h1Elements).toHaveCount(1, { timeout: 10000 });
    
    // Verify main landmark exists
    const mainLandmark = page.locator('main, [role="main"]').first();
    await expect(mainLandmark).toBeVisible({ timeout: 15000 });
    
    // Check for skip links or accessibility features
    const skipLink = page.locator('a[href*="#"], .skip-link').first();
    if (await skipLink.count() > 0) {
      await expect(skipLink).toBeVisible();
    }
  });

  test('should handle responsive design on mobile viewport', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(1000);
    
    // Verify page is still accessible on mobile
    const mainContent = page.locator('main, .main-content, [role="main"]').first();
    await expect(mainContent).toBeVisible({ timeout: 15000 });
    
    // Check if mobile menu toggle exists
    const mobileMenuToggle = page.locator('.ant-drawer-trigger, .mobile-menu-trigger, button[aria-label*="menu"]').first();
    if (await mobileMenuToggle.count() > 0) {
      await expect(mobileMenuToggle).toBeVisible();
    }
  });
});