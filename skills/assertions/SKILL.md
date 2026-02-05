# Assertion Best Practices

Assertions are the core of test validation. Well-written assertions make tests reliable, readable, and provide clear failure messages when things go wrong.

## Overview

WebdriverIO uses the `expect` API (built on expect-webdriverio) for assertions. It provides:

- **Async-aware assertions** that automatically wait for conditions
- **Element-specific matchers** like `toBeDisplayed()`, `toHaveText()`
- **Browser matchers** for URL, title, and other browser state
- **Clear error messages** that help debug failures

## When to Use This Skill

- Writing new WebdriverIO tests
- Debugging flaky assertion failures
- Creating custom matchers for your domain
- Improving test error messages
- Refactoring tests for better maintainability

## Best Practices

### Practice 1: Use WebdriverIO's Built-in Expect

Always use WebdriverIO's expect for element and browser assertions - it handles async/await automatically.

**✅ Good Example:**
```javascript
// WebdriverIO expect - auto-waits and retries
await expect($('#submit')).toBeDisplayed();
await expect($('#message')).toHaveText('Success');
await expect(browser).toHaveUrl('https://example.com/dashboard');
```

**❌ Bad Example:**
```javascript
// Manual checks - no auto-waiting, prone to race conditions
const element = await $('#submit');
const isDisplayed = await element.isDisplayed();
if (!isDisplayed) throw new Error('Not displayed');

// Also bad: using Jest/Chai expect without async handling
expect(await element.isDisplayed()).toBe(true); // Snapshot, no retry
```

**Why this matters:**
- WebdriverIO's expect automatically waits for conditions to be true
- Built-in retry logic handles timing issues
- Better error messages include element selector and state

### Practice 2: Use Specific Matchers Over Generic Ones

Choose the most specific matcher for clearer intent and better error messages.

**✅ Good Example:**
```javascript
// Specific matchers - clear intent, better errors
await expect($('#password')).toHaveAttribute('type', 'password');
await expect($('#email')).toHaveValue('user@example.com');
await expect($('.loading')).not.toExist();
await expect($('#menu')).toBeClickable();
await expect($$('.items')).toBeElementsArrayOfSize(5);
```

**❌ Bad Example:**
```javascript
// Generic assertions - less clear, worse error messages
await expect(await $('#password').getAttribute('type')).toBe('password');
expect(await $('#email').getValue()).toEqual('user@example.com');
expect(await $('.loading').isExisting()).toBe(false);
```

**Why this matters:**
- Specific matchers describe what you're testing
- Better error messages: "Expected element to have text 'Hello'" vs "Expected true to be false"
- Auto-waiting is built into WebdriverIO matchers

### Practice 3: Write Assertions That Read Like Specifications

Assertions should clearly communicate what behavior is being verified.

**✅ Good Example:**
```javascript
// Reads like a specification
await expect($('[data-testid="user-greeting"]'))
    .toHaveText(expect.stringContaining('Welcome, John'));

await expect($('#shopping-cart'))
    .toHaveTextContaining('3 items');

await expect($$('[data-testid="search-result"]'))
    .toBeElementsArrayOfSize({ gte: 1 });
```

**❌ Bad Example:**
```javascript
// Technical, unclear intent
const el = await $('[data-testid="user-greeting"]');
const text = await el.getText();
expect(text.includes('Welcome')).toBe(true);
```

**Why this matters:**
- Tests serve as documentation
- When tests fail, you understand what feature broke
- Easier for team members to understand test coverage

### Practice 4: One Assertion Per Behavior

Each test should verify one logical behavior, even if that requires multiple assertion calls.

**✅ Good Example:**
```javascript
// Test one behavior: form validation messages
it('should show validation errors for invalid input', async () => {
    await $('#submit').click();
    
    // Multiple assertions for ONE behavior: validation state
    await expect($('[data-testid="email-error"]')).toBeDisplayed();
    await expect($('[data-testid="email-error"]')).toHaveText('Email is required');
    await expect($('#email')).toHaveAttribute('aria-invalid', 'true');
});

// Separate test for successful submission
it('should submit successfully with valid input', async () => {
    await $('#email').setValue('user@example.com');
    await $('#submit').click();
    
    await expect($('.success-message')).toBeDisplayed();
});
```

