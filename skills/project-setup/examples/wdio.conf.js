/**
 * WebdriverIO Base Configuration
 * 
 * This is a production-ready configuration file with extensive comments
 * explaining each option. Use this as your wdio.conf.js starting point.
 * 
 * @see https://webdriver.io/docs/configuration
 */

export const config = {
    // ====================
    // Test Files
    // ====================
    
    /**
     * Specs: Define which test files to run
     * - Use relative paths from project root
     * - Supports glob patterns
     * - Can specify multiple patterns
     */
    specs: [
        './test/specs/**/*.spec.js',
        './test/specs/**/*.spec.ts'
    ],
    
    /**
     * Specs to exclude from runs
     * Useful for temporarily skipping tests
     */
    exclude: [
        './test/specs/**/*.skip.js'
    ],
    
    // ====================
    // Suites
    // ====================
    
    /**
     * Named test suites for running subsets
     * Run with: npx wdio --suite smoke
     */
    suites: {
        smoke: ['./test/specs/smoke/**/*.spec.js'],
        regression: ['./test/specs/regression/**/*.spec.js'],
        auth: ['./test/specs/auth/**/*.spec.js'],
        checkout: ['./test/specs/checkout/**/*.spec.js']
    },
    
    // ====================
    // Browser Capabilities
    // ====================
    
    /**
     * Maximum browser instances to run in parallel
     * Balance between speed and system resources
     * Set to 1 for local development, higher for CI
     */
    maxInstances: 1,
    
    /**
     * Browser capabilities
     * Each capability runs as a separate worker process
     */
    capabilities: [{
        maxInstances: 5,
        browserName: 'chrome',
        acceptInsecureCerts: true,
        
        // Chrome-specific options
        'goog:chromeOptions': {
            // args: ['--headless', '--disable-gpu']  // Uncomment for headless
            prefs: {
                // Disable "Save password" prompts
                'credentials_enable_service': false,
                'profile.password_manager_enabled': false,
                
                // Set download directory
                'download.default_directory': './downloads'
            }
        }
    }],
    
    // ====================
    // Test Configuration
    // ====================
    
    /**
     * Default timeout for all waitFor* commands
     * This is how long WebdriverIO waits for elements
     */
    waitforTimeout: 10000,
    
    /**
     * Timeout for WebDriver requests (ms)
     */
    connectionRetryTimeout: 120000,
    
    /**
     * Number of retries for WebDriver connection
     */
    connectionRetryCount: 3,
    
    /**
     * Base URL for browser.url() calls
     * Use environment variable for flexibility
     */
    baseUrl: process.env.BASE_URL || 'http://localhost:3000',
    
    // ====================
    // Services
    // ====================
    
    /**
     * WebdriverIO services
     * Services handle browser startup and additional features
     */
    services: [
        'chromedriver',
        // 'geckodriver',  // Uncomment for Firefox
        // 'selenium-standalone',
        // ['sauce', {
        //     sauceConnect: true,
        //     sauceConnectOpts: { /* options */ }
        // }]
    ],
    
    // ====================
    // Test Framework
    // ====================
    
    /**
     * Test framework to use
     * Options: 'mocha', 'jasmine', 'cucumber'
     */
    framework: 'mocha',
    
    /**
     * Mocha options
     */
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,  // Per-test timeout
        retries: 0       // Test retries (0 = no retry)
    },
    
    // ====================
    // Reporters
    // ====================
    
    /**
     * Test reporters for output
     * - spec: Console output
     * - allure: Rich HTML reports
     * - junit: CI-compatible XML
     */
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false
        }]
    ],
    
    /**
     * Log level
     * Options: 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'silent'
     */
    logLevel: 'info',
    
    // ====================
    // Bail Configuration
    // ====================
    
    /**
     * Stop after N test failures
     * 0 = don't bail (run all tests)
     */
    bail: 0,
    
    // ====================
    // Retry Configuration
    // ====================
    
    /**
     * Number of times to retry failed spec files
     */
    specFileRetries: 1,
    
    /**
     * Delay between spec file retries (ms)
     */
    specFileRetriesDelay: 0,
    
    /**
     * Whether to retry immediately or defer to end
     */
    specFileRetriesDeferred: false,
    
    // ====================
    // Hooks
    // ====================
    
    /**
     * Runs once before all workers start
     * Good for: global setup, starting mock servers
     */
    onPrepare: async function (config, capabilities) {
        console.log('🚀 Starting WebdriverIO test run');
    },
    
    /**
     * Runs before each worker starts
     * Good for: worker-specific setup
     */
    before: async function (capabilities, specs) {
        // Add custom commands
        browser.addCommand('login', async (username, password) => {
            await browser.url('/login');
            await $('#username').setValue(username);
            await $('#password').setValue(password);
            await $('button[type="submit"]').click();
        });
    },
    
    /**
     * Runs before each test
     * Good for: test data setup, navigation
     */
    beforeTest: async function (test, context) {
        // console.log(`Starting test: ${test.title}`);
    },
    
    /**
     * Runs after each test
     * Good for: screenshots, cleanup
     */
    afterTest: async function (test, context, { error, passed }) {
        if (error) {
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const screenshotName = `${test.title.replace(/\s+/g, '_')}-${timestamp}.png`;
            await browser.saveScreenshot(`./error-screenshots/${screenshotName}`);
            console.log(`📸 Screenshot saved: ${screenshotName}`);
        }
    },
    
    /**
     * Runs after each spec file
     */
    afterSpec: async function (test, context) {
        // Cleanup after each spec file
    },
    
    /**
     * Runs after all tests complete
     * Good for: report generation, cleanup
     */
    onComplete: async function (exitCode, config, capabilities, results) {
        console.log(`✅ Tests completed with exit code: ${exitCode}`);
    },
    
    /**
     * Runs when worker crashes (refresh hook)
     */
    onReload: async function (oldSessionId, newSessionId) {
        console.log('⚠️ Browser session refreshed');
    }
};
