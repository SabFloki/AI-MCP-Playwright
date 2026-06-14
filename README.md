# Playwright Testing Project

A comprehensive Playwright testing project configured with TypeScript for end-to-end testing across multiple browsers.

## Features

- **Multi-browser Testing**: Chromium, Firefox, and WebKit
- **Mobile Testing**: Pixel 5 (Android) and iPhone 12 (iOS)
- **TypeScript Support**: Full TypeScript configuration
- **HTML Reporter**: Detailed test reports
- **Trace Viewer**: Record traces for debugging failed tests

## Installation

Install dependencies:

```bash
npm install
```

## Running Tests

### Run all tests

```bash
npm test
```

### Run tests in UI mode (interactive)

```bash
npm run test:ui
```

### Run tests in headed mode (see browser)

```bash
npm run test:headed
```

### Debug tests

```bash
npm run test:debug
```

### View test report

```bash
npm run test:report
```

## Project Structure

```
.
├── tests/               # Test files
│   └── example.spec.ts  # Example test suite
├── playwright.config.ts # Playwright configuration
├── tsconfig.json        # TypeScript configuration
├── package.json         # Project dependencies
└── README.md           # This file
```

## Configuration

The `playwright.config.ts` file contains:

- Test directory configuration
- Browser configurations (Chromium, Firefox, WebKit)
- Mobile device configurations
- Reporter settings
- Trace and screenshot options

## Writing Tests

Create test files in the `tests/` directory with `.spec.ts` extension:

```typescript
import { test, expect } from "@playwright/test";

test("my test", async ({ page }) => {
  await page.goto("https://example.com");
  await expect(page).toHaveTitle(/Example/);
});
```

## Documentation

- [Playwright Documentation](https://playwright.dev)
- [Test Configuration](https://playwright.dev/docs/test-configuration)
- [Writing Tests](https://playwright.dev/docs/writing-tests)
- [Debug Tests](https://playwright.dev/docs/debug)

## License

MIT