**❌ Bad Example:**
```javascript
// Too many behaviors in one test
it('should handle form', async () => {
    // Testing validation
    await $('#submit').click();
    await expect($('.error')).toBeDisplayed();
    
    // AND testing successful submission
    await $('#email').setValue('valid@email.com');
    await $('#submit').click();
    await expect($('.success')).toBeDisplayed();
    
    // AND testing navigation after success
    await expect(browser).toHaveUrl('/dashboard');
});
```

**Why this matters:**
- When a test fails, you know exactly what broke
- Easier to maintain and debug
- Parallel test execution is more reliable

### Practice 5: Handle Negative Assertions Explicitly

When checking something should NOT happen, be explicit about timing.

**✅ Good Example:**
```javascript
// Explicit timeout for negative assertions
await expect($('.error-message')).not.toBeDisplayed({ 
    wait: 2000,
    message: 'Error message should not appear after valid submission'
});

// Check element doesn't exist
await expect($('[data-testid="loading"]')).not.toExist();

// Verify element is disabled
await expect($('#submit')).toBeDisabled();
```

**❌ Bad Example:**
```javascript
// No timeout - might pass too quickly
await expect($('.error')).not.toBeDisplayed();

// Checking non-existence with isExisting (no retry)
expect(await $('.error').isExisting()).toBe(false);
```

**Why this matters:**
- Negative assertions need time to confirm the condition stays false
- Default timeouts might be too long for negative checks
- Explicit wait times make tests faster and more reliable

### Practice 6: Use Partial Matching for Dynamic Content

Use flexible matchers when content includes dynamic data.

**✅ Good Example:**
```javascript
// Partial matching for dynamic content
await expect($('.timestamp')).toHaveText(expect.stringMatching(/\d{2}:\d{2}/));
await expect($('.order-id')).toHaveTextContaining('ORD-');
await expect($('.greeting')).toHaveText(expect.stringContaining('Welcome'));

// Array assertions with flexible conditions
await expect($$('.items')).toBeElementsArrayOfSize({ gte: 1, lte: 10 });
```

**❌ Bad Example:**
```javascript
// Exact matching fails with dynamic content
await expect($('.timestamp')).toHaveText('14:30:45'); // Fails in seconds
await expect($('.order-id')).toHaveText('ORD-12345'); // Test-data dependent
```

**Why this matters:**
- Dynamic content (IDs, timestamps, user data) changes between runs
- Tests should verify structure/format, not exact values
- Reduces test flakiness and maintenance burden

## Common Patterns

### Pattern 1: Assertion Helpers for Domain Logic

Create reusable assertion helpers for your application domain.

```javascript
// test/helpers/assertions.js

/**
 * Assert user is logged in with expected details
 */
async function expectUserLoggedIn(username) {
    await expect($('[data-testid="user-menu"]')).toBeDisplayed();
    await expect($('[data-testid="username-display"]')).toHaveTextContaining(username);
    await expect($('[data-testid="logout-button"]')).toBeClickable();
}

/**
 * Assert shopping cart state
 */
async function expectCartState(itemCount, total) {
    await expect($('[data-testid="cart-count"]')).toHaveText(String(itemCount));
    if (total !== undefined) {
        await expect($('[data-testid="cart-total"]')).toHaveTextContaining(`$${total}`);
    }
}

/**
 * Assert form field has validation error
 */
async function expectFieldError(fieldTestId, errorMessage) {
    const field = await $(`[data-testid="${fieldTestId}"]`);
    const errorEl = await $(`[data-testid="${fieldTestId}-error"]`);
    
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(errorEl).toBeDisplayed();
    if (errorMessage) {
        await expect(errorEl).toHaveTextContaining(errorMessage);
    }
}

export { expectUserLoggedIn, expectCartState, expectFieldError };
```

### Pattern 2: Custom Matchers

Extend expect with custom matchers for your application.

```javascript
// test/setup/customMatchers.js
import { expect } from '@wdio/globals';

expect.extend({
    async toHaveValidationError(element, message) {
        const ariaInvalid = await element.getAttribute('aria-invalid');
        const errorEl = await element.parentElement().$('.error-message');
        const errorText = await errorEl.getText();
        
        const isInvalid = ariaInvalid === 'true';
        const hasMessage = message ? errorText.includes(message) : errorText.length > 0;
        
        return {
            pass: isInvalid && hasMessage,
            message: () => isInvalid 
                ? `Expected error message "${message}" but got "${errorText}"`
                : `Expected element to be marked as invalid`
        };
    },
    
    async toBeLoggedInAs(browser, username) {
        const userMenu = await $('[data-testid="user-menu"]');
        const isDisplayed = await userMenu.isDisplayed();
        const text = isDisplayed ? await userMenu.getText() : '';
        
        return {
            pass: isDisplayed && text.includes(username),
            message: () => `Expected to be logged in as "${username}" but user menu shows "${text}"`
        };
    }
});

// Usage in tests:
// await expect($('#email')).toHaveValidationError('Invalid email format');
// await expect(browser).toBeLoggedInAs('johndoe');
```

