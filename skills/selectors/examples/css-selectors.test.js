/**
 * CSS Selectors - Best Practices and Patterns
 * 
 * This file demonstrates effective CSS selector strategies for WebdriverIO tests.
 * CSS selectors are the default and preferred selector type due to their speed
 * and readability.
 * 
 * @see https://webdriver.io/docs/selectors
 */

describe('CSS Selector Patterns', () => {
    beforeEach(async () => {
        // Navigate to a demo page for testing
        await browser.url('https://the-internet.herokuapp.com/');
    });

    describe('ID Selectors', () => {
        it('should select elements by ID - fastest and most reliable', async () => {
            // ✅ ID selectors are the most efficient
            const pageHeading = await $('#content h1');
            await expect(pageHeading).toHaveText(expect.stringContaining('Welcome'));
        });

        it('should use ID for unique elements', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            // ✅ Good: IDs are unique per page
            const usernameField = await $('#username');
            const passwordField = await $('#password');
            
            await expect(usernameField).toBeDisplayed();
            await expect(passwordField).toBeDisplayed();
        });
    });

    describe('Class Selectors', () => {
        it('should select by class for styled elements', async () => {
            await browser.url('https://the-internet.herokuapp.com/add_remove_elements/');
            
            // Click button to add element
            await $('button[onclick="addElement()"]').click();
            
            // ✅ Select by class when it's semantically meaningful
            const addedElement = await $('.added-manually');
            await expect(addedElement).toBeDisplayed();
        });

        it('should combine class with element type for specificity', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            // ✅ Good: element.class is more specific than just .class
            const submitButton = await $('button.radius');
            await expect(submitButton).toBeDisplayed();
        });
    });

    describe('Attribute Selectors', () => {
        it('should select by exact attribute value', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            // ✅ Attribute selectors are great for form elements
            const submitButton = await $('button[type="submit"]');
            await expect(submitButton).toBeDisplayed();
        });

        it('should use partial attribute matching when appropriate', async () => {
            await browser.url('https://the-internet.herokuapp.com/');
            
            // *= contains
            const checkboxLink = await $('a[href*="checkboxes"]');
            await expect(checkboxLink).toBeDisplayed();
            
            // ^= starts with
            const addRemoveLink = await $('a[href^="/add"]');
            await expect(addRemoveLink).toBeDisplayed();
            
            // $= ends with
            const loginLink = await $('a[href$="login"]');
            await expect(loginLink).toBeDisplayed();
        });

        it('should combine multiple attributes for precision', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            // ✅ Multiple attributes narrow down selection
            const usernameInput = await $('input[type="text"][name="username"]');
            await expect(usernameInput).toBeDisplayed();
        });
    });

    describe('Hierarchical Selectors', () => {
        it('should use direct child selector (>)', async () => {
            await browser.url('https://the-internet.herokuapp.com/');
            
            // ✅ Direct child: more specific, faster than descendant
            const listItems = await $$('#content > ul > li');
            expect(listItems.length).toBeGreaterThan(0);
        });

        it('should use descendant selector for flexible matching', async () => {
            await browser.url('https://the-internet.herokuapp.com/');
            
            // Descendant selector: more flexible but can match too broadly
            const allLinks = await $$('#content a');
            expect(allLinks.length).toBeGreaterThan(0);
        });

        it('should use sibling selectors', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            // Adjacent sibling (+)
            const heading = await $('h2');
            await expect(heading).toBeDisplayed();
            
            // Note: General sibling (~) matches all following siblings
        });
    });

    describe('Pseudo Selectors', () => {
        it('should select first/last elements', async () => {
            await browser.url('https://the-internet.herokuapp.com/checkboxes');
            
            // ⚠️ Use with caution - position can change
            const firstCheckbox = await $('input[type="checkbox"]:first-of-type');
            await expect(firstCheckbox).toBeDisplayed();
        });

        it('should use :not() for exclusion', async () => {
            await browser.url('https://the-internet.herokuapp.com/checkboxes');
            
            // ✅ :not() is useful for excluding specific elements
            const uncheckedBoxes = await $$('input[type="checkbox"]:not(:checked)');
            expect(uncheckedBoxes.length).toBeGreaterThanOrEqual(0);
        });
    });

    describe('Chained Element Selectors', () => {
        it('should chain from parent element for context', async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
            
            // ✅ Best practice: find parent first, then select within
            const loginForm = await $('#login');
            const usernameField = await loginForm.$('#username');
            const passwordField = await loginForm.$('#password');
            const submitButton = await loginForm.$('button[type="submit"]');
            
            await expect(usernameField).toBeDisplayed();
            await expect(passwordField).toBeDisplayed();
            await expect(submitButton).toBeDisplayed();
        });

        it('should use $$ for collections within context', async () => {
            await browser.url('https://the-internet.herokuapp.com/checkboxes');
            
            const form = await $('#checkboxes');
            const checkboxes = await form.$$('input[type="checkbox"]');
            
            expect(checkboxes.length).toBe(2);
        });
    });
});

describe('Anti-Patterns to Avoid', () => {
    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com/');
    });

    it('demonstrates what NOT to do', async () => {
        // ❌ BAD: Over-qualified selectors (too specific to DOM structure)
        // const bad1 = await $('html > body > div.row > div.large-12 > div#content > ul > li:first-child > a');
        
        // ❌ BAD: Index-based selection (fragile to changes)
        // const bad2 = await $$('li')[0];
        
        // ❌ BAD: Long descendant chains
        // const bad3 = await $('body div div div div a');
        
        // ✅ GOOD: Direct, simple selectors
        const links = await $$('#content a');
        expect(links.length).toBeGreaterThan(0);
    });
});
