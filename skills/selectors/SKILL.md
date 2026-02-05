# Selector Best Practices

Writing robust and maintainable element selectors is the foundation of stable WebdriverIO tests. Poor selectors are the #1 cause of flaky tests.

## Overview

Element selectors determine how your tests locate elements on a page. The right selector strategy means:

- **Stable tests** that don't break with UI changes
- **Readable code** that documents what the test is doing
- **Fast execution** with efficient element location
- **Easy maintenance** when the UI evolves

## When to Use This Skill

- Starting a new WebdriverIO project
- Experiencing flaky tests due to selector issues
- Refactoring existing test suites for stability
- Establishing team conventions for selectors

## Best Practices

### Practice 1: Use data-testid Attributes

Add dedicated test attributes to your application for the most stable selectors.

**✅ Good Example:**
```javascript
// Stable, explicit, won't break with UI changes
await $('[data-testid="submit-button"]').click();
await $('[data-testid="user-email-input"]').setValue('user@example.com');
await $('[data-testid="login-form"]').waitForDisplayed();
```

**❌ Bad Example:**
```javascript
// Brittle: breaks if class names change, elements are reordered, or text is localized
await $('.btn-primary').click();
await $('div.form-group:nth-child(2) input').setValue('user@example.com');
await $('form').waitForDisplayed();
```

**Why this matters:**
- `data-testid` attributes are explicitly for testing and won't be changed by developers making UI changes
- They survive CSS refactoring, layout changes, and internationalization
- They make it clear which elements are used by tests

### Practice 2: Prefer CSS Selectors Over XPath

CSS selectors are faster and more readable than XPath in most cases.

**✅ Good Example:**
```javascript
// CSS: fast, readable
await $('#user-profile').click();
await $('[data-testid="nav-menu"] li:first-child').click();
await $('button[type="submit"]').click();
```

**❌ Bad Example:**
```javascript
// XPath: slower, harder to read for simple cases
await $('//div[@id="user-profile"]').click();
await $('//nav//ul/li[1]').click();
await $('//button[@type="submit"]').click();
```

**Why this matters:**
- CSS selectors are 2-10x faster than XPath in most browsers
- CSS syntax is more familiar to web developers
- XPath should be reserved for cases CSS can't handle (like text content or parent traversal)

### Practice 3: Use Semantic Selectors When Available

Leverage ARIA roles, labels, and semantic HTML for accessible, meaningful selectors.

**✅ Good Example:**
```javascript
// Semantic selectors based on accessibility attributes
await $('aria/Submit Form').click();                    // By accessible name
await $('[role="navigation"]').waitForDisplayed();      // By ARIA role
await $('button=Sign In').click();                      // By exact button text
await $('*=Welcome').waitForDisplayed();                // By partial text
```

**❌ Bad Example:**
```javascript
// Generic selectors without semantic meaning
await $('div:nth-child(5) > span > button').click();
await $('.nav-wrapper').waitForDisplayed();
```

**Why this matters:**
- Semantic selectors describe the element's purpose, not its implementation
- They often remain stable across refactoring
- They validate that your app is accessible

### Practice 4: Avoid Index-Based and Positional Selectors

Never rely on element position in the DOM.

**✅ Good Example:**
```javascript
// Explicit identification
await $('[data-testid="product-card-macbook"]').click();
await $('#featured-product').click();
await $('article[data-product-id="12345"]').click();
```

**❌ Bad Example:**
```javascript
// Breaks if item order changes, items are added/removed, or layout changes
await $$('.product-card')[0].click();
await $('ul > li:nth-child(3)').click();
await $('div:first-of-type').click();
```

**Why this matters:**
- Product listings, search results, and dynamic content frequently change order
- Pagination, sorting, and filtering change element positions
- Different environments may have different data ordering

### Practice 5: Keep Selectors Short and Specific

Avoid overly specific CSS paths that couple tests to DOM structure.

