/**
 * data-testid Selectors - The Gold Standard for Test Stability
 * 
 * Using dedicated test attributes (data-testid) is the most reliable way
 * to select elements. They:
 * - Survive CSS refactoring
 * - Work across UI redesigns
 * - Are explicit about test dependencies
 * - Don't break with text changes or i18n
 * 
 * @see https://webdriver.io/docs/selectors
 */

/**
 * Page Object demonstrating data-testid best practices
 */
class LoginPage {
    // ✅ Use data-testid for all key elements
    get form() { return $('[data-testid="login-form"]'); }
    get usernameInput() { return $('[data-testid="username-input"]'); }
    get passwordInput() { return $('[data-testid="password-input"]'); }
    get submitButton() { return $('[data-testid="login-submit"]'); }
    get errorMessage() { return $('[data-testid="login-error"]'); }
    get forgotPasswordLink() { return $('[data-testid="forgot-password-link"]'); }

    // For elements with dynamic data-testid values
    validationError(fieldName) {
        return $(`[data-testid="validation-error-${fieldName}"]`);
    }

    async open() {
        await browser.url('/login');
    }

    async login(username, password) {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.submitButton.click();
    }
}

/**
 * Page Object for product listing with dynamic data-testid
 */
class ProductListPage {
    get productGrid() { return $('[data-testid="product-grid"]'); }
    get productCards() { return $$('[data-testid="product-card"]'); }
    get loadMoreButton() { return $('[data-testid="load-more"]'); }
    get filterPanel() { return $('[data-testid="filter-panel"]'); }

    // ✅ Dynamic data-testid for specific products
    productCard(productId) {
        return $(`[data-testid="product-card-${productId}"]`);
    }

    productAddToCart(productId) {
        return $(`[data-testid="add-to-cart-${productId}"]`);
    }

    filterOption(category) {
        return $(`[data-testid="filter-${category}"]`);
    }

    sortOption(sortBy) {
        return $(`[data-testid="sort-${sortBy}"]`);
    }
}

/**
 * Demonstrates various data-testid patterns and conventions
 */
