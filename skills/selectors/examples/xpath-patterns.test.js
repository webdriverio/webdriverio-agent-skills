/**
 * XPath Patterns - When and How to Use XPath
 * 
 * XPath should be used sparingly - only when CSS selectors can't accomplish
 * the task. XPath is slower but offers powerful capabilities like:
 * - Text content matching
 * - Parent/ancestor traversal
 * - Complex sibling relationships
 * - Combining multiple conditions with OR
 * 
 * @see https://webdriver.io/docs/selectors#xpath-selector
 */

describe('XPath Selector Patterns', () => {
    describe('Text Content Matching', () => {
        beforeEach(async () => {
            await browser.url('https://the-internet.herokuapp.com/');
        });

        it('should match exact text content', async () => {
            // ✅ XPath is ideal for text matching - CSS cannot do this
            const formAuthLink = await $('//a[text()="Form Authentication"]');
            await expect(formAuthLink).toBeDisplayed();
        });

        it('should match partial text with contains()', async () => {
            // ✅ Partial text match - useful for dynamic content
            const checkboxLink = await $('//a[contains(text(), "Checkbox")]');
            await expect(checkboxLink).toBeDisplayed();
        });

        it('should match text case-insensitively using translate()', async () => {
            // Case-insensitive matching (lowercase comparison)
            const link = await $('//a[contains(translate(text(), "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz"), "form")]');
            await expect(link).toBeDisplayed();
        });

        it('should match normalized text (handles whitespace)', async () => {
            // normalize-space() trims and collapses whitespace
            const heading = await $('//h1[normalize-space()="Welcome to the-internet"]');
            await expect(heading).toBeDisplayed();
        });
    });

    describe('Parent and Ancestor Traversal', () => {
        beforeEach(async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
        });

        it('should find parent element', async () => {
            // ✅ CSS cannot traverse upward - XPath can
            const usernameInput = await $('#username');
            
            // Find the form that contains the username input using XPath
            const parentForm = await $('//input[@id="username"]/parent::div');
            await expect(parentForm).toBeDisplayed();
        });

        it('should find ancestor element', async () => {
            // ancestor:: finds any ancestor, not just immediate parent
            const loginSection = await $('//input[@id="username"]/ancestor::form');
            await expect(loginSection).toBeDisplayed();
        });

        it('should find closest matching ancestor', async () => {
            // ancestor::div[1] gets the closest div ancestor
            const closestDiv = await $('//input[@id="username"]/ancestor::div[1]');
            await expect(closestDiv).toBeDisplayed();
        });
    });

    describe('Sibling Navigation', () => {
        beforeEach(async () => {
            await browser.url('https://the-internet.herokuapp.com/checkboxes');
        });

        it('should find following siblings', async () => {
            // following-sibling:: finds elements after in document order
            const checkboxes = await $$('//input[@type="checkbox"]');
            expect(checkboxes.length).toBe(2);
        });

        it('should find preceding siblings', async () => {
            // preceding-sibling:: finds elements before in document order
            const heading = await $('//form[@id="checkboxes"]/preceding-sibling::h3');
            await expect(heading).toHaveText('Checkboxes');
        });
    });

    describe('Complex Conditions', () => {
        beforeEach(async () => {
            await browser.url('https://the-internet.herokuapp.com/');
        });

        it('should combine conditions with AND', async () => {
            // Multiple conditions with and
            const link = await $('//a[contains(@href, "login") and contains(text(), "Form")]');
            await expect(link).toBeDisplayed();
        });

        it('should use OR for alternatives', async () => {
            // ✅ or condition - matches either
            const linkOrHeading = await $('//a[contains(text(), "Form")] | //h1');
            await expect(linkOrHeading).toBeDisplayed();
        });

        it('should use not() for negation', async () => {
            // not() excludes matching elements
            const linksNotToGoogle = await $$('//a[not(contains(@href, "google"))]');
            expect(linksNotToGoogle.length).toBeGreaterThan(0);
        });
    });

    describe('Attribute Matching', () => {
        beforeEach(async () => {
            await browser.url('https://the-internet.herokuapp.com/login');
        });

        it('should match by attribute existence', async () => {
            // Element has the attribute (any value)
            const buttonsWithType = await $$('//button[@type]');
            expect(buttonsWithType.length).toBeGreaterThan(0);
        });

        it('should match attribute with starts-with()', async () => {
            // starts-with() for prefix matching
            const usernameInput = await $('//input[starts-with(@id, "user")]');
            await expect(usernameInput).toBeDisplayed();
        });

        it('should match multiple attributes', async () => {
            // Multiple attribute conditions
            const passwordInput = await $('//input[@type="password" and @name="password"]');
            await expect(passwordInput).toBeDisplayed();
        });
    });

    describe('Position-Based Selection', () => {
        beforeEach(async () => {
            await browser.url('https://the-internet.herokuapp.com/');
        });

        it('should select by position (use sparingly)', async () => {
            // ⚠️ Position-based selection is fragile
            const firstListItem = await $('(//ul/li)[1]');
            await expect(firstListItem).toBeDisplayed();
        });

        it('should select last element', async () => {
            // last() gets the last matching element
            const lastLink = await $('(//ul[@id]//a)[last()]');
            await expect(lastLink).toBeDisplayed();
        });

        it('should select by position range', async () => {
            // Select items 2 through 5
            const middleItems = await $$('//ul/li[position() >= 2 and position() <= 5]');
            expect(middleItems.length).toBeLessThanOrEqual(4);
        });
    });

    describe('WebdriverIO-Specific Patterns', () => {
        beforeEach(async () => {
            await browser.url('https://the-internet.herokuapp.com/');
        });

        it('should chain XPath with element reference', async () => {
            // Start with CSS, then use XPath for complex traversal
            const contentDiv = await $('#content');
            const firstLinkInContent = await contentDiv.$('.//a');
            await expect(firstLinkInContent).toBeDisplayed();
        });

        it('should combine with waitFor methods', async () => {
            // XPath with explicit waits
            const heading = await $('//h1[contains(text(), "Welcome")]');
            await heading.waitForDisplayed({ timeout: 5000 });
            await expect(heading).toBeDisplayed();
        });
    });
});

describe('XPath Anti-Patterns', () => {
    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com/');
    });

    it('demonstrates what NOT to do with XPath', async () => {
        // ❌ BAD: Using XPath when CSS would work fine
        // const bad1 = await $('//div[@id="content"]'); // Use $('#content') instead
        
        // ❌ BAD: Absolute paths from root
        // const bad2 = await $('/html/body/div/div[2]/div/ul/li[1]/a');
        
        // ❌ BAD: Over-reliance on position
        // const bad3 = await $('//ul/li[3]/a');
        
        // ✅ GOOD: Use XPath only for things CSS can't do
        const textBasedLink = await $('//a[contains(text(), "Form")]');
        await expect(textBasedLink).toBeDisplayed();
    });
});
