/**
 * Environment Variable Setup
 * 
 * Centralized environment variable handling with validation.
 * Import this at the start of your wdio.conf.js.
 * 
 * Usage:
 * import { env } from './test/helpers/env-setup.js';
 * 
 * Required variables in .env or environment:
 * - BASE_URL: Application URL to test
 * - TEST_USERNAME: Test account username
 * - TEST_PASSWORD: Test account password
 * 
 * Optional variables:
 * - HEADLESS: Run in headless mode (true/false)
 * - MAX_INSTANCES: Parallel browser instances
 * - LOG_LEVEL: Logging verbosity
 * - SAUCE_USERNAME: Sauce Labs username
 * - SAUCE_ACCESS_KEY: Sauce Labs access key
 */

// Load .env file if dotenv is available
try {
    const dotenv = await import('dotenv');
    dotenv.config();
} catch (e) {
    // dotenv not installed, use system environment variables
}

/**
 * Get a required environment variable
 * Throws if not defined
 */
function required(name) {
    const value = process.env[name];
    if (!value) {
        throw new Error(
            `Missing required environment variable: ${name}\n` +
            `Please set it in your .env file or environment.`
        );
    }
    return value;
}

/**
 * Get an optional environment variable with default
 */
function optional(name, defaultValue) {
    return process.env[name] || defaultValue;
}

/**
 * Parse a boolean environment variable
 */
function optionalBool(name, defaultValue = false) {
    const value = process.env[name];
    if (value === undefined) return defaultValue;
    return value.toLowerCase() === 'true';
}

/**
 * Parse an integer environment variable
 */
function optionalInt(name, defaultValue) {
    const value = process.env[name];
    if (value === undefined) return defaultValue;
    const parsed = parseInt(value, 10);
    if (isNaN(parsed)) {
        console.warn(`Warning: ${name} is not a valid integer, using default: ${defaultValue}`);
        return defaultValue;
    }
    return parsed;
}

/**
 * Validated environment configuration
 */
export const env = {
    // Application URLs
    baseUrl: required('BASE_URL'),
    apiUrl: optional('API_URL', ''),
    
    // Test credentials
    username: required('TEST_USERNAME'),
    password: required('TEST_PASSWORD'),
    adminUsername: optional('TEST_ADMIN_USERNAME', ''),
    adminPassword: optional('TEST_ADMIN_PASSWORD', ''),
    
    // Browser configuration
    headless: optionalBool('HEADLESS', false),
    browser: optional('BROWSER', 'chrome'),
    maxInstances: optionalInt('MAX_INSTANCES', 1),
    
    // Logging
    logLevel: optional('LOG_LEVEL', 'info'),
    
    // Timeouts (milliseconds)
    timeout: optionalInt('TEST_TIMEOUT', 60000),
    waitTimeout: optionalInt('WAIT_TIMEOUT', 10000),
    
    // CI detection
    isCI: optionalBool('CI', false),
    
    // Cloud services
    sauceUsername: optional('SAUCE_USERNAME', ''),
    sauceAccessKey: optional('SAUCE_ACCESS_KEY', ''),
    browserStackUser: optional('BROWSERSTACK_USERNAME', ''),
    browserStackKey: optional('BROWSERSTACK_ACCESS_KEY', '')
};

/**
 * Validate all required variables on module load
 * This ensures early failure if configuration is missing
 */
export function validateEnv() {
    const required = ['baseUrl', 'username', 'password'];
    const missing = required.filter(key => !env[key]);
    
    if (missing.length > 0) {
        throw new Error(
            `Missing required configuration: ${missing.join(', ')}\n` +
            `Please check your environment variables.`
        );
    }
    
    console.log('✅ Environment configuration validated');
    console.log(`📍 Base URL: ${env.baseUrl}`);
    console.log(`🖥️  Browser: ${env.browser}${env.headless ? ' (headless)' : ''}`);
    console.log(`🔢 Max instances: ${env.maxInstances}`);
}

/**
 * Get Chrome capabilities based on environment
 */
export function getChromeCapabilities() {
    const args = [];
    
    if (env.headless) {
        args.push('--headless', '--disable-gpu');
    }
    
    if (env.isCI) {
        args.push('--no-sandbox', '--disable-dev-shm-usage');
    }
    
    args.push('--window-size=1920,1080');
    
    return {
        browserName: 'chrome',
        'goog:chromeOptions': {
            args,
            prefs: {
                'credentials_enable_service': false,
                'profile.password_manager_enabled': false
            }
        }
    };
}

/**
 * Get Firefox capabilities based on environment
 */
export function getFirefoxCapabilities() {
    const args = [];
    
    if (env.headless) {
        args.push('-headless');
    }
    
    return {
        browserName: 'firefox',
        'moz:firefoxOptions': {
            args
        }
    };
}

/**
 * Example .env file content
 * Save this as .env in your project root
 */
export const envTemplate = `
# Application URLs
BASE_URL=http://localhost:3000
API_URL=http://localhost:3001/api

# Test Credentials
TEST_USERNAME=testuser
TEST_PASSWORD=testpassword
TEST_ADMIN_USERNAME=admin
TEST_ADMIN_PASSWORD=adminpassword

# Browser Configuration
HEADLESS=false
BROWSER=chrome
MAX_INSTANCES=1

# Logging
LOG_LEVEL=info

# Timeouts (milliseconds)
TEST_TIMEOUT=60000
WAIT_TIMEOUT=10000

# Cloud Services (optional)
# SAUCE_USERNAME=your-sauce-username
# SAUCE_ACCESS_KEY=your-sauce-key
# BROWSERSTACK_USERNAME=your-bs-username
# BROWSERSTACK_ACCESS_KEY=your-bs-key
`.trim();