### Pattern 3: Wait and Assert Pattern

Combine waiting and assertions for complex conditions.

```javascript
async function waitForAndAssert(conditions) {
    await browser.waitUntil(async () => {
        try {
            for (const condition of conditions) {
                await condition();
            }
            return true;
        } catch (e) {
            return false;
        }
    }, {
        timeout: 10000,
        timeoutMsg: 'Conditions not met within timeout'
    });
}

// Usage
await waitForAndAssert([
    async () => expect($('.modal')).toBeDisplayed(),
    async () => expect($('.modal-title')).toHaveText('Confirm'),
    async () => expect($('.confirm-button')).toBeClickable()
]);
```

## Anti-Patterns to Avoid

### Anti-Pattern 1: Using browser.pause() Before Assertions

Never add arbitrary delays to make assertions pass.

```javascript
// ❌ Bad: Hiding timing issues with pauses
await browser.pause(3000);
await expect($('#result')).toBeDisplayed();
```

**Instead, use:**
```javascript
// ✅ Good: Use built-in waiting
await expect($('#result')).toBeDisplayed({ wait: 5000 });

// Or explicit waitFor
await $('#result').waitForDisplayed({ timeout: 5000 });
await expect($('#result')).toHaveText('Success');
```

### Anti-Pattern 2: Swallowing Errors in Try/Catch

Don't hide assertion failures in try/catch blocks.

```javascript
// ❌ Bad: Eating errors
try {
    await expect($('.error')).toBeDisplayed();
} catch (e) {
    console.log('Element not found, continuing...');
}
```

**Instead, use:**
```javascript
// ✅ Good: Optional check if absence is valid
const errorEl = await $('.error');
if (await errorEl.isExisting()) {
    await expect(errorEl).toHaveText(expect.stringContaining('expected error'));
}

// Or use conditional test flows
const errors = await $$('.error');
if (errors.length > 0) {
    throw new Error('Unexpected errors on page');
}
```

### Anti-Pattern 3: Over-Asserting Implementation Details

Don't assert on implementation details that can change.

```javascript
// ❌ Bad: Asserting on implementation details
await expect($('#button')).toHaveAttribute('class', 'btn-primary-large-rounded');
await expect($('#list')).toHaveHTML(expect.stringContaining('<ul class="items">'));
```

**Instead, use:**
```javascript
// ✅ Good: Assert on behavior and visible state
await expect($('#button')).toBeClickable();
await expect($('#button')).toHaveText('Submit');
await expect($$('#list li')).toBeElementsArrayOfSize({ gte: 1 });
```

### Anti-Pattern 4: Ignoring Async/Await

Every WebdriverIO assertion must be awaited.

```javascript
// ❌ Bad: Missing await - assertion never runs!
expect($('#element')).toBeDisplayed();

// ❌ Bad: Assertion runs but no waiting for result
const promise = expect($('#element')).toBeDisplayed();
// continues without waiting...
```

**Instead, use:**
```javascript
// ✅ Good: Always await assertions
await expect($('#element')).toBeDisplayed();
```

## Installation

Install this skill in your WebdriverIO project:

```bash
npx skills add webdriverio/skills/assertions
```

This will copy the example files to your project at `test/skills/assertions/`.

## Working Examples

See the [examples/](./examples/) directory for complete, runnable test files:

- `element-assertions.test.js` - Element state and property assertions
- `text-validation.test.js` - Text content assertion patterns
- `custom-matchers.test.js` - Creating and using custom matchers
- `attribute-checks.test.js` - Attribute and property validation
- `visual-assertions.test.js` - Visual regression integration patterns

## Further Reading

- [WebdriverIO Expect API](https://webdriver.io/docs/api/expect-webdriverio)
- [Jest Expect Reference](https://jestjs.io/docs/expect)
- [Related Skill: Selectors](../selectors/)
- [Related Skill: Waiting Strategies](../waiting-strategies/)

## Contributing

Found a better practice? See [CONTRIBUTING.md](../../CONTRIBUTING.md) for how to improve this skill.
