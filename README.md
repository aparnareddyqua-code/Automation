# SauceDemo Playwright Framework

End-to-end browser tests for SauceDemo, built with Playwright Test and the Page
Object Model. Tests run on Playwright's bundled Chromium browser.

## Framework layout

```text
.
├── .github/workflows/       # GitHub Actions CI workflow
├── fixtures/test.js         # Shared Playwright fixtures and page objects
├── locators/                # Page-specific selectors
├── pages/                   # Page Object Model classes
├── test-data/               # Test credentials and UI expectations
├── tests/                   # Login, Products, and Cart test specs
├── playwright.config.js     # Browser, timeouts, traces, and reports
└── package.json              # Dependencies and test commands
```

## Setup

Requirements: Node.js 20 or newer.

```sh
npm ci
npx playwright install chromium
```

On Linux CI, install the browser and OS dependencies with:

```sh
npx playwright install --with-deps chromium
```

## Run tests

```sh
npm test                 # Run the complete test suite
npm run test:headed      # Run with a visible browser
npm run test:ui          # Open Playwright's interactive test runner
npm run test:debug       # Run with the Playwright debugger
npm run test:report      # Open the most recent HTML report
```

Configure the app URL with `BASE_URL` (defaults to `https://www.saucedemo.com`)
and optional browser slow motion in milliseconds with `PW_SLOW_MO`.

## Reports

Each test run creates an HTML report, test results, and screenshots under
`playwright-reports/run-<timestamp>/`. The ten most recent runs are retained.
GitHub Actions uploads the report folder as an artifact, including when tests
fail.

## CI

GitHub Actions runs the suite on pushes to `main` and pull requests. It uses
`npm ci`, installs the matching Chromium browser, runs all tests, and uploads
the reports for later inspection.