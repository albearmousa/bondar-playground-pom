# Bondar Playground – Playwright Test Framework

[![Playwright Tests](../../actions/workflows/playwright.yml/badge.svg)](../../actions/workflows/playwright.yml)

End-to-end UI tests for the [Bondar Academy playground](https://playground.bondaracademy.com), an Angular practice app, built with Playwright, TypeScript and the Page Object Model.

## Getting started

Requires Node.js 24 (see `.nvmrc`).

```bash
npm ci
npx playwright install
npm test
```

To run against another environment, copy `.env.example` to `.env` and change `BASE_URL`.

## Commands

| Command                   | What it does                                     |
| ------------------------- | ------------------------------------------------ |
| `npm test`                | All tests on Chromium                            |
| `npm run test:all`        | All tests on Chromium, Firefox and WebKit        |
| `npm run test:smoke`      | Critical checks only                             |
| `npm run test:e2e`        | Full user journeys                               |
| `npm run test:regression` | Broad feature coverage                           |
| `npm run test:headed`     | All tests with a visible browser                 |
| `npm run test:ui`         | Playwright UI mode                               |
| `npm run test:debug`      | Step through tests with the Playwright Inspector |
| `npm run test:report`     | Open the last HTML report                        |
| `npm run check`           | Typecheck, lint and formatting                   |

Suites are selected with tags, so one test can belong to both `@smoke` and `@regression`.

## Structure

```text
├── .github/workflows/   CI pipeline
├── components/          Parts shared by every page (header, side menu)
├── fixtures/            Opens each page object and hands it to the test
├── pages/               One page object per screen
├── test-data/           Static data and fake data builders
├── tests/               Specs grouped by feature
│   └── e2e/             User journeys across features
└── utils/               Small helpers
```

## Design decisions

- **Assertions stay in the tests.** Page objects expose locators and actions only.
- **`BasePage` owns the header and side menu**, so every page gets them without repeating code.
- **Fixtures open the page**, so tests start on the right screen with no setup code.
- **Locators follow what users see** (role, label, placeholder). CSS is used only where the app offers nothing better, such as icon-only table actions.
- **No fixed waits.** Tests rely on Playwright's auto-waiting and web-first assertions.
- **No retries locally**, so a flaky test shows up immediately. CI retries twice and keeps the trace.

## Continuous integration

Every push runs [the workflow](.github/workflows/playwright.yml):

1. **Lint and typecheck**
2. **Smoke** on Chromium, which stops the run early if something critical is broken
3. **All tests** on Chromium, Firefox and WebKit in parallel
4. **One merged HTML report**, attached to the run as `html-report`

It also runs weekly, and can be started by hand from the Actions tab with a chosen suite.

### Publishing the report (optional)

To publish the latest report from `main` to GitHub Pages:

1. In **Settings → Pages**, set the source to **GitHub Actions**.
2. In **Settings → Secrets and variables → Actions → Variables**, add `PUBLISH_REPORT` with the value `true`.
