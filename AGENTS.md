# Repository guide

## Build and test

- Install dependencies: `npm install`
- Install the configured browser: `npx playwright install chromium`
- Run the full suite: `npm test`
- Run a single UI test: `npx playwright test --project=chromium tests/ui/authentication.spec.ts -g "Invalid password displays an error"`
- Run API tests: `npx playwright test --project=api tests/api/booking.spec.ts`
- Run headed or in UI mode: `npm run test:headed` or `npm run test:ui`
- Run `npm run typecheck` whenever needed; no additional permission is required.
- Open the HTML report: `npm run report`

There is no lint script configured. Playwright runs UI tests against `https://www.saucedemo.com` in the `chromium` project and API tests against Restful Booker in the `api` project. Tests run in parallel by default; CI enables retries and a single worker. Screenshots and traces are retained on failure.

## Architecture

`tests/` contains separate end-to-end specs for authentication, product catalog, cart, and checkout. Specs use the extended `test` from `fixtures/page-fixtures.ts`, which injects page-step objects backed by Playwright's shared `page` fixture. Shared `BasePage` and `BaseStep` classes live in `base/`; each page and its corresponding steps live together in a feature package under `pages/` (for example, `pages/login/`). Page classes define locators, while steps extend `BaseStep` and implement page interactions and assertions. Shared account, product, sorting, and checkout values live in `utils/`.

## Conventions

- Use Playwright's configured `data-test` attribute for test locators (`getByTestId`); the attribute is set in `playwright.config.ts`.
- Add page-specific locators and interactions to the relevant page object, and import `test`/`expect` from `fixtures/page-fixtures.ts` in specs so the page objects are available.
- Keep reusable scenario values in `utils/test-data.ts`; its exported constants use `as const`.
- The config's `baseURL` points directly to SauceDemo; tests do not start a local application.
- Prefer existing helpers, fixtures, services, and factories over introducing new abstractions.
- Keep methods focused and avoid unnecessary wrappers or duplicate logic.
- Do not use `any` when a proper type can be defined.
- Do not add dependencies unless they are required.
- Follow the existing naming conventions and code style.

## Writing tests

Use the existing specs as the required reference patterns when adding tests:

- For UI tests, follow [`tests/ui/authentication.spec.ts`](./tests/ui/authentication.spec.ts). Use the extended `test` fixture, page-step objects, shared enums and test data, and assert user-visible outcomes through the steps.
- For API tests, follow [`tests/api/booking.spec.ts`](./tests/api/booking.spec.ts). Use Playwright's `request` fixture to initialize the relevant service, shared factories and typed data, and assert both response status and body. For state-changing scenarios, verify the resulting state and clean up created resources when appropriate.
 Do not duplicate existing test coverage. Extend existing specs when appropriate.
- Keep tests independent and avoid relying on execution order.
- Use API setup for test data when appropriate instead of performing unnecessary UI setup.

Keep new tests in the matching `tests/ui/` or `tests/api/` directory and follow the corresponding Playwright project configuration. Do not introduce a different setup or assertion style without a project-specific reason.
