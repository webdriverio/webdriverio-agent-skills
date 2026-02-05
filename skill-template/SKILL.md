# [Skill Name]

> Replace this with a clear, descriptive name for your skill.

## Overview

Brief description of the skill and why it's important for WebdriverIO testing.

**Key benefits:**
- Benefit 1
- Benefit 2
- Benefit 3

## When to Use This Skill

- Scenario 1: Description of when this skill applies
- Scenario 2: Another relevant scenario
- Scenario 3: Additional use case

## Best Practices

### Practice 1: [Title]

Explanation of the best practice.

**✅ Good Example:**
```javascript
// Good approach with explanation
await $('[data-testid="submit-button"]').click();
```

**❌ Bad Example:**
```javascript
// What to avoid and why
await $('div > div > button').click();
```

**Why this matters:**
Explanation of the impact and reasoning.

### Practice 2: [Title]

Another best practice with the same structure.

**✅ Good Example:**
```javascript
// Good approach
await $('#element').waitForDisplayed({ timeout: 5000 });
```

**❌ Bad Example:**
```javascript
// Bad approach
await browser.pause(5000);
```

**Why this matters:**
Explain the reasoning here.

## Common Patterns

### Pattern 1: [Name]

Description of the pattern and when to use it.

```javascript
// Reusable code pattern
class ExamplePage {
    get elementName() { return $('[data-testid="element"]'); }
    
    async performAction() {
        await this.elementName.waitForDisplayed();
        await this.elementName.click();
    }
}
```

### Pattern 2: [Name]

Another reusable pattern.

```javascript
// Example implementation
async function helperFunction(params) {
    // Implementation
}
```

## Anti-Patterns to Avoid

### Anti-Pattern 1: [Name]

What not to do and why.

```javascript
// ❌ Bad approach
await browser.pause(5000); // Never use hard-coded waits
```

**Instead, use:**
```javascript
// ✅ Good approach
await $('#element').waitForDisplayed({ timeout: 5000 });
```

### Anti-Pattern 2: [Name]

Another thing to avoid.

## Installation

Install this skill in your WebdriverIO project:

```bash
npx skills add webdriverio/skills/[skill-name]
```

Or install from the GitHub repository URL:

```bash
npx skills add https://github.com/webdriverio/skills/[skill-name]
```

This will copy the example files to your project at `test/skills/[skill-name]/`.

## Working Examples

See the [examples/](./examples/) directory for complete, runnable test files:

- `example-1.test.js` - Description
- `example-2.test.js` - Description

## Further Reading

- [WebdriverIO Documentation](https://webdriver.io/docs)
- [Related Skill: Other Skill](../other-skill/)

## Contributing

Found a better practice? See [CONTRIBUTING.md](../CONTRIBUTING.md) for how to improve this skill.
