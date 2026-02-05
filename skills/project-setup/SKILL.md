# Project Setup Best Practices

A well-configured WebdriverIO project is the foundation for maintainable, scalable test automation. This skill covers configuration patterns, TypeScript setup, CI/CD integration, and project organization.

## Overview

Proper project setup ensures:

- **Reliability**: Consistent test execution across environments
- **Maintainability**: Easy to update and extend tests
- **Scalability**: Supports team growth and test suite expansion
- **Performance**: Optimized execution with parallel running

## When to Use This Skill

- Starting a new WebdriverIO project
- Migrating from WebdriverIO v7 to v8
- Setting up TypeScript for better IDE support
- Configuring CI/CD pipelines
- Optimizing test execution performance

## Best Practices

### Practice 1: Use Separate Configs for Local and CI

Keep local development and CI configurations separate to optimize each environment.

**✅ Good Example:**
```javascript
// wdio.conf.js - Base configuration
export const config = {
    specs: ['./test/specs/**/*.js'],
    capabilities: [{
        browserName: 'chrome'
    }],
    framework: 'mocha',
    reporters: ['spec'],
    // ... common settings
};

// wdio.conf.ci.js - CI overrides
import { config as baseConfig } from './wdio.conf.js';

export const config = {
    ...baseConfig,
    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: ['--headless', '--disable-gpu', '--no-sandbox']
        }
    }],
    reporters: ['spec', 'allure'],
    maxInstances: 5
};
```

**❌ Bad Example:**
```javascript
// Single config with env checks scattered throughout
const config = {
    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: process.env.CI ? ['--headless'] : []
        }
    }],
    maxInstances: process.env.CI ? 5 : 1,
    reporters: process.env.CI ? ['spec', 'allure'] : ['spec']
    // Messy and hard to maintain
};
```

**Why this matters:**
- Clear separation of concerns
- Easier to review and modify CI settings
- Local config optimized for developer experience
- CI config optimized for automation

### Practice 2: Configure Proper Timeouts

Set appropriate timeouts for different scenarios instead of using defaults.

**✅ Good Example:**
```javascript
export const config = {
    // Connection timeout for browser startup
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    
    // Mocha test timeout
    mochaOpts: {
        timeout: 60000
    },
    
    // waitFor timeout (used by waitForDisplayed, etc.)
    waitforTimeout: 10000,
    
    // Command timeout for individual commands
    // Set higher for file downloads, complex interactions
};
```

**❌ Bad Example:**
```javascript
export const config = {
    // Using defaults or extremely high values
    waitforTimeout: 300000, // 5 minutes! Tests will be slow
    mochaOpts: {
        timeout: 600000 // 10 minutes per test?!
    }
};
```

**Why this matters:**
- Fast failure detection
- Reasonable test execution time
- Clear indication of actual performance issues

### Practice 3: Use TypeScript for Better Developer Experience

TypeScript provides autocomplete, type checking, and better IDE integration.

**✅ Good Example:**
```typescript
// wdio.conf.ts
import type { Options } from '@wdio/types';

export const config: Options.Testrunner = {
    specs: ['./test/specs/**/*.ts'],
    capabilities: [{
        browserName: 'chrome'
    }],
    framework: 'mocha',
    autoCompileOpts: {
        tsNodeOpts: {
            project: './tsconfig.json'
        }
    }
};
```

**❌ Bad Example:**
```javascript
// Plain JavaScript - no type hints, easy to misconfigure
module.exports = {
    // Was it 'spec' or 'specs'? No autocomplete...
    spec: ['./test/specs/**/*.js'], // Wrong! Should be 'specs'
    capabilites: [{}] // Typo not caught!
};
```

**Why this matters:**
- Catch configuration errors at compile time
- IDE autocomplete for all options
- Self-documenting configuration

### Practice 4: Organize Tests by Feature

Structure your test directory by feature area, not by test type.

