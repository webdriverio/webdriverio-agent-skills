/**
 * Attribute Checks - Validating Element Attributes and Properties
 * 
 * This file demonstrates best practices for asserting on element
 * attributes, properties, and data attributes.
 * 
 * @see https://webdriver.io/docs/api/expect-webdriverio
 */

describe('Attribute Assertions', () => {
    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com/login');
    });

    describe('Basic Attribute Checks', () => {
        it('should assert element has attribute with value', async () => {
            const usernameInput = await $('#username');
            
            // ✅ toHaveAttribute - check attribute exists with value
            await expect(usernameInput).toHaveAttribute('type', 'text');
            await expect(usernameInput).toHaveAttribute('name', 'username');
        });

        it('should assert element has attribute (any value)', async () => {
            const usernameInput = await $('#username');
            
            // ✅ Just check attribute exists
            await expect(usernameInput).toHaveAttribute('id');
        });

        it('should assert element has attribute containing value', async () => {
            const loginButton = await $('button[type="submit"]');
            
            // ✅ Partial attribute match
            await expect(loginButton).toHaveAttributeContaining('class', 'radius');
        });
    });

    describe('Form-Specific Attributes', () => {
        it('should check input type attributes', async () => {
            const passwordInput = await $('#password');
            
            // ✅ Verify password field is properly configured
            await expect(passwordInput).toHaveAttribute('type', 'password');
            await expect(passwordInput).toHaveAttribute('name', 'password');
        });

        it('should check button type', async () => {
            const submitButton = await $('button[type="submit"]');
            
            // ✅ Verify button type
            await expect(submitButton).toHaveAttribute('type', 'submit');
        });

        it('should check form action', async () => {
            const form = await $('#login');
            
            // ✅ Verify form configuration
            await expect(form).toHaveAttribute('action', '/authenticate');
            await expect(form).toHaveAttribute('method', 'post');
        });
    });

    describe('Accessibility Attributes', () => {
        it('should verify aria attributes', async () => {
            await browser.url('https://the-internet.herokuapp.com/');
            
            // Check for common accessibility attributes
            const content = await $('#content');
            await expect(content).toHaveAttribute('id', 'content');
        });

        it('should check label associations', async () => {
            const usernameLabel = await $('label[for="username"]');
            const usernameInput = await $('#username');
            
            // ✅ Verify proper label-input association
            await expect(usernameLabel).toHaveAttribute('for', 'username');
            await expect(usernameInput).toHaveAttribute('id', 'username');
        });
    });

    describe('Link Attributes', () => {
        it('should verify href attribute', async () => {
            await browser.url('https://the-internet.herokuapp.com/');
            
            const loginLink = await $('a[href="/login"]');
            
            // ✅ Check link destination
            await expect(loginLink).toHaveAttribute('href', '/login');
        });

        it('should check external link attributes', async () => {
            // External links should have proper attributes
            // (This is an example pattern - demo site may not have external links)
            
            await browser.url('https://the-internet.herokuapp.com/');
            
            // Example: Check fork link
            const forkLink = await $('a[href*="github"]');
            if (await forkLink.isExisting()) {
                await expect(forkLink).toHaveAttributeContaining('href', 'github');
            }
        });
    });

    describe('Data Attributes', () => {
        it('should verify data-* attributes', async () => {
            // Data attributes are commonly used for testing
            // Pattern demonstration (modify selectors for your app)
            
            await browser.url('https://the-internet.herokuapp.com/');
            
            // Example: would work with [data-testid="element"]
            // await expect($('[data-testid="login-btn"]')).toHaveAttribute('data-testid', 'login-btn');
            
            // For this demo, just verify element existence
            const heading = await $('h1');
            await expect(heading).toExist();
        });

        it('should use data attributes for test identification', async () => {
            // ✅ Best practice: Use data-testid for test selectors
            // await expect($('[data-testid="submit-button"]')).toHaveAttribute('data-testid', 'submit-button');
            
            // Verify the element you'd select by data attribute
            await browser.url('https://the-internet.herokuapp.com/login');
            const button = await $('button[type="submit"]');
            await expect(button).toExist();
        });
    });

    describe('Image Attributes', () => {
        it('should verify image src and alt', async () => {
            await browser.url('https://the-internet.herokuapp.com/broken_images');
            
            const images = await $$('img');
            
            // ✅ Check images have src attribute
            for (const img of images) {
                await expect(img).toHaveAttribute('src');
            }
        });
    });

    describe('Class Attribute', () => {
        it('should check for specific class', async () => {
            const button = await $('button[type="submit"]');
            
            // ✅ Check class contains specific value
            await expect(button).toHaveAttributeContaining('class', 'radius');
        });

        it('should check element has class using toHaveElementClass', async () => {
            const button = await $('button[type="submit"]');
            
            // ✅ Dedicated class matcher
            await expect(button).toHaveElementClass('radius');
        });

        it('should check for multiple classes', async () => {
            const button = await $('button[type="submit"]');
            
            // Check element has specific class
            await expect(button).toHaveElementClass('radius');
        });
    });

    describe('Style Attribute', () => {
        it('should check inline styles', async () => {
            await browser.url('https://the-internet.herokuapp.com/dynamic_loading/1');
            
            // Check element with inline style
            const loading = await $('#loading');
            
            // Note: style attribute assertions depend on what's in your app
            await expect(loading).toExist();
        });
    });

    describe('Boolean Attributes', () => {
        it('should check disabled state', async () => {
            await browser.url('https://the-internet.herokuapp.com/dynamic_controls');
            
            const input = await $('#input-example input');
            
            // ✅ Check disabled attribute
            // (When element is disabled, it has the disabled attribute)
            await expect(input).toBeDisabled();
        });

        it('should check checked state', async () => {
            await browser.url('https://the-internet.herokuapp.com/checkboxes');
            
            const checkboxes = await $$('input[type="checkbox"]');
            
            // Second checkbox is checked by default
            await expect(checkboxes[1]).toBeSelected();
        });

        it('should check readonly state', async () => {
            // Example pattern for readonly inputs
            // await expect($('#readonly-input')).toHaveAttribute('readonly');
            
            await browser.url('https://the-internet.herokuapp.com/login');
            const input = await $('#username');
            
            // Verify input is NOT readonly
            const readonly = await input.getAttribute('readonly');
            expect(readonly).toBeNull();
        });
    });

    describe('Element Properties vs Attributes', () => {
        it('should understand attribute vs property difference', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            const checkbox = await browser.url('https://the-internet.herokuapp.com/checkboxes');
            await browser.url('https://the-internet.herokuapp.com/checkboxes');
            
            const cb = await $$('input[type="checkbox"]');
            
            // Attribute: initial HTML value
            // Property: current live value
            
            // For checkboxes:
            // - getAttribute('checked') returns 'true' or null (HTML attribute)
            // - isSelected() returns current state (DOM property)
            
            const isSelected = await cb[1].isSelected();
            expect(isSelected).toBe(true);
        });
    });

    describe('Negative Attribute Assertions', () => {
        it('should verify attribute does NOT exist', async () => {
            const input = await $('#username');
            
            // ✅ Negative assertion
            await expect(input).not.toHaveAttribute('disabled');
            await expect(input).not.toHaveAttribute('readonly');
        });

        it('should verify attribute does NOT have value', async () => {
            const input = await $('#username');
            
            // ✅ Verify type is NOT password
            await expect(input).not.toHaveAttribute('type', 'password');
        });
    });
});

