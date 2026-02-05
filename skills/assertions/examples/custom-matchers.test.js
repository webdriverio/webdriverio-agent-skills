/**
 * Custom Matchers - Extending WebdriverIO's Expect API
 * 
 * This file demonstrates how to create and use custom matchers
 * for domain-specific assertions in your WebdriverIO tests.
 * 
 * @see https://webdriver.io/docs/api/expect-webdriverio
 */

import { expect } from '@wdio/globals';

/**
 * Setup: Add custom matchers before tests run
 * In your actual project, put this in a setup file like:
 * test/setup/customMatchers.js
 */
beforeAll(() => {
    // Extend expect with custom matchers
    expect.extend({
        /**
         * Check if an element has a validation error state
         * Works with common form validation patterns
         */
        async toHaveValidationError(element, expectedMessage) {
            const elementName = await element.selector || 'Element';
            
            try {
                // Check for aria-invalid attribute
                const ariaInvalid = await element.getAttribute('aria-invalid');
                const isInvalid = ariaInvalid === 'true';
                
                // Look for associated error message
                const errorId = await element.getAttribute('aria-describedby');
                let errorMessage = '';
                
                if (errorId) {
                    const errorEl = await $(`#${errorId}`);
                    if (await errorEl.isExisting()) {
                        errorMessage = await errorEl.getText();
                    }
                }
                
                // Check for sibling error element (common pattern)
                if (!errorMessage) {
                    const parent = await element.parentElement();
                    const errorEl = await parent.$('.error, .error-message, [class*="error"]');
                    if (await errorEl.isExisting()) {
                        errorMessage = await errorEl.getText();
                    }
                }
                
                const hasExpectedMessage = expectedMessage 
                    ? errorMessage.toLowerCase().includes(expectedMessage.toLowerCase())
                    : true;
                
                const pass = isInvalid && hasExpectedMessage;
                
                return {
                    pass,
                    message: () => pass
                        ? `Expected ${elementName} not to have validation error`
                        : `Expected ${elementName} to have validation error` + 
                          (expectedMessage ? ` with message "${expectedMessage}"` : '') +
                          (errorMessage ? `, but got "${errorMessage}"` : ', but no error found')
                };
            } catch (error) {
                return {
                    pass: false,
                    message: () => `Error checking validation state: ${error.message}`
                };
            }
        },

        /**
         * Check if element has specific CSS classes
         */
        async toHaveCssClasses(element, expectedClasses) {
            const classArray = Array.isArray(expectedClasses) ? expectedClasses : [expectedClasses];
            const elementName = await element.selector || 'Element';
            
            try {
                const classAttr = await element.getAttribute('class') || '';
                const actualClasses = classAttr.split(/\s+/).filter(Boolean);
                
                const missingClasses = classArray.filter(cls => !actualClasses.includes(cls));
                const pass = missingClasses.length === 0;
                
                return {
                    pass,
                    message: () => pass
                        ? `Expected ${elementName} not to have classes: ${classArray.join(', ')}`
                        : `Expected ${elementName} to have classes: ${missingClasses.join(', ')}\n` +
                          `Actual classes: ${actualClasses.join(', ')}`
                };
            } catch (error) {
                return {
                    pass: false,
                    message: () => `Error checking CSS classes: ${error.message}`
                };
            }
        },

        /**
         * Check if element is within viewport bounds
         * Useful for responsive testing
         */
        async toBeWithinViewport(element) {
            const elementName = await element.selector || 'Element';
            
            try {
                const location = await element.getLocation();
                const size = await element.getSize();
                const viewportSize = await browser.getWindowSize();
                
                const isWithin = 
                    location.x >= 0 &&
                    location.y >= 0 &&
                    (location.x + size.width) <= viewportSize.width &&
                    (location.y + size.height) <= viewportSize.height;
                
                return {
                    pass: isWithin,
                    message: () => isWithin
                        ? `Expected ${elementName} not to be within viewport`
                        : `Expected ${elementName} to be within viewport.\n` +
                          `Element: x=${location.x}, y=${location.y}, w=${size.width}, h=${size.height}\n` +
                          `Viewport: ${viewportSize.width}x${viewportSize.height}`
                };
            } catch (error) {
                return {
                    pass: false,
                    message: () => `Error checking viewport bounds: ${error.message}`
                };
            }
        },

        /**
         * Check if an element's text matches a monetary value
         */
        async toHaveMonetaryValue(element, { min, max, currency = '$' }) {
            const elementName = await element.selector || 'Element';
            
            try {
                const text = await element.getText();
                const numericMatch = text.replace(/[^0-9.]/g, '');
                const value = parseFloat(numericMatch);
                
                const hasValidValue = !isNaN(value);
                const hasCurrency = text.includes(currency);
                const inRange = (min === undefined || value >= min) && 
                               (max === undefined || value <= max);
                
                const pass = hasValidValue && hasCurrency && inRange;
                
                return {
                    pass,
                    message: () => pass
                        ? `Expected ${elementName} not to have monetary value in range`
                        : `Expected ${elementName} to have monetary value ${currency}${min || '0'}-${currency}${max || '∞'}\n` +
                          `Actual: "${text}" (parsed: ${value})`
                };
            } catch (error) {
                return {
                    pass: false,
                    message: () => `Error checking monetary value: ${error.message}`
                };
            }
        },

        /**
         * Check if loading has completed (no loading indicators)
         */
        async toHaveFinishedLoading(browserObj) {
            try {
                // Check for common loading indicators
                const loadingSelectors = [
                    '.loading',
                    '.spinner',
                    '[data-loading="true"]',
                    '[aria-busy="true"]',
                    '.skeleton'
                ];
                
                let foundLoading = false;
                for (const selector of loadingSelectors) {
                    const elements = await $$(selector);
                    for (const el of elements) {
                        if (await el.isDisplayed()) {
                            foundLoading = true;
                            break;
                        }
                    }
                    if (foundLoading) break;
                }
                
                return {
                    pass: !foundLoading,
                    message: () => foundLoading
                        ? 'Expected page to have finished loading, but loading indicators found'
                        : 'Expected page to still be loading'
                };
            } catch (error) {
                return {
                    pass: false,
                    message: () => `Error checking loading state: ${error.message}`
                };
            }
        }
    });
});

