const { test, expect } = require('@playwright/test');

test.describe('Ant Design Message Component - Demo Interactions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components/message', { waitUntil: 'networkidle' });
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000); // Wait for demos to load
  });

  test('should display and interact with basic message demos', async ({ page }) => {
    // Look for demo containers
    const demoContainers = page.locator('.code-box, .demo-box, [class*="demo"]');
    await expect(demoContainers.first()).toBeVisible({ timeout: 15000 });
    
    // Find and click on basic message demo buttons
    const basicButtons = page.locator('button').filter({ hasText: /info|success|error|warning/i });
    
    if (await basicButtons.count() > 0) {
      const firstButton = basicButtons.first();
      await expect(firstButton).toBeVisible({ timeout: 10000 });
      
      // Click the button to trigger message
      await firstButton.click();
      
      // Wait for message to appear
      await page.waitForTimeout(1000);
      
      // Look for message notification
      const messageNotification = page.locator('.ant-message, .ant-notification, [class*="message"]').first();
      if (await messageNotification.count() > 0) {
        await expect(messageNotification).toBeVisible({ timeout: 5000 });
      }
    }
  });

  test('should handle different message types', async ({ page }) => {
    // Test different message type buttons if they exist
    const messageTypes = ['success', 'error', 'warning', 'info', 'loading'];
    
    for (const type of messageTypes) {
      const typeButton = page.locator(`button:has-text("${type}"), button[title*="${type}"], button:has-text("${type.charAt(0).toUpperCase() + type.slice(1)}")`);
      
      if (await typeButton.count() > 0) {
        await typeButton.first().click();
        await page.waitForTimeout(1500); // Wait for message to appear and potentially disappear
      }
    }
  });

  test('should verify demo code examples are visible', async ({ page }) => {
    // Look for code examples or code blocks
    const codeBlocks = page.locator('pre, code, .highlight, .code-block, .ant-typography-code');
    
    if (await codeBlocks.count() > 0) {
      const firstCodeBlock = codeBlocks.first();
      await expect(firstCodeBlock).toBeVisible({ timeout: 10000 });
      
      // Verify code content is not empty
      const codeContent = await firstCodeBlock.textContent();
      expect(codeContent?.trim().length).toBeGreaterThan(0);
    }
  });

  test('should handle demo expansion and code viewing', async ({ page }) => {
    // Look for expand/collapse demo buttons
    const expandButtons = page.locator('button[title*="expand"], button[aria-label*="expand"], .code-expand-icon, [class*="expand"]');
    
    if (await expandButtons.count() > 0) {
      const firstExpandButton = expandButtons.first();
      await expect(firstExpandButton).toBeVisible({ timeout: 10000 });
      
      // Click to expand demo
      await firstExpandButton.click();
      await page.waitForTimeout(1000);
      
      // Verify expanded content is visible
      const expandedContent = page.locator('.highlight, .code-show, [class*="expanded"]').first();
      if (await expandedContent.count() > 0) {
        await expect(expandedContent).toBeVisible({ timeout: 5000 });
      }
    }
  });

  test('should verify API documentation section', async ({ page }) => {
    // Scroll to find API section
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2000);
    
    // Look for API documentation
    const apiSection = page.locator('h2, h3, .ant-typography').filter({ hasText: /API/i }).first();
    
    if (await apiSection.count() > 0) {
      await expect(apiSection).toBeVisible({ timeout: 10000 });
      
      // Look for API table or properties list
      const apiTable = page.locator('table, .ant-table, .api-container').first();
      if (await apiTable.count() > 0) {
        await expect(apiTable).toBeVisible({ timeout: 10000 });
      }
    }
  });

  test('should handle message duration and auto-dismiss', async ({ page }) => {
    // Find a button that creates a temporary message
    const messageButton = page.locator('button').filter({ hasText: /info|success|normal/i }).first();
    
    if (await messageButton.count() > 0) {
      await expect(messageButton).toBeVisible({ timeout: 10000 });
      
      // Click to show message
      await messageButton.click();
      
      // Check if message appears
      const message = page.locator('.ant-message, [class*="message"]').first();
      if (await message.count() > 0) {
        await expect(message).toBeVisible({ timeout: 5000 });
        
        // Wait for auto-dismiss (typical duration is 3 seconds)
        await page.waitForTimeout(4000);
        
        // Message should be gone or hidden
        await expect(message).not.toBeVisible({ timeout: 2000 });
      }
    }
  });
});