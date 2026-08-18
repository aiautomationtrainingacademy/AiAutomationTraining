# AI Automation Training - Playwright Test Suite

A comprehensive Playwright-based test automation training project for learning UI automation with GitHub Copilot. This course covers everything from test fundamentals to advanced API testing.

## 📋 Overview

This project is **Day 3: Playwright UI Automation with GitHub Copilot** of the AI Automation Training Academy. It provides a structured, hands-on approach to learning Playwright test automation through progressive sections, each building on the previous one.

**Target Application:** [Automation Exercise](https://www.automationexercise.com/) - A dedicated web app for test automation practice

## 🎯 Course Structure

The training is organized into 8 progressive sections:

| Section | Focus Area | Key Concepts |
|---------|-----------|--------------|
| **A** | Sanity Check | Basic test setup and execution |
| **B** | Anatomy & Fixtures | Page Object Model, fixtures, and test organization |
| **C** | Locators | Finding elements efficiently (CSS, XPath, role-based) |
| **D** | Forms & Windows | Form filling, validation, and handling multiple windows |
| **E** | Capstone | Integration project combining A-D concepts |
| **F** | Locators & Timeouts | Advanced locator strategies and explicit waits |
| **G** | Debugging | Debugging techniques and best practices |
| **H** | API Testing | Combining UI and API testing |

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ ([Download](https://nodejs.org/))
- npm or yarn package manager
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/aiautomationtrainingacademy/AiAutomationTraining.git
   cd AiAutomationTraining
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

### Running Tests

```bash
# Run all tests
npm test

# Run specific section
npm run test:section-a    # Sanity Check
npm run test:section-b    # Anatomy & Fixtures
npm run test:section-c    # Locators
npm run test:section-d    # Forms & Windows
npm run test:section-e    # Capstone
npm run test:section-f    # Locators & Timeouts
npm run test:section-g    # Debugging
npm run test:section-h    # API Testing

# Run with UI mode (interactive)
npm run test:ui

# View test report
npm run report

# Clean and regenerate report
npm run report:clean
```

## 📁 Project Structure

```
.
├── tests/                          # Test files organized by section
│   ├── seed.spec.ts               # Initial test setup and baseline
│   ├── login-page.spec.ts         # Login page test scenarios
│   ├── section-a-sanity-check.spec.ts
│   ├── section-b-anatomy-fixtures.spec.ts
│   ├── section-c-locators.spec.ts
│   ├── section-d-forms-windows.spec.ts
│   ├── section-e-capstone.spec.ts
│   ├── section-f-locators-timeouts.spec.ts
│   ├── section-g-debugging.spec.ts
│   └── section-h-api-testing.spec.ts
│
├── specs/                          # Test plans and specifications
│   ├── login-page-test-plan.md    # Detailed test scenarios
│   └── README.md
│
├── scripts/                        # Utility scripts
│   ├── create-jira-issue.js       # Create Jira issues from tests
│   ├── list-jira-projects.js      # List available Jira projects
│   └── list-issue-types.js        # List Jira issue types
│
├── agents/                         # GitHub Copilot custom agents
│   └── README.md                  # Agent documentation
│
├── .github/
│   ├── agents/                    # Custom Copilot agent definitions
│   │   ├── create-jira-bug.agent.md
│   │   ├── create-user-story.agent.md
│   │   ├── playwright-test-generator.agent.md
│   │   ├── playwright-test-healer.agent.md
│   │   └── playwright-test-planner.agent.md
│   │
│   └── workflows/                 # GitHub Actions CI/CD pipelines
│       ├── playwright.yml         # Automated test execution
│       └── copilot-setup-steps.yml
│
├── playwright.config.ts            # Playwright configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Dependencies and scripts
└── .gitignore                      # Git ignore rules
```

## 🛠️ Technologies & Tools

- **Playwright** - Cross-browser UI automation framework
- **TypeScript** - Type-safe test code
- **GitHub Copilot** - AI-assisted coding
- **Jira Integration** - Test result tracking
- **GitHub Actions** - CI/CD automation
- **Axios** - HTTP client for API testing

## 📝 Key Features

✅ **Progressive Learning** - Start simple, build complexity gradually  
✅ **Copilot Integration** - Custom agents for test generation and debugging  
✅ **CI/CD Ready** - GitHub Actions workflows included  
✅ **Jira Integration** - Create issues directly from tests  
✅ **Best Practices** - Page Object Model, fixtures, proper waits  
✅ **Comprehensive Coverage** - UI automation + API testing  
✅ **Debug Ready** - Trace, screenshot, and video capabilities  

## 🎓 Learning Outcomes

After completing this course, you'll be able to:

- ✓ Set up and configure Playwright test projects
- ✓ Write robust, maintainable test code using Page Object Model
- ✓ Use advanced locator strategies effectively
- ✓ Handle complex UI interactions (forms, windows, modals)
- ✓ Implement proper waits and timeouts
- ✓ Combine UI and API testing
- ✓ Debug failing tests efficiently
- ✓ Integrate tests with CI/CD pipelines
- ✓ Use GitHub Copilot for test code generation

## 🔗 Jira Integration

Run scripts to create Jira issues for test results:

```bash
# Create a bug in Jira
node scripts/create-jira-issue.js

# List available Jira projects
node scripts/list-jira-projects.js

# List Jira issue types
node scripts/list-issue-types.js
```

Requires `.env` configuration with Jira credentials.

## 🤖 Custom Copilot Agents

This project includes custom GitHub Copilot agents:

- **playwright-test-generator** - Generate new test cases
- **playwright-test-planner** - Plan comprehensive test suites
- **playwright-test-healer** - Debug and fix failing tests
- **create-jira-bug** - Convert test failures to Jira bugs
- **create-user-story** - Create user stories from requirements

See [.github/agents/](./github/agents/) for agent definitions.

## 📊 Test Reports

After running tests:

```bash
# View the HTML report
npm run report
```

Reports include:
- Test execution timeline
- Screenshots and traces for failures
- Video recordings (if configured)
- Performance metrics

## 🐛 Debugging Tests

Playwright includes built-in debugging tools:

```bash
# Run with headed mode to see browser
npx playwright test --headed

# Debug specific test
npx playwright test section-a-sanity-check --debug

# Enable trace viewer
npx playwright test --trace on
```

View traces:
```bash
npx playwright show-trace trace.zip
```

## 🔧 Configuration

### Playwright Config (`playwright.config.ts`)

Key settings:
- **Timeout**: 30 seconds per test
- **Retries**: 0 (2 in CI/CD)
- **Projects**: Chrome, Firefox, WebKit
- **Base URL**: Configured in test files
- **Trace**: On for failed tests

### Environment Variables

Create `.env` file for:
```
JIRA_HOST=your-jira-instance.atlassian.net
JIRA_EMAIL=your-email@example.com
JIRA_API_TOKEN=your-api-token
```

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Automation Exercise](https://www.automationexercise.com/) - Test Application
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [GitHub Copilot Documentation](https://github.com/features/copilot)

## 🤝 Contributing

This is a training project. To contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

ISC License - See package.json for details

## 👨‍🎓 About

Developed by **AI Automation Training Academy**  
For inquiries: aiautomationtrainingacademy@gmail.com

---

**Happy Testing! 🎭**

Remember: Good tests are written for humans to read, not just machines to run.
