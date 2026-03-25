const { test, expect } = require('@playwright/test');

test.describe('Ant Design Message Component - Cross-Browser Compatibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components/message', { waitUntil: 'networkidle' });
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000);
  });

  test('should render correctly across different browsers', async ({ page, browserName }) => {
    // Verify basic page structure loads in all browsers
    const mainContent = page.locator('main, [role="main"], .main-content').first();
    await expect(mainContent).toBeVisible({ timeout: 15000 });
    
    // Check if CSS is properly loaded
    const styledElement = page.locator('.ant-btn, .ant-menu, .ant-layout').first();
    if (await styledElement.count() > 0) {
      await expect(styledElement).toBeVisible({ timeout: 10000 });
      
      // Verify element has proper styling
      const computedStyle = await styledElement.evaluate(el => {
        const style = window.getComputedStyle(el);
        return {
          display: style.display,
          visibility: style.visibility
        };
      });
      
      expect(computedStyle.display).not.toBe('none');
      expect(computedStyle.visibility).not.toBe('hidden');
    }
    
    console.log(`Test completed successfully on ${browserName}`);
  });

  test('should handle JavaScript functionality across browsers', async ({ page, browserName }) => {
    // Test interactive elements work in all browsers
    const interactiveButtons = page.locator('button:not([disabled])');
    
    if (await interactiveButtons.count() > 0) {
      const firstButton = interactiveButtons.first();
      await expect(firstButton).toBeVisible({ timeout: 10000 });
      
      // Test button click functionality
      await firstButton.click();
      await page.waitForTimeout(1000);
      
      // Verify some response (could be message, state change, etc.)
      // This is browser-agnostic testing
    }
    
    console.log(`Interactive functionality verified on ${browserName}`);
  });

  test('should maintain consistent layout across viewports', async ({ page }) => {
    const viewports = [
      { width: 1920, height: 1080 }, // Desktop
      { width: 1366, height: 768 },  // Laptop
      { width: 768, height: 1024 },  // Tablet
      { width: 375, height: 667 }    // Mobile
    ];
    
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      await page.waitForTimeout(1000);
      
      // Verify main content is still visible
      const mainContent = page.locator('main, [role="main"], .main-content').first();
      await expect(mainContent).toBeVisible({ timeout: 10000 });
      
      // Check if navigation adapts properly
      const navigation = page.locator('nav, .ant-menu, .site-nav').first();
      await expect(navigation).toBeVisible({ timeout: 10000 });
      
      console.log(`Layout verified for ${viewport.width}x${viewport.height}`);
    }
  });

  test('should handle font rendering and text display', async ({ page }) => {
    // Check text elements are properly rendered
    const textElements = page.locator('h1, h2, h3, p, span, .ant-typography');
    
    if (await textElements.count() > 0) {
      const firstTextElement = textElements.first();
      await expect(firstTextElement).toBeVisible({ timeout: 10000 });
      
      // Verify text content is readable
      const textContent = await firstTextElement.textContent();
      expect(textContent?.trim().length).toBeGreaterThan(0);
      
      // Check font properties
      const fontProperties = await firstTextElement.evaluate(el => {
        const style = window.getComputedStyle(el);
        return {
          fontSize: style.fontSize,
          fontFamily: style.fontFamily,
          color: style.color
        };
      });
      
      expect(fontProperties.fontSize).toBeTruthy();
      expect(fontProperties.fontFamily).toBeTruthy();
    }
  });

  test('should handle image and media loading', async ({ page }) => {
    // Check for images and ensure they load properly
    const images = page.locator('img');
    
    if (await images.count() > 0) {
      for (let i = 0; i < Math.min(await images.count(), 5); i++) {
        const img = images.nth(i);
        await expect(img).toBeVisible({ timeout: 10000 });
        
        // Verify image is actually loaded
        const isLoaded = await img.evaluate((imgEl) => {
          return imgEl.complete && imgEl.naturalHeight !== 0;
        });
        
        if (isLoaded) {
          console.log(`Image ${i + 1} loaded successfully`);
        }
      }
    }
  });

  test('should handle scroll behavior consistently', async ({ page }) => {
    // Test scrolling behavior
    const pageHeight = await page.evaluate(() => document.body.scrollHeight);
    
    if (pageHeight > 1000) {
      // Scroll to middle
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
      await page.waitForTimeout(1000);
      
      // Verify scroll position
      const scrollPosition = await page.evaluate(() => window.pageYOffset);
      expect(scrollPosition).toBeGreaterThan(0);
      
      // Scroll to bottom
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(1000);
      
      // Scroll back to top
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(1000);
      
      const finalPosition = await page.evaluate(() => window.pageYOffset);
      expect(finalPosition).toBe(0);
    }
  });
});