**✅ Good Example:**
```
test/
├── specs/
│   ├── auth/
│   │   ├── login.spec.ts
│   │   ├── logout.spec.ts
│   │   └── password-reset.spec.ts
│   ├── checkout/
│   │   ├── cart.spec.ts
│   │   ├── payment.spec.ts
│   │   └── shipping.spec.ts
│   └── products/
│       ├── search.spec.ts
│       └── product-details.spec.ts
├── pageobjects/
│   ├── auth/
│   │   ├── LoginPage.ts
│   │   └── PasswordResetPage.ts
│   └── checkout/
│       └── CartPage.ts
└── helpers/
    └── test-data.ts
```

**❌ Bad Example:**
```
test/
├── e2e/
│   ├── test1.spec.js
│   ├── test2.spec.js
│   └── test3.spec.js
├── pages/
│   ├── page1.js
│   └── page2.js
└── smoke/
    └── smoke-tests.spec.js
```

**Why this matters:**
- Easy to find tests for specific features
- Clear ownership boundaries
- Simple to run subsets of tests
- Related code stays together

### Practice 5: Use Environment Variables Properly

Never hardcode sensitive data; use environment variables with validation.

**✅ Good Example:**
```javascript
// test/helpers/env.js
const required = (name) => {
    const value = process.env[name];
    if (!value) throw new Error(`Missing required env var: ${name}`);
    return value;
};

const optional = (name, defaultValue) => {
    return process.env[name] || defaultValue;
};

export const env = {
    baseUrl: required('BASE_URL'),
    username: required('TEST_USERNAME'),
    password: required('TEST_PASSWORD'),
    headless: optional('HEADLESS', 'false') === 'true',
    maxInstances: parseInt(optional('MAX_INSTANCES', '1'), 10)
};

// wdio.conf.js
import { env } from './test/helpers/env.js';

export const config = {
    baseUrl: env.baseUrl,
    maxInstances: env.maxInstances
};
```

**❌ Bad Example:**
```javascript
// Hardcoded credentials (security risk!)
export const config = {
    baseUrl: 'https://staging.myapp.com',
    // Credentials in code - BAD!
    capabilities: [{
        'sauce:options': {
            username: 'my-sauce-user',
            accessKey: 'xxxx-xxxxx-xxxx'
        }
    }]
};
```

**Why this matters:**
- Security: credentials not in version control
- Flexibility: same tests work in different environments
- Validation: fail fast if config is missing

### Practice 6: Configure Proper Reporters

Use appropriate reporters for local development and CI environments.

**✅ Good Example:**
```javascript
// wdio.conf.js
export const config = {
    reporters: [
        'spec',  // Console output for local dev
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false
        }]
    ],
    
    // Screenshot on failure
    afterTest: async function(test, context, { error }) {
        if (error) {
            await browser.takeScreenshot();
        }
    }
};

// wdio.conf.ci.js
import { config as baseConfig } from './wdio.conf.js';

export const config = {
    ...baseConfig,
    reporters: [
        'spec',
        ['allure', { outputDir: 'allure-results' }],
        ['junit', {
            outputDir: 'test-results/junit',
            outputFileFormat: function(options) {
                return `results-${options.cid}.xml`;
            }
        }]
    ]
};
```

**Why this matters:**
- JUnit for CI test result parsing
- Allure for detailed HTML reports
- Screenshot on failure for debugging

## Common Patterns

### Pattern 1: Base Page Object Class

Create a base class for common page object functionality.

```typescript
// test/pageobjects/Page.ts
export default class Page {
    /**
     * Opens a path relative to base URL
     */
    async open(path: string) {
        await browser.url(path);
    }
    
    /**
     * Wait for page to be fully loaded
     */
    async waitForPageLoad() {
        await browser.waitUntil(
            async () => (await browser.execute(() => document.readyState)) === 'complete',
            { timeout: 30000, timeoutMsg: 'Page did not load within 30s' }
        );
    }
    
    /**
     * Get current page title
     */
    async getTitle(): Promise<string> {
        return browser.getTitle();
    }
    
    /**
     * Get current URL
     */
    async getUrl(): Promise<string> {
        return browser.getUrl();
    }
}
```

### Pattern 2: Test Hooks for Setup/Teardown

Use hooks at appropriate levels for test lifecycle management.

