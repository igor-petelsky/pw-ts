# SauceDemo and Booking API Automated Tests

This project contains end-to-end UI tests for [SauceDemo](https://www.saucedemo.com) and API tests for [Restful Booker](https://restful-booker.herokuapp.com). The tests are written in TypeScript with Playwright Test.

## Requirements

- Node.js 20 or newer
- Internet access: tests run against external demo services

## Installation

```bash
npm install
npx playwright install chromium
```

## Running Tests

```bash
# Run all UI and API tests
npx playwright test

# Run only UI tests in Chromium
npx playwright test --project=chromium

# Run only API tests
npx playwright test --project=api

# Run an individual test
npx playwright test --project=chromium tests/ui/authentication.spec.ts -g "Invalid password displays an error"
npx playwright test --project=api tests/api/booking.spec.ts

# Run UI tests with a visible browser or in interactive mode
npm run test:headed
npm run test:ui


# Open the HTML report after running tests
npm run report
```

Playwright runs UI tests in Chromium. In CI, tests are retried up to two times and run with a single worker; locally, retries are disabled and tests may run in parallel by default. Screenshots and traces are retained when a test fails.

## Test Coverage

**UI (`tests/ui/`):**

- Successful standard-user login and navigation to the product catalog
- Invalid-password error and locked-out user handling
- Sorting the catalog by name Z-A and price low to high
- Adding a product to the cart and verifying that it is present
- Successful checkout
- Required last name and postal code validation during checkout

**API (`tests/api/`):**

- Rejecting invalid authentication credentials
- Authenticated booking creation, retrieval, update, and deletion
- Rejecting unauthenticated booking updates and deletions, and verifying that the booking remains unchanged

## Intentionally Not Covered

Cross-browser compatibility (only Chromium is covered).

Mobile and responsive layouts.

Visual regression and pixel-perfect UI validation.

Accessibility testing.

Exhaustive validation of all possible input combinations and edge cases.

UI behavior beyond the selected authentication workflows.

Backend business logic and API response validation (covered separately by API tests).

The goal is to demonstrate coverage of representative positive and negative scenarios for the selected UI and API workflows, rather than exhaustive testing of the entire application.

## Bugs

BUG-01: Login error message contains an unexpected technical prefix

Environment: SauceDemo (Chromium)

Steps to reproduce:

1. Open https://www.saucedemo.com.

2. Enter a valid username (standard_user).

3. Enter an incorrect password.

Click the Login button.

Expected result: The error message displays: "Username and password do not match."

Actual result: The error message displays: "Epic sadface: Username and password do not match any user in this service, including an unexpected prefix and additional text."

BUG-02: Authentication endpoint returns HTTP 200 for invalid credentials

Environment: Restful Booker API

Endpoint: POST /auth

Steps to reproduce:

1. Send a POST request to /auth.

2. Provide invalid username and password.

Expected result: The API returns HTTP 401 Unauthorized.

Actual result: The API returns HTTP 200 OK for invalid credentials.
