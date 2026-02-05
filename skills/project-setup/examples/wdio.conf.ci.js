/**
 * WebdriverIO CI Configuration
 * 
 * This configuration extends the base config with CI-specific settings.
 * Use this in CI pipelines: npx wdio wdio.conf.ci.js
 * 
 * @see https://webdriver.io/docs/configuration
 */

import { config as baseConfig } from './wdio.conf.js';

export const config = {
    ...baseConfig,
    
    // ====================
    // CI-Specific Settings
    // ====================
    
    /**
     * Maximum instances for parallel execution
     * CI servers typically have more resources
     */
    maxInstances: 10,
    
    /**
     * Headless browser capabilities for CI
     */
    capabilities: [{
        maxInstances: 5,
        browserName: 'chrome',
        acceptInsecureCerts: true,
        'goog:chromeOptions': {
            args: [
                '--headless',
                '--disable-gpu',
                '--no-sandbox',
                '--disable-dev-shm-usage',  // Overcome limited container memory
                '--disable-extensions',
                '--window-size=1920,1080'
            ]
        }
    }, {
        maxInstances: 5,
        browserName: 'firefox',
        acceptInsecureCerts: true,
        'moz:firefoxOptions': {
            args: ['-headless']
        }
    }],
    
    /**
     * Bail configuration for CI
     * Stop after 5 failures to save time/resources
     */
    bail: 5,
    
    /**
     * Increase retries for flaky test handling
     */
    specFileRetries: 2,
    specFileRetriesDeferred: true,  // Retry at end for better stability
    
    /**
     * CI-specific reporters
     */
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false
        }],
        ['junit', {
            outputDir: 'test-results/junit',
            outputFileFormat: function(options) {
                return `results-${options.cid}-${Date.now()}.xml`;
            }
        }]
    ],
    
    /**
     * Reduce log level for CI (cleaner logs)
     */
    logLevel: 'warn',
    
    // ====================
    // CI Services
    // ====================
    
    services: [
        'chromedriver',
        'geckodriver'
    ],
    
    // ====================
    // CI-Specific Hooks
    // ====================
    
    /**
     * Enhanced screenshot capture for debugging
     */
    afterTest: async function (test, context, { error, passed }) {
        // Always save screenshot in CI for debugging
        if (error) {
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const sanitizedTitle = test.title.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 50);
            const screenshotDir = './test-results/screenshots';
            const screenshotPath = `${screenshotDir}/${sanitizedTitle}-${timestamp}.png`;
            
            await browser.saveScreenshot(screenshotPath);
            console.log(`📸 Error screenshot: ${screenshotPath}`);
            
            // Log current URL for debugging
            const url = await browser.getUrl();
            console.log(`📍 Current URL: ${url}`);
            
            // Capture browser logs
            try {
                const logs = await browser.getLogs('browser');
                if (logs.length > 0) {
                    console.log('🔧 Browser logs:');
                    logs.slice(-5).forEach(log => {
                        console.log(`  [${log.level}] ${log.message}`);
                    });
                }
            } catch (e) {
                // Browser log capture not supported
            }
        }
    },
    
    onComplete: async function (exitCode, config, capabilities, results) {
        console.log('\n' + '='.repeat(60));
        console.log('📊 CI Test Run Summary');
        console.log('='.repeat(60));
        console.log(`Exit Code: ${exitCode}`);
        
        if (results) {
            const { passed, failed, skipped } = results;
            console.log(`✅ Passed: ${passed || 0}`);
            console.log(`❌ Failed: ${failed || 0}`);
            console.log(`⏭️  Skipped: ${skipped || 0}`);
        }
        
        console.log('='.repeat(60) + '\n');
    }
};
