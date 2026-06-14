# Playwright Automation Framework - Copilot Instructions

This repository contains a Playwright + TypeScript automation framework for UI and API testing.

Copilot MUST follow the existing framework architecture and coding standards before generating any code.

---

# Technology Stack

- Playwright (@playwright/test)
- TypeScript
- Node.js
- Page Object Model (POM)
- Fixtures-based architecture
- Environment-driven execution
- UI + API automation

---

# Mandatory AI Behavior Rules

Copilot MUST:

- Analyze the existing framework before generating code
- Reuse existing utilities, fixtures, helpers, and page objects
- Follow existing project coding style
- Maintain framework consistency
- Generate reusable and maintainable code
- Prefer framework patterns already present in the repository

Copilot MUST NOT:

- Introduce random approaches
- Change framework architecture without request
- Generate duplicate methods/classes/utilities
- Add unnecessary libraries
- Create hardcoded waits
- Use unstable selectors
- Add inline business logic inside spec files
- Create duplicate page objects
- Use JavaScript when TypeScript exists
- Use `any` type unless unavoidable

---

# Project Folder Structure

## tests/

Contains only test specifications.

Rules:

- Keep specs clean and readable
- Do not place locators in spec files
- Do not add reusable business logic in specs
- Assertions should primarily remain in specs

## pages/

Contains Page Object classes.

Rules:

- Page classes should only contain:
  - locators
  - reusable page methods
  - page-level validations

- Keep methods atomic and reusable
- Do not place assertions unrelated to page behavior

## fixtures/

Contains Playwright fixtures and shared setup.

Rules:

- Reuse existing fixtures
- Avoid duplicate browser/context/page setup
- Keep fixtures modular

## utils/

Contains utility/helper functions.

Rules:

- Check existing utilities before creating new ones
- Prefer generic reusable helpers

## testData/

Contains test data files.

Rules:

- Avoid hardcoded test data in specs
- Prefer JSON or environment-based data

## api/

Contains API clients and request utilities.

Rules:

- Reuse request contexts
- Centralize API handling

---

# Playwright Coding Standards

## Preferred Locator Strategy

Always prefer:

1. `getByRole()`
2. `getByLabel()`
3. `getByPlaceholder()`
4. `getByTestId()`
5. CSS selectors

XPath should only be used as a last resort.

Avoid brittle selectors.

---

# Wait Strategy

Use Playwright auto-waiting and web-first assertions.

Allowed:

- `expect(locator).toBeVisible()`
- `expect(locator).toContainText()`
- `waitForResponse()`
- `waitForURL()`

Forbidden:

- `waitForTimeout()`
- arbitrary sleeps
- manual polling loops

---

# Assertions

Preferred assertions:

- `toBeVisible()`
- `toHaveText()`
- `toContainText()`
- `toHaveURL()`
- `toBeEnabled()`

Avoid:

- manual if/else validations
- console-based validations

---

# TypeScript Rules

- Use strict typing
- Avoid `any`
- Use interfaces/types where applicable
- Prefer readonly constants when possible
- Use async/await consistently

---

# Test Design Rules

Tests should:

- be independent
- be reusable
- support parallel execution
- avoid shared mutable state
- use proper cleanup
- use descriptive test names

Use:

- `test.describe()`
- `test.beforeEach()`
- `test.step()` for readability

---

# Page Object Rules

Page Objects should:

- expose reusable business actions
- avoid test assertions unless page-specific
- keep selectors centralized
- avoid duplicate methods

Example responsibilities:

- login()
- searchProduct()
- addToCart()

---

# Environment Configuration

Use environment-based configuration.

Avoid:

- hardcoded URLs
- hardcoded credentials
- environment-specific logic in tests

Use:

- `.env`
- config files
- Playwright projects

---

# Logging & Debugging

Preferred:

- Playwright tracing
- screenshots on failure
- structured logs

Avoid:

- excessive console logs

---

# Before Generating New Code

Copilot MUST:

1. Scan existing framework structure
2. Identify reusable components
3. Follow existing coding style
4. Reuse fixtures if available
5. Reuse utilities if available
6. Reuse existing page objects

---

# Anti-Patterns (Forbidden)

Do NOT generate:

- duplicate login methods
- duplicate locators
- hardcoded waits
- inline selectors in specs
- force clicks unless necessary
- random utility files
- mixed coding styles
- large monolithic tests
- deeply chained locators
- flaky synchronization logic

---

# Test Execution Commands

- `npm test` → run all tests
- `npm run test:ui` → interactive UI mode
- `npm run test:headed` → headed execution
- `npm run test:debug` → debug mode
- `npm run test:report` → open HTML report

---

# Browser Support

Supported browsers:

- Chromium
- Firefox
- WebKit
- Mobile Chrome
- Mobile Safari

Tests must remain cross-browser compatible unless explicitly requested otherwise.

---

# Expected Copilot Workflow

When implementing a feature:

1. Analyze existing framework
2. Reuse existing patterns
3. Create minimal new code
4. Keep architecture consistent
5. Avoid framework drift

---

# Example Prompt Style

Preferred prompts:

"Analyze existing framework and follow current Page Object + Fixture architecture."

"Reuse existing utilities and locator patterns."

"Do not introduce new framework styles."

"Create reusable Playwright methods only."

---

# Framework Goal

This framework prioritizes:

- maintainability
- reusability
- readability
- stability
- low flakiness
- scalable automation architecture

All generated code should support these goals.