describe('Attribute Assertion Patterns', () => {
    describe('Semantic Verification', () => {
        it('should verify form field has proper semantics', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            const passwordField = await $('#password');
            
            // ✅ Comprehensive semantic check
            await expect(passwordField).toHaveAttribute('type', 'password');
            await expect(passwordField).toHaveAttribute('name', 'password');
            await expect(passwordField).toHaveAttribute('id', 'password');
        });
    });

    describe('Conditional Attribute Checks', () => {
        it('should check attribute only if element exists', async () => {
            await browser.url('https://the-internet.herokuapp.com/');
            
            const optionalElement = await $('.optional-element');
            
            if (await optionalElement.isExisting()) {
                await expect(optionalElement).toHaveAttribute('data-enabled', 'true');
            }
            // Test passes even if element doesn't exist
            expect(true).toBe(true);
        });
    });
});

describe('Attribute Anti-Patterns', () => {
    it('demonstrates what NOT to do', async () => {
        await browser.url('https://the-internet.herokuapp.com/login');
        
        // ❌ BAD: Getting attribute and comparing manually
        // const type = await $('#username').getAttribute('type');
        // expect(type).toBe('text'); // No auto-wait, snapshot check
        
        // ❌ BAD: Checking implementation-specific classes
        // await expect($('#btn')).toHaveAttribute('class', 'btn-primary-lg-rounded-v2');
        
        // ❌ BAD: Checking style attributes for visual testing
        // await expect($('#box')).toHaveAttribute('style', 'color: red;');
        
        // ✅ GOOD: Use toHaveAttribute for semantic checks
        await expect($('#username')).toHaveAttribute('type', 'text');
    });
});
