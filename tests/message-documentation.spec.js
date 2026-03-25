const { test, expect } = require('@playwright/test');

test.describe('Ant Design Message Component - Documentation Content', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components/message', { waitUntil: 'networkidle' });
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000);
  });

  test('should display component description and usage guidelines', async ({ page }) => {
    // Check for component description
    const description = page.locator('p, .ant-typography-paragraph, .component-description').first();
    await expect(description).toBeVisible({ timeout: 15000 });
    
    // Verify description contains relevant content
    const descriptionText = await description.textContent();
    expect(descriptionText?.length).toBeGreaterThan(20);
  });

  test('should have proper documentation sections', async ({ page }) => {
    // Check for main sections like "When to use", "Examples", "API"
    const sections = [
      'When to use',
      'Examples',
      'API',
      'Basic',
      'Usage'
    ];
    
    for (const sectionName of sections) {
      const section = page.locator('h2, h3, .ant-typography-title').filter({ hasText: new RegExp(sectionName, 'i') });
      
      if (await section.count() > 0) {
        await expect(section.first()).toBeVisible({ timeout: 10000 });
      }
    }
  });

  test('should verify code examples are properly formatted', async ({ page }) => {
    // Look for code snippets
    const codeSnippets = page.locator('pre code, .highlight code, .ant-typography-code');
    
    if (await codeSnippets.count() > 0) {
      const firstSnippet = codeSnippets.first();
      await expect(firstSnippet).toBeVisible({ timeout: 10000 });
      
      // Verify code is syntax highlighted or properly formatted
      const codeContent = await firstSnippet.textContent();
      expect(codeContent?.includes('message') || codeContent?.includes('Message')).toBeTruthy();
    }
  });

  test('should display import statements and usage examples', async ({ page }) => {
    // Look for import examples
    const importExample = page.locator('code, pre').filter({ hasText: /import.*message|import.*Message/i });
    
    if (await importExample.count() > 0) {
      await expect(importExample.first()).toBeVisible({ timeout: 10000 });
      
      const importText = await importExample.first().textContent();
      expect(importText).toMatch(/import.*message|import.*Message/i);
    }
  });

  test('should have accessible table of contents or navigation', async ({ page }) => {
    // Look for anchor links or table of contents
    const tocLinks = page.locator('a[href^="#"], .toc a, .ant-anchor a');
    
    if (await tocLinks.count() > 0) {
      const firstTocLink = tocLinks.first();
      await expect(firstTocLink).toBeVisible({ timeout: 10000 });
      
      // Test clicking on TOC link
      await firstTocLink.click();
      await page.waitForTimeout(1000);
      
      // Verify page scrolled or section is highlighted
      const href = await firstTocLink.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetSection = page.locator(href);
        if (await targetSection.count() > 0) {
          await expect(targetSection).toBeVisible({ timeout: 5000 });
        }
      }
    }
  });

  test('should verify API documentation table structure', async ({ page }) => {
    // Scroll to bottom to find API section
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2000);
    
    // Look for API table
    const apiTable = page.locator('table, .ant-table').last();
    
    if (await apiTable.count() > 0) {
      await expect(apiTable).toBeVisible({ timeout: 10000 });
      
      // Check for table headers
      const tableHeaders = apiTable.locator('th, .ant-table-thead th');
      if (await tableHeaders.count() > 0) {
        await expect(tableHeaders.first()).toBeVisible({ timeout: 5000 });
        
        // Verify common API table columns
        const headerTexts = await tableHeaders.allTextContents();
        const hasPropertyColumn = headerTexts.some(text => 
          text.toLowerCase().includes('property') || 
          text.toLowerCase().includes('prop') ||
          text.toLowerCase().includes('name')
        );
        expect(hasPropertyColumn).toBeTruthy();
      }
    }
  });

  test('should handle external links and references', async ({ page }) => {
    // Look for external links
    const externalLinks = page.locator('a[href^="http"], a[target="_blank"]');
    
    if (await externalLinks.count() > 0) {
      const firstExternalLink = externalLinks.first();
      await expect(firstExternalLink).toBeVisible({ timeout: 10000 });
      
      // Verify link has proper attributes
      const href = await firstExternalLink.getAttribute('href');
      expect(href).toBeTruthy();
      expect(href?.startsWith('http')).toBeTruthy();
    }
  });

  test('should verify page metadata and SEO elements', async ({ page }) => {
    // Check meta description
    const metaDescription = page.locator('meta[name="description"]');
    if (await metaDescription.count() > 0) {
      const content = await metaDescription.getAttribute('content');
      expect(content?.length).toBeGreaterThan(50);
    }
    
    // Check for proper heading structure
    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBeGreaterThanOrEqual(1);
    
    // Verify canonical URL if present
    const canonicalLink = page.locator('link[rel="canonical"]');
    if (await canonicalLink.count() > 0) {
      const href = await canonicalLink.getAttribute('href');
      expect(href).toContain('ant.design');
    }
  });
});