describe('Custom Matcher Examples', () => {
    describe('toHaveCssClasses', () => {
        it('should verify element has specific CSS classes', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            const submitButton = await $('button[type="submit"]');
            
            // Check for CSS class
            await expect(submitButton).toHaveCssClasses('radius');
        });

        it('should verify element has multiple CSS classes', async () => {
            await browser.url('https://the-internet.herokuapp.com/');
            
            const content = await $('#content');
            await expect(content).toExist();
            
            // The #content div may have specific classes
            // Using a basic check here since we're on a demo site
        });
    });

    describe('toBeWithinViewport', () => {
        it('should verify element is within viewport', async () => {
            await browser.url('https://the-internet.herokuapp.com/');
            
            const heading = await $('h1');
            await expect(heading).toBeWithinViewport();
        });
    });

    describe('toHaveFinishedLoading', () => {
        it('should verify page has finished loading', async () => {
            await browser.url('https://the-internet.herokuapp.com/');
            
            // Wait for page to settle
            await browser.pause(500);
            
            // Check no loading indicators
            await expect(browser).toHaveFinishedLoading();
        });
    });
});

describe('Matcher Factory Pattern', () => {
    /**
     * Create a matcher factory for domain-specific assertions
     * This allows creating parameterized matchers
     */
    const createRangeMatcher = (propertyName, getValue) => {
        return async function(element, { min, max }) {
            const elementName = await element.selector || 'Element';
            
            try {
                const value = await getValue(element);
                const inRange = (min === undefined || value >= min) && 
                               (max === undefined || value <= max);
                
                return {
                    pass: inRange,
                    message: () => inRange
                        ? `Expected ${elementName} ${propertyName} not to be in range [${min}, ${max}]`
                        : `Expected ${elementName} ${propertyName} to be in range [${min}, ${max}], but was ${value}`
                };
            } catch (error) {
                return {
                    pass: false,
                    message: () => `Error checking ${propertyName}: ${error.message}`
                };
            }
        };
    };

    it('demonstrates matcher factory usage', async () => {
        // Example: Create width range matcher
        const toHaveWidthInRange = createRangeMatcher('width', async (el) => {
            const size = await el.getSize();
            return size.width;
        });
        
        await browser.url('https://the-internet.herokuapp.com/');
        const content = await $('#content');
        
        // Use the custom matcher directly
        const result = await toHaveWidthInRange(content, { min: 100, max: 2000 });
        expect(result.pass).toBe(true);
    });
});

describe('Composing Matchers', () => {
    /**
     * Helper to combine multiple assertions
     */
    async function expectFormField(selector, { 
        isRequired = false, 
        hasLabel = false,
        hasPlaceholder = null
    }) {
        const field = await $(selector);
        
        await expect(field).toExist();
        await expect(field).toBeDisplayed();
        
        if (isRequired) {
            const required = await field.getAttribute('required');
            expect(required).not.toBeNull();
        }
        
        if (hasPlaceholder) {
            const placeholder = await field.getAttribute('placeholder');
            expect(placeholder).toContain(hasPlaceholder);
        }
        
        if (hasLabel) {
            const id = await field.getAttribute('id');
            if (id) {
                const label = await $(`label[for="${id}"]`);
                await expect(label).toExist();
            }
        }
    }

    it('should use composed assertion helper', async () => {
        await browser.url('https://the-internet.herokuapp.com/login');
        
        await expectFormField('#username', {
            isRequired: false,
            hasLabel: true
        });
    });
});

describe('Best Practices for Custom Matchers', () => {
    it('documents matcher best practices', () => {
        // ✅ DO: Return clear, actionable error messages
        // ✅ DO: Handle errors gracefully
        // ✅ DO: Make matchers async-aware
        // ✅ DO: Use descriptive matcher names
        // ✅ DO: Document expected parameters
        
        // ❌ DON'T: Throw errors directly (return { pass: false, message })
        // ❌ DON'T: Use synchronous operations on elements
        // ❌ DON'T: Create matchers that are too specific to one test
        // ❌ DON'T: Forget to handle the negation case (.not)
        
        expect(true).toBe(true);
    });
});
