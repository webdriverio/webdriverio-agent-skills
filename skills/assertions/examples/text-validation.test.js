/**
 * Text Validation - Asserting on Element Text Content
 * 
 * This file demonstrates best practices for asserting on text content
 * including exact matches, partial matches, and regex patterns.
 * 
 * @see https://webdriver.io/docs/api/expect-webdriverio
 */

describe('Text Content Assertions', () => {
    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com/');
    });

    describe('Exact Text Matching', () => {
        it('should assert exact text content', async () => {
            const heading = await $('h1');
            
            // ✅ toHaveText - exact text match (trimmed)
            await expect(heading).toHaveText('Welcome to the-internet');
        });

        it('should match text with whitespace normalization', async () => {
            // WebdriverIO normalizes whitespace by default
            // "  Hello   World  " matches "Hello World"
            const heading = await $('h1');
            await expect(heading).toHaveText('Welcome to the-internet');
        });
    });

    describe('Partial Text Matching', () => {
        it('should assert text contains substring', async () => {
            const heading = await $('h1');
            
            // ✅ toHaveTextContaining - substring match
            await expect(heading).toHaveTextContaining('Welcome');
            await expect(heading).toHaveTextContaining('the-internet');
        });

        it('should use expect.stringContaining for partials', async () => {
            const heading = await $('h1');
            
            // ✅ Alternative partial match syntax
            await expect(heading).toHaveText(expect.stringContaining('Welcome'));
        });
    });

    describe('Pattern Matching', () => {
        it('should assert text matches regex pattern', async () => {
            const heading = await $('h1');
            
            // ✅ expect.stringMatching for regex patterns
            await expect(heading).toHaveText(expect.stringMatching(/welcome/i)); // case insensitive
            await expect(heading).toHaveText(expect.stringMatching(/^Welcome/)); // starts with
        });

        it('should validate formatted content with regex', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            // Login to get a flash message
            await $('#username').setValue('tomsmith');
            await $('#password').setValue('SuperSecretPassword!');
            await $('button[type="submit"]').click();
            
            // ✅ Regex for dynamic content
            const flash = await $('#flash');
            await expect(flash).toHaveText(expect.stringMatching(/logged into a secure area/i));
        });
    });

    describe('Multiple Text Assertions', () => {
        it('should verify text in multiple elements', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            // Assert multiple text values
            await expect($('h2')).toHaveText('Login Page');
            await expect($('button[type="submit"]')).toHaveText(expect.stringContaining('Login'));
        });
    });

    describe('Negative Text Assertions', () => {
        it('should assert text does NOT contain', async () => {
            const heading = await $('h1');
            
            // ✅ Negative text assertion
            await expect(heading).not.toHaveTextContaining('Error');
            await expect(heading).not.toHaveTextContaining('404');
        });

        it('should assert text does NOT match pattern', async () => {
            const heading = await $('h1');
            
            // ✅ Negative regex match
            await expect(heading).not.toHaveText(expect.stringMatching(/error/i));
        });
    });

    describe('Dynamic Content Validation', () => {
        it('should handle dynamic values in text', async () => {
            await browser.url('https://the-internet.herokuapp.com/dynamic_loading/1');
            await $('#start button').click();
            
            // Wait for content to load
            const finish = await $('#finish');
            await finish.waitForDisplayed({ timeout: 10000 });
            
            // ✅ Assert on the text that appears
            await expect(finish).toHaveText('Hello World!');
        });

        it('should validate text with unknown dynamic parts', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            await $('#username').setValue('wronguser');
            await $('#password').setValue('wrongpass');
            await $('button[type="submit"]').click();
            
            // ✅ Match the static part, ignore the dynamic part
            const flash = await $('#flash');
            await expect(flash).toHaveText(expect.stringContaining('invalid'));
        });
    });

    describe('Input Value Text', () => {
        it('should assert on input value', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            const username = await $('#username');
            await username.setValue('myuser');
            
            // ✅ For input values, use toHaveValue
            await expect(username).toHaveValue('myuser');
            await expect(username).toHaveValue(expect.stringContaining('user'));
        });

        it('should assert on input placeholder', async () => {
            await browser.url('https://the-internet.herokuapp.com/forgot_password');
            
            // Check placeholder text
            const input = await $('#email');
            const placeholder = await input.getAttribute('placeholder');
            expect(placeholder).toContain('email');
        });
    });

    describe('List and Table Text', () => {
        it('should verify text in list items', async () => {
            const links = await $$('#content ul li');
            
            // Verify at least one link exists
            expect(links.length).toBeGreaterThan(0);
            
            // Check first link text
            if (links.length > 0) {
                const firstLink = await links[0].$('a');
                await expect(firstLink).toExist();
            }
        });

        it('should iterate and verify multiple texts', async () => {
            await browser.url('https://the-internet.herokuapp.com/checkboxes');
            
            // Get heading text
            const heading = await $('h3');
            await expect(heading).toHaveText('Checkboxes');
        });
    });
});

describe('Text Validation Helpers', () => {
    /**
     * Helper to assert text matches any of multiple patterns
     */
    async function expectTextMatchesAny(element, patterns) {
        const text = await element.getText();
        const matches = patterns.some(pattern => {
            if (pattern instanceof RegExp) {
                return pattern.test(text);
            }
            return text.includes(pattern);
        });
        expect(matches).toBe(true);
    }

    it('should use custom text matcher helper', async () => {
        await browser.url('https://the-internet.herokuapp.com/');
        const heading = await $('h1');
        
        // Check if text contains any of these
        await expectTextMatchesAny(heading, [
            'Welcome',
            'Hello',
            /internet/i
        ]);
    });

    /**
     * Helper to normalize text for comparison
     */
    function normalizeText(text) {
        return text
            .toLowerCase()
            .replace(/\s+/g, ' ')
            .trim();
    }

    it('should compare normalized text', async () => {
        await browser.url('https://the-internet.herokuapp.com/');
        const heading = await $('h1');
        const text = await heading.getText();
        
        expect(normalizeText(text)).toBe('welcome to the-internet');
    });
});

describe('Text Assertion Anti-Patterns', () => {
    it('demonstrates what NOT to do', async () => {
        await browser.url('https://the-internet.herokuapp.com/');
        
        // ❌ BAD: Getting text and using manual comparison
        // const text = await $('h1').getText();
        // if (text !== 'Welcome to the-internet') {
        //     throw new Error('Text mismatch');
        // }
        
        // ❌ BAD: Not handling dynamic content
        // await expect($('.timestamp')).toHaveText('10:30:45'); // Will fail
        
        // ❌ BAD: Asserting on HTML instead of text
        // await expect($('h1')).toHaveText('<span>Welcome</span>');
        
        // ✅ GOOD: Use toHaveText or toHaveTextContaining
        await expect($('h1')).toHaveText('Welcome to the-internet');
        await expect($('h1')).toHaveTextContaining('Welcome');
    });
});
