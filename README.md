# tenable-ui-automation-playwright

Hands-on SDET automation project using Playwright + TypeScript to validate critical UI flows on Tenable's public website, demonstrating Page Object Model, stable selectors, and clean test design.

## Project Structure

```
tests/
├── base/          # Shared test setup and fixtures
├── e2e/           # End-to-end tests
├── pages/         # Page Object Model classes
└── utility/       # Helper functions (for future use)
```

## Key Files

- **baseTest.ts** — Custom test fixtures for automatic page object setup
- **pages/** — Page Object Model classes (HomePage, CareersPage, CareersSearchPage)
- **e2e/careerJobSearch.spec.ts** — Complete career search test flow

## Setup

```bash
npm install
```

## Running Tests

```bash
npx playwright test
npx playwright test --ui
npx playwright test --debug
```

## Test Cases

### Career Job Search Test
Tests the complete career search flow on Tenable's website:
1. Navigate to Tenable homepage
2. Click Company tab
3. Click Careers link
4. Click Search Jobs button
5. Search for "Software Engineer in Test"
6. Verify the job exists and is visible

## SDET Best Practices Used

- **Page Object Model (POM)** — Encapsulates UI elements and interactions
- **Fixtures** — Automatic setup/teardown of page objects
- **Explicit Waits** — Uses `.waitFor()` and `.toBeVisible()` instead of hardcoded delays
- **URL Assertions** — Verifies navigation at each step
- **Stable Selectors** — Uses accessible roles and semantic selectors
- **No Third-Party Dependencies** — Only tests Tenable's functionality, not external systems

## Technologies

- **Playwright** — E2E testing framework
- **TypeScript** — Type-safe test code
- **Node.js** — JavaScript runtime