**✅ Good Example:**
```javascript
// Direct, specific selectors
await $('#checkout-button').click();
await $('[data-testid="cart-total"]').getText();
await $('.product-title').getText();
```

**❌ Bad Example:**
```javascript
// Coupled to DOM structure - breaks if any parent element changes
await $('main > div.container > section.products > div.product-grid > article:first-child > div.card-body > button.buy-btn').click();
await $('html body div#app div.wrapper main div.content span.price').getText();
```

**Why this matters:**
- Long selector chains break when any ancestor changes
- They're hard to read and debug
- Minor layout changes shouldn't require test updates

### Practice 6: Use Chained Selectors for Context

When you need context, chain selectors from parent components.

**✅ Good Example:**
```javascript
// Chain from a stable parent for context
const loginForm = await $('[data-testid="login-form"]');
await loginForm.$('[data-testid="username"]').setValue('user');
await loginForm.$('[data-testid="password"]').setValue('pass');
await loginForm.$('button[type="submit"]').click();

// Or use Page Objects
class LoginPage {
    get form() { return $('[data-testid="login-form"]'); }
    get username() { return this.form.$('[data-testid="username"]'); }
    get password() { return this.form.$('[data-testid="password"]'); }
}
```

**❌ Bad Example:**
```javascript
// Repeating context in every selector
await $('[data-testid="login-form"] [data-testid="username"]').setValue('user');
await $('[data-testid="login-form"] [data-testid="password"]').setValue('pass');
await $('[data-testid="login-form"] button[type="submit"]').click();
```

**Why this matters:**
- Reduces duplication and improves maintainability
- Makes the test scope explicit
- Avoids matching elements from other parts of the page

## Common Patterns

### Pattern 1: Page Object with Getters

Use JavaScript getters for lazy element resolution.

```javascript
class ProductPage {
    // Element getters - evaluated when accessed, not when page loads
    get addToCartButton() { return $('[data-testid="add-to-cart"]'); }
    get productTitle() { return $('[data-testid="product-title"]'); }
    get quantityInput() { return $('#quantity'); }
    get priceDisplay() { return $('[data-testid="price"]'); }
    
    // Collection getter for multiple elements
    get productImages() { return $$('[data-testid="product-image"]'); }
    
    // Actions combine selectors with behavior
    async addToCart(quantity = 1) {
        await this.quantityInput.setValue(quantity.toString());
        await this.addToCartButton.click();
    }
    
    async getPrice() {
        const text = await this.priceDisplay.getText();
        return parseFloat(text.replace('$', ''));
    }
}

export default new ProductPage();
```

### Pattern 2: Dynamic Selector Factory

Create functions for selectors that need runtime data.

```javascript
class DataTable {
    // Static element
    get table() { return $('[data-testid="data-table"]'); }
    
    // Dynamic selector - call with specific value
    rowByEmail(email) {
        return $(`[data-testid="table-row"][data-email="${email}"]`);
    }
    
    cellByColumn(rowIndex, columnName) {
        return $(`[data-testid="row-${rowIndex}"] [data-column="${columnName}"]`);
    }
    
    actionButton(rowId, action) {
        return $(`[data-row-id="${rowId}"] [data-action="${action}"]`);
    }
    
    async deleteRow(email) {
        const row = this.rowByEmail(email);
        await row.$('[data-action="delete"]').click();
    }
}
```

### Pattern 3: Custom Selector Strategies

Register custom selector strategies for common patterns.

```javascript
// In your wdio.conf.js or setup file
browser.addLocatorStrategy('testId', (selector) => {
    return document.querySelector(`[data-testid="${selector}"]`);
});

browser.addLocatorStrategy('testIdAll', (selector) => {
    return document.querySelectorAll(`[data-testid="${selector}"]`);
});

// Usage in tests
await $('custom:testId=submit-button').click();
const items = await $$('custom:testIdAll=list-item');
```

