# Recommended Project Folder Structure

This document outlines the recommended folder structure for WebdriverIO projects.

## Basic Structure

```
my-wdio-project/
├── .github/
│   └── workflows/
│       └── wdio.yml              # GitHub Actions workflow
├── test/
│   ├── specs/                    # Test specifications
│   │   ├── auth/                 # Authentication tests
│   │   │   ├── login.spec.js
│   │   │   ├── logout.spec.js
│   │   │   └── password-reset.spec.js
│   │   ├── checkout/             # Checkout flow tests
│   │   │   ├── cart.spec.js
│   │   │   ├── payment.spec.js
│   │   │   └── shipping.spec.js
│   │   └── products/             # Product tests
│   │       ├── search.spec.js
│   │       └── product-details.spec.js
│   ├── pageobjects/              # Page Object Model classes
│   │   ├── base/
│   │   │   └── Page.js           # Base page class
│   │   ├── auth/
│   │   │   ├── LoginPage.js
│   │   │   └── PasswordResetPage.js
│   │   └── checkout/
│   │       └── CartPage.js
│   ├── helpers/                  # Test utilities
│   │   ├── env-setup.js          # Environment config
│   │   ├── test-data.js          # Test data generators
│   │   └── custom-commands.js    # Custom browser commands
│   ├── fixtures/                 # Static test data
│   │   ├── users.json
│   │   └── products.json
│   └── setup/                    # Test setup files
│       ├── customMatchers.js
│       └── globalSetup.js
├── error-screenshots/            # Failure screenshots (gitignored)
├── test-results/                 # Test reports (gitignored)
│   ├── allure-results/
│   ├── junit/
│   └── screenshots/
├── downloads/                    # Browser downloads (gitignored)
├── .env                          # Local environment vars (gitignored)
├── .env.example                  # Example environment file
├── .gitignore
├── package.json
├── wdio.conf.js                  # Base configuration
├── wdio.conf.ci.js               # CI configuration
├── wdio.conf.local.js            # Local overrides (optional)
└── README.md
```

## Detailed Breakdown

### `/test/specs/`

Organize tests by feature area, not by test type.

```
specs/
├── auth/
│   ├── login.spec.js           # Login functionality
│   ├── logout.spec.js          # Logout functionality
│   └── registration.spec.js    # New user registration
├── user/
│   ├── profile.spec.js         # Profile management
│   └── settings.spec.js        # User settings
└── common/
    └── navigation.spec.js      # Shared navigation tests
```

### `/test/pageobjects/`

Mirror the specs structure for easy association.

```
pageobjects/
├── base/
│   └── Page.js                 # Common functionality
├── auth/
│   ├── LoginPage.js
│   └── RegistrationPage.js
├── user/
│   ├── ProfilePage.js
│   └── SettingsPage.js
└── components/                 # Reusable components
    ├── Header.js
    ├── Footer.js
    └── Modal.js
```

### `/test/helpers/`

Utility functions and shared logic.

```
helpers/
├── env-setup.js               # Environment configuration
├── test-data.js               # Data generators
│   - generateUser()
│   - generateProduct()
├── custom-commands.js         # Browser extensions
│   - browser.login()
│   - browser.clearSession()
├── api-client.js              # API helpers for setup
└── assertions.js              # Custom assertion helpers
```

### `/test/fixtures/`

Static test data files.

```
fixtures/
├── users.json                 # Test user accounts
├── products.json              # Test product data
├── addresses.json             # Test addresses
└── paymentMethods.json        # Test payment data
```

## Configuration Files

### Multiple Config Files

```
# Base configuration
wdio.conf.js

# CI-specific (extends base)
wdio.conf.ci.js

# Local development overrides (optional, gitignored)
wdio.conf.local.js

# Specific browser testing
wdio.conf.firefox.js
wdio.conf.safari.js

# Mobile testing
wdio.conf.ios.js
wdio.conf.android.js
```

## TypeScript Project Structure

For TypeScript projects, add these adjustments:

```
my-wdio-project/
├── test/
│   ├── specs/
│   │   └── **/*.spec.ts       # TypeScript specs
│   ├── pageobjects/
│   │   └── **/*.ts            # TypeScript page objects
│   └── types/
│       └── custom.d.ts        # Custom type definitions
├── tsconfig.json              # TypeScript configuration
├── wdio.conf.ts               # TypeScript config
└── package.json
    # Include ts-node and @types packages
```

### tsconfig.json

```json
{
  "compilerOptions": {
    "moduleResolution": "node",
    "module": "ESNext",
    "target": "ES2022",
    "lib": ["ES2022"],
    "types": [
      "node",
      "@wdio/globals/types",
      "expect-webdriverio",
      "@wdio/mocha-framework"
    ],
    "skipLibCheck": true,
    "noEmit": true,
    "allowImportingTsExtensions": true,
    "strict": true,
    "baseUrl": ".",
    "paths": {
      "@pages/*": ["test/pageobjects/*"],
      "@helpers/*": ["test/helpers/*"],
      "@fixtures/*": ["test/fixtures/*"]
    }
  },
  "include": ["test/**/*.ts", "wdio.conf.ts"]
}
```

## .gitignore

```gitignore
# Dependencies
node_modules/

# Test Results
error-screenshots/
test-results/
allure-results/
allure-report/
coverage/

# Downloads
downloads/

# Environment
.env
.env.local

# IDE
.idea/
.vscode/
*.sublime-*

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*

# Build
dist/
build/

# Local config overrides
wdio.conf.local.js
```

## Best Practices

1. **Feature-based organization**: Group by feature, not layer
2. **Consistent naming**: Use kebab-case for files, PascalCase for classes
3. **Clear separation**: Keep test data separate from test logic
4. **Reusable components**: Extract common elements to components
5. **Environment isolation**: Never commit .env files