describe('data-testid Best Practices', () => {
    describe('Naming Conventions', () => {
        it('should follow consistent naming patterns', async () => {
            // ✅ Use kebab-case for data-testid values
            // Format: [component]-[element]-[qualifier]
            
            // Examples of good naming:
            // - login-form
            // - login-submit-button
            // - user-profile-avatar
            // - cart-item-123
            // - modal-close-button
            // - nav-menu-item-products
            
            // The test URL doesn't have data-testid, so this is illustrative
            await browser.url('https://the-internet.herokuapp.com/login');
            
            // Demonstrating the selector pattern
            const form = await $('#login'); // Would be $('[data-testid="login-form"]')
            await expect(form).toBeDisplayed();
        });

        it('should use hierarchical naming for complex components', async () => {
            // ✅ Hierarchical naming helps organize selectors
            // Data structures like:
            // [data-testid="checkout-form"]
            //   [data-testid="checkout-shipping-section"]
            //     [data-testid="checkout-shipping-address"]
            //     [data-testid="checkout-shipping-city"]
            //   [data-testid="checkout-payment-section"]
            //     [data-testid="checkout-payment-card-number"]
            
            await browser.url('https://the-internet.herokuapp.com/');
            const content = await $('#content');
            await expect(content).toBeDisplayed();
        });
    });

    describe('Static vs Dynamic data-testid', () => {
        it('should handle static data-testid for fixed elements', async () => {
            // ✅ Static: Element is always present with same identifier
            // $('[data-testid="main-navigation"]')
            // $('[data-testid="footer"]')
            // $('[data-testid="user-menu"]')
            
            await browser.url('https://the-internet.herokuapp.com/');
            const heading = await $('h1');
            await expect(heading).toBeDisplayed();
        });

        it('should handle dynamic data-testid for list items', async () => {
            // ✅ Dynamic: Incorporate unique identifiers
            // $('[data-testid="product-card-SKU123"]')
            // $('[data-testid="user-row-456"]')
            // $('[data-testid="order-item-789"]')
            
            await browser.url('https://the-internet.herokuapp.com/checkboxes');
            const checkboxes = await $$('input[type="checkbox"]');
            expect(checkboxes.length).toBeGreaterThan(0);
        });
    });

    describe('Selector Patterns', () => {
        it('should select by exact data-testid', async () => {
            // ✅ Exact match is preferred
            // await $('[data-testid="submit-button"]').click();
            
            await browser.url('https://the-internet.herokuapp.com/login');
            const button = await $('button[type="submit"]');
            await expect(button).toBeDisplayed();
        });

        it('should use partial matching when appropriate', async () => {
            // Contains - useful for dynamic IDs
            // $('[data-testid*="product-card"]') // Contains
            // $('[data-testid^="cart-"]') // Starts with
            // $('[data-testid$="-button"]') // Ends with
            
            await browser.url('https://the-internet.herokuapp.com/');
            const links = await $$('a[href*="login"]');
            expect(links.length).toBeGreaterThan(0);
        });

        it('should chain selectors for context', async () => {
            // ✅ Chain from parent for scoped selection
            // const modal = await $('[data-testid="confirmation-modal"]');
            // await modal.$('[data-testid="confirm-button"]').click();
            // await modal.$('[data-testid="cancel-button"]').click();
            
            await browser.url('https://the-internet.herokuapp.com/login');
            const form = await $('#login');
            const submitBtn = await form.$('button');
            await expect(submitBtn).toBeDisplayed();
        });
    });

    describe('Working with Collections', () => {
        it('should get all elements with similar data-testid', async () => {
            // $$('[data-testid^="list-item-"]') // All list items
            // $$('[data-testid*="cart-item"]')  // All cart items
            
            await browser.url('https://the-internet.herokuapp.com/checkboxes');
            const allCheckboxes = await $$('input[type="checkbox"]');
            expect(allCheckboxes.length).toBe(2);
        });

        it('should find specific item in collection', async () => {
            // Find specific product by ID
            // const product = await $('[data-testid="product-card-12345"]');
            
            await browser.url('https://the-internet.herokuapp.com/');
            const specificLink = await $('a[href="/login"]');
            await expect(specificLink).toBeDisplayed();
        });
    });

    describe('Custom Selector Strategy', () => {
        it('should register custom testid strategy for cleaner selectors', async () => {
            // ✅ Create a custom strategy for cleaner test code
            browser.addLocatorStrategy('testid', (selector) => {
                return document.querySelector(`[data-testid="${selector}"]`);
            });

            browser.addLocatorStrategy('testidAll', (selector) => {
                return document.querySelectorAll(`[data-testid="${selector}"]`);
            });

            // Now you can use:
            // await $('custom:testid=submit-button').click();
            // const items = await $$('custom:testidAll=list-item');
            
            await browser.url('https://the-internet.herokuapp.com/');
            const content = await $('#content');
            await expect(content).toBeDisplayed();
        });
    });
});

describe('Anti-Patterns with data-testid', () => {
    it('demonstrates what NOT to do', async () => {
        // ❌ BAD: Generic, non-descriptive names
        // $('[data-testid="button1"]')
        // $('[data-testid="input"]')
        // $('[data-testid="div"]')
        
        // ❌ BAD: Using CSS class names as testid
        // $('[data-testid="btn-primary-lg"]')
        
        // ❌ BAD: Using camelCase or inconsistent casing
        // $('[data-testid="submitButton"]')
        // $('[data-testid="Submit_Button"]')
        
        // ❌ BAD: Including implementation details
        // $('[data-testid="react-component-123"]')
        // $('[data-testid="angular-form-control"]')
        
        // ✅ GOOD: Descriptive, consistent, implementation-agnostic
        // $('[data-testid="checkout-submit-order"]')
        // $('[data-testid="user-profile-email"]')
        // $('[data-testid="cart-remove-item-123"]')
        
        await browser.url('https://the-internet.herokuapp.com/');
        expect(true).toBe(true);
    });
});

describe('Practical Page Object with data-testid', () => {
    const loginPage = new LoginPage();
    
    it('should demonstrate clean page object usage', async () => {
        // This is how clean your tests become with proper data-testid usage:
        // 
        // await loginPage.open();
        // await loginPage.login('testuser', 'password123');
        // await expect(loginPage.errorMessage).not.toBeDisplayed();
        //
        // or:
        // 
        // await loginPage.usernameInput.setValue('testuser');
        // await loginPage.passwordInput.setValue('password123');  
        // await loginPage.submitButton.click();
        
        await browser.url('https://the-internet.herokuapp.com/login');
        await $('#username').setValue('testuser');
        await $('#password').setValue('testpass');
        await $('button[type="submit"]').click();
        
        // Verify error message appears (expected with wrong credentials)
        const flash = await $('#flash');
        await expect(flash).toBeDisplayed();
    });
});
