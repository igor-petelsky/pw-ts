# AI Worklog

## AI Tools

The following AI tools were used during project development (free):

- **Copilot** — code generation, refactoring, test implementation, and code review.
- **ChatGPT** — architecture discussions, debugging, reviewing generated code, and improving test design.

## Agent Instructions

The project uses `AGENTS.md` as the primary repository-level instruction file.

It defines:
- Build and test commands.
- Project architecture and component responsibilities.
- Coding conventions and naming rules.
- Guidelines for writing UI and API tests.
- Existing patterns that should be followed when extending the project.

The agent is expected to inspect the existing implementation before making changes and follow established project patterns instead of introducing unnecessary abstractions.

## Key Prompts

The following prompts represent examples of instructions used during development.

### 1. Architecture Review

"Review the existing project structure and identify architectural issues. Follow the Page Object pattern, separate pages and steps, use shared base classes, and initialize page objects through fixtures. Avoid duplicated code and unnecessary abstractions."

### 2. API Test Implementation

"Review the existing API architecture and implement booking tests using the current services, factories, and builders. Keep the test code consistent with the existing project structure."

### 3. Test Data Management

"Refactor the booking factory and builder. The factory should provide default booking data, while the builder should allow modifying individual fields. Avoid unnecessary cloning or duplicated logic."

### 4. Code Review

"Review this implementation for unnecessary abstractions, duplicated logic, incorrect responsibilities, magic values, and violations of the existing project architecture. Suggest improvements without overengineering."

### 5. Debugging

"Analyze the failing Playwright test. Identify whether the failure is caused by the test implementation or an actual application defect. Explain the evidence before suggesting changes."

## AI Mistakes and Human Verification

AI-generated code and architectural suggestions required several corrections during development. The following examples illustrate issues identified through code review, test execution, and configuration troubleshooting.

### 1. Incorrect Page Object Architecture

- **AI mistake:** Initially created a single page class instead of separate page classes for individual application pages.
- **Additional issues:**
  - No centralized page initialization.
  - No shared `BasePage` class for common page functionality.
  - Repeated constructor and initialization logic would be required in individual page classes.
- **How it was detected:** Reviewed the generated project structure and noticed that it did not support the intended Page Object architecture.
- **Resolution:** Introduced separate page classes, centralized page initialization through fixtures, and a shared `BasePage` class to reuse common functionality.

### 2. Missing Abstraction and Poor Test Organization

- **AI mistake:** Initially generated tests without proper separation of responsibilities.
- **Additional issues:**
  - No shared `BaseStep` abstraction for reusable actions and assertions.
  - Element locators and searches were placed directly inside test classes.
  - All test scenarios were placed in a single test file instead of being separated by functionality.
- **How it was detected:** Reviewed the test implementation and identified mixed responsibilities, duplicated logic, and poor test organization.
- **Resolution:** Introduced a shared `BaseStep` class, moved locators into page objects, moved interactions and assertions into step classes, and separated tests into feature-specific spec files.

### 3. Missing Enums and Constants

- **AI mistake:** Generated code with too few shared constants and enums.
- **Additional issues:**
  - Multiple magic values were hardcoded throughout the tests.
  - Shared values were duplicated instead of being centralized.
  - Some values lacked meaningful names.
- **How it was detected:** Code review revealed repeated hardcoded values and inconsistent test data.
- **Resolution:** Introduced shared enums and constants, moved reusable test data into dedicated utility files, and replaced magic values with named references.

### 4. GitHub Copilot Initialization Failure

- **AI mistake:** The agent attempted to execute `copilot init`, but the command could not complete because it did not have write permissions for the `.github` directory.
- **How it was detected:** Inspected the command output and identified a filesystem permission issue.
- **Resolution:** Created `AGENTS.md` manually with repository architecture, coding conventions, build commands, and testing instructions. This provided the agent with consistent project-level guidance without relying on automatic initialization.

### 5. Unnecessary Complexity and Incorrect Implementation Decisions

- **AI mistake:** Some generated implementations introduced unnecessary abstractions, duplicated responsibilities, or additional logic that was not required by the project.
- **Examples:**
  - Suggested using `structuredClone` in the booking builder when it was not necessary.
  - Mixed authentication and booking responsibilities instead of keeping them in separate services.
  - Introduced additional helper methods for straightforward test operations.
- **How it was detected:** Reviewed the generated code against the existing architecture and evaluated whether each abstraction provided actual value.
- **Resolution:** Simplified the implementation, kept responsibilities separated between services, and reused existing factories, builders, and services instead of introducing unnecessary layers.

## Human Review and Validation

AI-generated code was not accepted without verification.

The following checks were performed:

- Reviewed generated code for consistency with the project architecture.
- Executed individual UI and API tests.
- Ran the full Playwright test suite.
- Checked TypeScript types using `npm run typecheck`.
- Inspected actual HTTP responses when API assertions failed.
- Verified application behavior in the browser when UI tests failed.
- Reviewed proposed abstractions and removed unnecessary complexity.
- Checked generated configuration and repository instructions.

AI was used as a development assistant. Architecture decisions, debugging, code review, and final validation remained under human control.