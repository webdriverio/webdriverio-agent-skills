/**
 * Element Assertions - Validating Element State and Properties
 * 
 * This file demonstrates best practices for asserting on element
 * visibility, state, and properties using WebdriverIO's expect API.
 * 
 * @see https://webdriver.io/docs/api/expect-webdriverio
 */

describe('Element State Assertions', () => {
    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com/');
    });

    describe('Visibility Assertions', () => {
        it('should assert element is displayed', async () => {
            // ✅ toBeDisplayed - element is visible in viewport
            const heading = await $('h1');
            await expect(heading).toBeDisplayed();
        });

        it('should assert element exists in DOM', async () => {
            // ✅ toExist - element is in DOM (may not be visible)
            const content = await $('#content');
            await expect(content).toExist();
        });

        it('should assert element is NOT displayed', async () => {
            await browser.url('https://the-internet.herokuapp.com/dynamic_loading/1');
            
            // ✅ Negative assertion with timeout
            await expect($('#finish')).not.toBeDisplayed();
            
            // Click to trigger loading
            await $('#start button').click();
            
            // Wait for it to appear
            await expect($('#finish')).toBeDisplayed({ wait: 10000 });
        });

        it('should assert element presence in viewport', async () => {
            // ✅ toBeDisplayedInViewport - visible and in current viewport
            const heading = await $('h1');
            await expect(heading).toBeDisplayedInViewport();
        });
    });

    describe('Interactivity Assertions', () => {
        it('should assert element is clickable', async () => {
            // ✅ toBeClickable - displayed AND enabled
            const link = await $('a[href="/login"]');
            await expect(link).toBeClickable();
        });

        it('should assert element is enabled', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            // ✅ toBeEnabled - form element is not disabled
            const submitButton = await $('button[type="submit"]');
            await expect(submitButton).toBeEnabled();
        });

        it('should assert element is disabled', async () => {
            await browser.url('https://the-internet.herokuapp.com/dynamic_controls');
            
            // The input starts disabled
            const input = await $('#input-example input');
            await expect(input).toBeDisabled();
            
            // Click enable button
            await $('#input-example button').click();
            
            // Wait for it to become enabled
            await expect(input).toBeEnabled({ wait: 5000 });
        });

        it('should assert element is focused', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            const usernameInput = await $('#username');
            await usernameInput.click();
            
            // ✅ toBeFocused - element has document focus
            await expect(usernameInput).toBeFocused();
        });
    });

    describe('Form State Assertions', () => {
        it('should assert checkbox is selected', async () => {
            await browser.url('https://the-internet.herokuapp.com/checkboxes');
            
            const checkboxes = await $$('input[type="checkbox"]');
            
            // Check the state of checkboxes
            // First checkbox is unchecked by default
            await expect(checkboxes[0]).not.toBeSelected();
            
            // Second checkbox is checked by default
            await expect(checkboxes[1]).toBeSelected();
        });

        it('should assert input has specific value', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            const usernameInput = await $('#username');
            await usernameInput.setValue('testuser');
            
            // ✅ toHaveValue - for input field values
            await expect(usernameInput).toHaveValue('testuser');
        });
    });

    describe('Element Collection Assertions', () => {
        it('should assert array size', async () => {
            await browser.url('https://the-internet.herokuapp.com/checkboxes');
            
            const checkboxes = await $$('input[type="checkbox"]');
            
            // ✅ toBeElementsArrayOfSize - exact count
            await expect(checkboxes).toBeElementsArrayOfSize(2);
        });

        it('should assert array size with range', async () => {
            await browser.url('https://the-internet.herokuapp.com/');
            
            const links = await $$('#content a');
            
            // ✅ Flexible size assertions
            await expect(links).toBeElementsArrayOfSize({ gte: 1 }); // At least 1
            await expect(links).toBeElementsArrayOfSize({ lte: 100 }); // At most 100
            await expect(links).toBeElementsArrayOfSize({ gte: 1, lte: 100 }); // Range
        });
    });
});

describe('Browser State Assertions', () => {
    it('should assert page URL', async () => {
        await browser.url('https://the-internet.herokuapp.com/login');
        
        // ✅ toHaveUrl - exact URL match
        await expect(browser).toHaveUrl('https://the-internet.herokuapp.com/login');
        
        // Partial URL match
        await expect(browser).toHaveUrlContaining('/login');
    });

    it('should assert page title', async () => {
        await browser.url('https://the-internet.herokuapp.com/');
        
        // ✅ toHaveTitle - exact or partial title match
        await expect(browser).toHaveTitle('The Internet');
        await expect(browser).toHaveTitleContaining('Internet');
    });
});

describe('Assertion Options', () => {
    it('should customize timeout with wait option', async () => {
        await browser.url('https://the-internet.herokuapp.com/dynamic_loading/1');
        await $('#start button').click();
        
        // ✅ Custom wait timeout for slow elements
        await expect($('#finish')).toBeDisplayed({ 
            wait: 10000  // Wait up to 10 seconds
        });
    });

    it('should use custom assertion message', async () => {
        await browser.url('https://the-internet.herokuapp.com/');
        
        // ✅ Custom message appears on failure
        await expect($('h1')).toBeDisplayed({
            message: 'Main heading should be visible on homepage'
        });
    });

    it('should configure polling interval', async () => {
        await browser.url('https://the-internet.herokuapp.com/');
        
        // ✅ Custom interval between retries
        await expect($('#content')).toExist({
            wait: 5000,
            interval: 100  // Check every 100ms
        });
    });
});

describe('Assertion Anti-Patterns', () => {
    it('demonstrates what NOT to do', async () => {
        await browser.url('https://the-internet.herokuapp.com/login');
        
        // ❌ BAD: Using manual boolean checks
        // const isDisplayed = await $('h2').isDisplayed();
        // expect(isDisplayed).toBe(true); // No auto-wait, snapshot check
        
        // ❌ BAD: Missing await (assertion never executes!)
        // expect($('h2')).toBeDisplayed(); // Missing await!
        
        // ❌ BAD: Using browser.pause before assertions
        // await browser.pause(3000);
        // await expect($('h2')).toBeDisplayed();
        
        // ✅ GOOD: Use WebdriverIO expect with await
        await expect($('h2')).toBeDisplayed();
    });
});
