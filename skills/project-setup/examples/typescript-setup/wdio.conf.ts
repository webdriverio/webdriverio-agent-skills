/**
 * WebdriverIO TypeScript Configuration
 * 
 * Full TypeScript support with type checking for all options.
 * Requires: npm install --save-dev typescript ts-node @types/node
 * 
 * @see https://webdriver.io/docs/typescript
 */

import type { Options } from '@wdio/types';

/**
 * Base configuration with full TypeScript support
 */
export const config: Options.Testrunner = {
    // ====================
    // Test Files
    // ====================
    
    specs: [
        './test/specs/**/*.spec.ts'
    ],
    
    exclude: [],
    
    suites: {
        smoke: ['./test/specs/smoke/**/*.spec.ts'],
        regression: ['./test/specs/regression/**/*.spec.ts']
    },
    
    // ====================
    // Capabilities
    // ====================
    
    maxInstances: 1,
    
    capabilities: [{
        maxInstances: 5,
        browserName: 'chrome',
        acceptInsecureCerts: true,
        'goog:chromeOptions': {
            args: process.env.HEADLESS === 'true' 
                ? ['--headless', '--disable-gpu', '--no-sandbox']
                : []
        }
    }],
    
    // ====================
    // Configuration
    // ====================
    
    baseUrl: process.env.BASE_URL || 'http://localhost:3000',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    
    // ====================
    // Services
    // ====================
    
    services: ['chromedriver'],
    
    // ====================
    // Framework
    // ====================
    
    framework: 'mocha',
    
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },
    
    // ====================
    // TypeScript Compilation
    // ====================
    
    autoCompileOpts: {
        autoCompile: true,
        tsNodeOpts: {
            project: './tsconfig.json',
            transpileOnly: true  // Faster, skip type checking in tests
        }
    },
    
    // ====================
    // Reporters
    // ====================
    
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false
        }]
    ],
    
    logLevel: 'info',
    
    // ====================
    // Hooks (with TypeScript types)
    // ====================
    
    onPrepare: async (
        config: Options.Testrunner,
        capabilities: WebdriverIO.Capabilities[]
    ): Promise<void> => {
        console.log('🚀 Starting WebdriverIO test run');
    },
    
    before: async (
        capabilities: WebdriverIO.Capabilities,
        specs: string[]
    ): Promise<void> => {
        // Add typed custom commands
        browser.addCommand('waitForUrlContains', async (text: string, timeout = 10000) => {
            await browser.waitUntil(
                async () => (await browser.getUrl()).includes(text),
                { timeout, timeoutMsg: `URL did not contain "${text}"` }
            );
        });
    },
    
    beforeTest: async (
        test: Frameworks.Test,
        context: any
    ): Promise<void> => {
        // Per-test setup
    },
    
    afterTest: async (
        test: Frameworks.Test,
        context: any,
        result: { error?: Error; passed: boolean }
    ): Promise<void> => {
        if (result.error) {
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const sanitizedTitle = test.title.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 50);
            await browser.saveScreenshot(`./error-screenshots/${sanitizedTitle}-${timestamp}.png`);
        }
    },
    
    onComplete: async (
        exitCode: number,
        config: Options.Testrunner,
        capabilities: WebdriverIO.Capabilities[],
        results: any
    ): Promise<void> => {
        console.log(`✅ Tests completed with exit code: ${exitCode}`);
    }
};

// CI configuration override
export const ciConfig: Options.Testrunner = {
    ...config,
    maxInstances: 10,
    capabilities: [{
        maxInstances: 5,
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: ['--headless', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage']
        }
    }],
    bail: 5,
    specFileRetries: 2
};