## Anti-Patterns to Avoid

### Anti-Pattern 1: Hard-Coded Waits for Element Visibility

Never use `browser.pause()` to wait for elements.

```javascript
// ❌ Bad: Arbitrary wait, slow, unreliable
await browser.pause(3000);
await $('#dynamic-element').click();
```

**Instead, use:**
```javascript
// ✅ Good: Intelligent wait for specific condition
await $('#dynamic-element').waitForDisplayed({ timeout: 5000 });
await $('#dynamic-element').click();

// Or use waitForExist if element might not be in DOM yet
await $('#dynamic-element').waitForExist({ timeout: 5000 });
```

### Anti-Pattern 2: Relying on Text Content That Can Change

Avoid selectors based on user-visible text that may be localized or updated.

```javascript
// ❌ Bad: Breaks with any text change or localization
await $('button=Submit Order').click();
await $('h1=Welcome to Our Store').waitForDisplayed();
```

**Instead, use:**
```javascript
// ✅ Good: Use stable identifiers
await $('[data-testid="submit-order"]').click();
await $('[data-testid="welcome-heading"]').waitForDisplayed();
```

### Anti-Pattern 3: Over-Qualified Selectors

Don't add unnecessary specificity.

```javascript
// ❌ Bad: Unnecessary coupling to structure
await $('body > main > div.container > form#login > button.btn.btn-primary').click();
```

**Instead, use:**
```javascript
// ✅ Good: Minimum specificity needed
await $('#login button[type="submit"]').click();
// Or better:
await $('[data-testid="login-submit"]').click();
```

### Anti-Pattern 4: Using Auto-Generated Class Names

Avoid CSS class names that are generated by build tools.

```javascript
// ❌ Bad: CSS modules, styled-components generate random class names
await $('.Button_primary__a1b2c').click();
await $('.sc-bdfBQB').click();
```

**Instead, use:**
```javascript
// ✅ Good: Add explicit test attributes
await $('[data-testid="primary-button"]').click();
```

## When to Use XPath

XPath is appropriate when CSS can't handle the selection:

```javascript
// Selecting by text content
await $('//button[text()="Exact Text"]').click();
await $('//span[contains(text(), "Partial")]').click();

// Traversing up the DOM (parent selection)
await $('//input[@id="email"]/ancestor::form').submit();

// Complex sibling relationships  
await $('//label[text()="Email"]/following-sibling::input').setValue('test@example.com');

// Combining conditions with or
await $('//button[@disabled or @aria-disabled="true"]').waitForExist({ reverse: true });
```

## Shadow DOM Handling

WebdriverIO can pierce shadow DOM with the `>>>` combinator:

```javascript
// Pierce single shadow root
await $('custom-element >>> .inner-button').click();

// Pierce multiple shadow roots
await $('outer-element >>> inner-element >>> button').click();

// Deep selector (deprecated but still works)
await $('>>>.inner-class').click();
```

## Installation

Install this skill in your WebdriverIO project:

```bash
npx skills add webdriverio/skills/selectors
```

This will copy the example files to your project at `test/skills/selectors/`.

## Working Examples

See the [examples/](./examples/) directory for complete, runnable test files:

- `css-selectors.test.js` - Common CSS selector patterns
- `xpath-patterns.test.js` - When and how to use XPath
- `data-testid.test.js` - Using data-testid attributes
- `shadow-dom.test.js` - Shadow DOM piercing techniques
- `mobile-selectors.test.js` - Mobile-specific selector patterns

## Further Reading

- [WebdriverIO Selectors Documentation](https://webdriver.io/docs/selectors)
- [MDN CSS Selectors Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors)
- [Related Skill: Assertions](../assertions/)
- [Related Skill: Page Objects](../page-objects/)

## Contributing

Found a better practice? See [CONTRIBUTING.md](../../CONTRIBUTING.md) for how to improve this skill.
