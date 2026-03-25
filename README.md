# Ant Design Message Component - Playwright Test Suite

This project contains comprehensive Playwright automation tests for the Ant Design Message component page (https://ant.design/components/message).

## 🚀 Features

- **Cross-browser testing** (Chrome, Firefox, Safari, Edge)
- **Responsive design testing** (Desktop, Tablet, Mobile)
- **Comprehensive component testing**
- **Documentation verification**
- **Accessibility checks**
- **Performance monitoring**

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## 🛠️ Installation

1. **Clone or download this project**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npm run install:browsers
   ```

## 🧪 Test Structure

The test suite is organized into multiple spec files:

### `message-page-navigation.spec.js`
- Page loading and navigation
- Layout structure verification
- Responsive design testing
- Accessibility checks

### `message-component-demos.spec.js`
- Interactive demo testing
- Message type verification
- Code example validation
- Auto-dismiss functionality

### `message-documentation.spec.js`
- Documentation content verification
- API documentation testing
- Code examples validation
- SEO and metadata checks

### `message-cross-browser.spec.js`
- Cross-browser compatibility
- Viewport testing
- Font rendering verification
- Scroll behavior testing

## 🏃‍♂️ Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in headed mode (see browser):
```bash
npm run test:headed
```

### Run tests with UI mode:
```bash
npm run test:ui
```

### Debug tests:
```bash
npm run test:debug
```

### Run specific test file:
```bash
npx playwright test message-page-navigation.spec.js
```

### Run tests on specific browser:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## 📊 Test Reports

### View HTML report:
```bash
npm run report
```

### Test artifacts:
- **HTML Report**: `playwright-report/index.html`
- **JSON Results**: `test-results.json`
- **JUnit Results**: `test-results.xml`
- **Screenshots**: `test-results/` (on failures)
- **Videos**: `test-results/` (on failures)
- **Traces**: `test-results/` (on retries)

## ⚙️ Configuration

The `playwright.config.js` file contains:

- **Timeout settings**: 30s action timeout, 60s navigation timeout
- **Retry logic**: 2 retries on CI
- **Parallel execution**: Enabled
- **Browsers**: Chrome, Firefox, Safari, Edge, Mobile Chrome, Mobile Safari
- **Reporters**: HTML, JSON, JUnit
- **Artifacts**: Screenshots, videos, traces on failure

## 🎯 Test Best Practices Implemented

### ✅ Element Visibility Checks
```javascript
const element = page.locator('selector');
await expect(element).toBeVisible({ timeout: 15000 });
```

### ✅ Increased Timeouts
```javascript
// Action timeout: 30s
// Navigation timeout: 60s
// Expect timeout: 10s
// Global test timeout: 120s
```

### ✅ Robust Selectors
```javascript
// Multiple selector strategies
const element = page.locator('main, [role="main"], .main-content').first();
const button = page.locator('button').filter({ hasText: /info|success/i });
```

### ✅ Proper Waits
```javascript
// Wait for network idle
await page.goto('/components/message', { waitUntil: 'networkidle' });

// Wait for DOM content
await page.waitForLoadState('domcontentloaded');

// Additional wait for dynamic content
await page.waitForTimeout(2000);
```

## 🐛 Troubleshooting

### Common Issues:

1. **Browser installation fails:**
   ```bash
   npx playwright install --force
   ```

2. **Tests timeout:**
   - Check internet connection
   - Increase timeout in config
   - Verify target site is accessible

3. **Selectors not found:**
   - Use browser developer tools
   - Check if page structure changed
   - Update selectors in test files

4. **Cross-browser failures:**
   - Some features may not be available in all browsers
   - Check browser-specific implementations

## 📈 Continuous Integration

For CI/CD integration, use:

```yaml
# GitHub Actions example
- name: Run Playwright tests
  run: |
    npm ci
    npx playwright install --with-deps
    npm test
```

## 🤝 Contributing

1. Follow existing test patterns
2. Use descriptive test names
3. Add proper waits and timeouts
4. Include error handling
5. Document complex test logic

## 📝 Notes

- Tests are designed to be resilient to minor UI changes
- Selectors use multiple strategies for better stability
- All tests include proper error handling and timeouts
- Cross-browser compatibility is ensured
- Mobile responsiveness is tested

## 🔗 Useful Links

- [Playwright Documentation](https://playwright.dev/)
- [Ant Design Message Component](https://ant.design/components/message)
- [Test Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Tests](https://playwright.dev/docs/debugging)