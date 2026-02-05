# WebdriverIO Skills Catalog

A complete reference of all available skills.

## Skills by Category

### Best Practices

| Skill | Description | Version | Install |
|-------|-------------|---------|---------|
| [Selectors](../skills/selectors/) | Writing robust and maintainable element selectors | 1.0.0 | `npx skills add webdriverio/skills/selectors` |
| [Assertions](../skills/assertions/) | Effective assertion patterns and custom matchers | 1.0.0 | `npx skills add webdriverio/skills/assertions` |

### Configuration

| Skill | Description | Version | Install |
|-------|-------------|---------|---------|
| [Project Setup](../skills/project-setup/) | Configuration, TypeScript, and CI/CD best practices | 1.0.0 | `npx skills add webdriverio/skills/project-setup` |

---

## Selectors

**Category**: Best Practices  
**Difficulty**: Beginner to Intermediate

Learn how to write robust, maintainable selectors that won't break when the UI changes.

### Topics Covered

- ✅ Using `data-testid` attributes
- ✅ CSS vs XPath selector strategies
- ✅ Shadow DOM piercing
- ✅ Mobile selectors for iOS/Android
- ✅ Semantic selectors for accessibility
- ❌ Avoiding brittle positional selectors

### Examples Included

| File | Description |
|------|-------------|
| `css-selectors.test.js` | CSS selector patterns and best practices |
| `xpath-patterns.test.js` | When and how to use XPath effectively |
| `data-testid.test.js` | Using data-testid for stable selectors |
| `shadow-dom.test.js` | Piercing shadow DOM boundaries |
| `mobile-selectors.test.js` | iOS and Android selector strategies |

[View Skill →](../skills/selectors/)

---

## Assertions

**Category**: Best Practices  
**Difficulty**: Beginner to Intermediate

Master WebdriverIO's expect API for reliable test validation.

### Topics Covered

- ✅ Element state assertions (visible, clickable, enabled)
- ✅ Text content validation patterns
- ✅ Attribute and property checks
- ✅ Custom matcher creation
- ✅ Visual regression integration
- ❌ Avoiding common assertion mistakes

### Examples Included

| File | Description |
|------|-------------|
| `element-assertions.test.js` | Element visibility and state checks |
| `text-validation.test.js` | Text content assertion patterns |
| `custom-matchers.test.js` | Creating custom expect matchers |
| `attribute-checks.test.js` | Attribute and property validation |
| `visual-assertions.test.js` | Visual regression testing patterns |

[View Skill →](../skills/assertions/)

---

## Project Setup

**Category**: Configuration  
**Difficulty**: Intermediate

Configure WebdriverIO projects for success with proper structure, TypeScript, and CI/CD.

### Topics Covered

- ✅ wdio.conf.js best practices
- ✅ Environment variable management
- ✅ TypeScript integration
- ✅ CI/CD pipeline configuration
- ✅ Project folder structure
- ❌ Avoiding configuration anti-patterns

### Examples Included

| File | Description |
|------|-------------|
| `wdio.conf.js` | Annotated base configuration |
| `wdio.conf.ci.js` | CI-specific overrides |
| `env-setup.js` | Environment variable handling |
| `folder-structure.md` | Recommended project organization |
| `typescript-setup/` | Complete TypeScript configuration |
| `.github-wdio.yml` | GitHub Actions workflow |
| `.gitlab-ci.yml` | GitLab CI pipeline |

[View Skill →](../skills/project-setup/)

---

## Skill Requirements

All skills require:

- **Node.js**: v18+
- **WebdriverIO**: v8.0.0+

Some skills have additional requirements listed in their `skill.json` files.

## Roadmap

Planned future skills:

- **Page Objects**: Page Object Model patterns
- **Waits**: Explicit waiting strategies
- **API Testing**: Integrated API testing
- **Visual Testing**: Percy, Applitools integration
- **Mobile Testing**: Appium best practices
- **Performance**: Performance testing integration
- **Debugging**: Debugging techniques and tools

## Contributing

Want to add a skill? See [CONTRIBUTING.md](../CONTRIBUTING.md).