```javascript
// wdio.conf.js
export const config = {
    /**
     * Runs once before all tests start
     */
    onPrepare: async function (config, capabilities) {
        // Setup test data, start mock servers, etc.
    },
    
    /**
     * Runs before each worker process starts
     */
    before: async function (capabilities, specs) {
        // Worker-level setup
    },
    
    /**
     * Runs before each test
     */
    beforeTest: async function (test, context) {
        // Per-test setup
    },
    
    /**
     * Runs after each test
     */
    afterTest: async function (test, context, { error, passed }) {
        if (error) {
            await browser.takeScreenshot();
        }
    },
    
    /**
     * Runs after all tests complete
     */
    onComplete: async function (exitCode, config, capabilities, results) {
        // Generate reports, cleanup resources
    }
};
```

### Pattern 3: Parallel Execution Configuration

Configure parallel execution for faster test runs.

```javascript
export const config = {
    // Maximum instances to run in parallel
    // Balance between speed and resource usage
    maxInstances: process.env.CI ? 10 : 1,
    
    // Instances per capability
    capabilities: [{
        maxInstances: 5,
        browserName: 'chrome'
    }, {
        maxInstances: 5,
        browserName: 'firefox'
    }],
    
    // Bail after N failures (0 = don't bail)
    bail: process.env.CI ? 5 : 0,
    
    // Spec file reporting for parallelization
    specFileRetries: 1,
    specFileRetriesDelay: 0,
    specFileRetriesDeferred: false
};
```

## Anti-Patterns to Avoid

### Anti-Pattern 1: Hardcoding Paths and URLs

Never use absolute paths or environment-specific URLs.

```javascript
// ❌ Bad: Hardcoded absolute path
specs: ['C:/Users/john/project/test/specs/**/*.js']

// ❌ Bad: Hardcoded URL
baseUrl: 'http://localhost:3000'
```

**Instead, use:**
```javascript
// ✅ Good: Relative paths
specs: ['./test/specs/**/*.js']

// ✅ Good: Environment variable
baseUrl: process.env.BASE_URL || 'http://localhost:3000'
```

### Anti-Pattern 2: Ignoring Test Isolation

Each test should be independent and not rely on other test state.

```javascript
// ❌ Bad: Tests depend on each other
describe('User flow', () => {
    it('should login', async () => {
        // Sets up state for next test
    });
    
    it('should see dashboard', async () => {
        // Depends on login from previous test!
    });
});
```

**Instead, use:**
```javascript
// ✅ Good: Each test stands alone
describe('Dashboard', () => {
    beforeEach(async () => {
        await loginAsUser(); // Helper ensures logged-in state
    });
    
    it('should display user stats', async () => {
        // Test is independent
    });
});
```

### Anti-Pattern 3: No Error Screenshots

Without screenshots, debugging CI failures is nearly impossible.

```javascript
// ❌ Bad: No failure capture
export const config = {
    // ... no afterTest hook
};
```

**Instead, use:**
```javascript
// ✅ Good: Capture failure state
export const config = {
    afterTest: async function(test, context, { error }) {
        if (error) {
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            await browser.saveScreenshot(`./error-screenshots/${test.title}-${timestamp}.png`);
        }
    }
};
```

## Installation

Install this skill in your WebdriverIO project:

```bash
npx skills add webdriverio/skills/project-setup
```

This will copy the example files to your project at `test/skills/project-setup/`.

## Working Examples

See the [examples/](./examples/) directory for complete, production-ready configuration files:

- `wdio.conf.js` - Annotated base configuration
- `wdio.conf.ci.js` - CI-specific overrides
- `env-setup.js` - Environment variable handling
- `folder-structure.md` - Recommended project organization
- `typescript-setup/` - Complete TypeScript configuration
- `.github/workflows/wdio.yml` - GitHub Actions workflow
- `gitlab-ci.yml` - GitLab CI configuration

## Further Reading

- [WebdriverIO Configuration](https://webdriver.io/docs/configuration)
- [TypeScript Setup](https://webdriver.io/docs/typescript)
- [Parallel Execution](https://webdriver.io/docs/organizingsuites)
- [Related Skill: Selectors](../selectors/)
- [Related Skill: Assertions](../assertions/)

## Contributing

Found a better practice? See [CONTRIBUTING.md](../../CONTRIBUTING.md) for how to improve this skill.
