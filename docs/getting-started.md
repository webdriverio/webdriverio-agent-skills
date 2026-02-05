# Getting Started with WebdriverIO Skills

Welcome to WebdriverIO Skills! This guide helps you get up and running quickly.

## What Are Skills?

Skills are curated best practices, code patterns, and working examples for WebdriverIO testing. Each skill focuses on a specific topic and provides:

- **Documentation**: Detailed explanations of best practices
- **Examples**: Working test files you can reference or copy
- **Anti-patterns**: Common mistakes to avoid

## Quick Start

### 1. Browse Available Skills

Check out what's available:

| Skill | Description |
|-------|-------------|
| [Selectors](../skills/selectors/) | Writing robust element selectors |
| [Assertions](../skills/assertions/) | Effective assertion patterns |
| [Project Setup](../skills/project-setup/) | Configuration best practices |

### 2. Install a Skill

Copy a skill's examples to your project:

```bash
# Using npx skills CLI (coming soon)
npx skills add webdriverio/skills/selectors

# Or manually copy files
cp -r skills/selectors/examples/ your-project/test/examples/selectors/
```

### 3. Study the Documentation

Each skill has a `SKILL.md` file with:

- ✅ Good examples - patterns to follow
- ❌ Bad examples - patterns to avoid
- 📖 Common patterns - reusable code snippets
- 🔗 Further reading - links to official docs

## Project Prerequisites

Before using these skills, ensure you have:

- **Node.js**: v18 or higher
- **WebdriverIO**: v8.0.0 or higher
- **Browser**: Chrome, Firefox, or Safari

### Install WebdriverIO (if needed)

```bash
# Create new WebdriverIO project
npm init wdio@latest ./

# Or add to existing project
npm install --save-dev @wdio/cli
npx wdio config
```

## Recommended Learning Path

1. **Start with selectors** - Foundation of all tests
2. **Learn assertions** - Validate behavior correctly
3. **Set up properly** - Configure for maintainability

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Selectors     │───►│   Assertions    │───►│  Project Setup  │
│   (Foundation)  │    │   (Validation)  │    │ (Configuration) │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Using Examples in Your Tests

### Copy & Adapt

1. Find a relevant example in a skill's `examples/` directory
2. Copy the code to your test file
3. Adapt selectors and assertions for your application

### Reference Patterns

Use the patterns as reference while writing your own tests:

```javascript
// From selectors skill - data-testid pattern
await $('[data-testid="submit-button"]').click();

// From assertions skill - text validation
await expect($('#message')).toHaveTextContaining('Success');
```

## Getting Help

- **WebdriverIO Docs**: [webdriver.io/docs](https://webdriver.io/docs/gettingstarted)
- **Discord**: [WebdriverIO Discord](https://discord.webdriver.io)
- **GitHub Issues**: Report problems or suggest improvements

## Contributing

Found a better practice? Want to add a new skill?

See [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines.
