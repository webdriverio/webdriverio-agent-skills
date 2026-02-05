# WebdriverIO Skills

A collection of best practices, patterns, and reusable code for WebdriverIO testing.

## What are Skills?

Skills are self-contained packages of knowledge and code that represent best practices for specific aspects of WebdriverIO testing. Each skill includes:

- **Documentation**: Clear explanations of when and how to use the pattern
- **Examples**: Working code you can copy into your project
- **Best Practices**: Do's and don'ts with explanations
- **Anti-Patterns**: Common mistakes to avoid

## Available Skills

### Best Practices

| Skill | Description | Install |
|-------|-------------|---------|
| **[Selectors](./skills/selectors/)** | Writing robust and maintainable element selectors | `npx skills add webdriverio/skills/selectors` |
| **[Assertions](./skills/assertions/)** | Effective assertion patterns and custom matchers | `npx skills add webdriverio/skills/assertions` |
| **[Project Setup](./skills/project-setup/)** | Configuration and project structure best practices | `npx skills add webdriverio/skills/project-setup` |

### Coming Soon

- **Page Objects** - Advanced page object patterns
- **Waiting Strategies** - Smart waiting and synchronization
- **API Testing** - REST API testing patterns
- **Mobile Testing** - Mobile-specific patterns and gestures

## Using Skills

### Browse on GitHub

Simply browse this repository to read documentation and view examples.

### Install via CLI

Install skills directly into your project:

```bash
# Install a specific skill
npx skills add webdriverio/skills/selectors

# Or use the full GitHub URL
npx skills add https://github.com/webdriverio/skills/selectors

# This copies example files to your project:
# test/skills/selectors/
#   ├── css-selectors.test.js
#   ├── xpath-patterns.test.js
#   └── ...
```

### Copy Manually

Each skill contains an `examples/` directory with complete, runnable code you can copy directly.

## Contributing

Have a best practice or pattern to share? See [CONTRIBUTING.md](./CONTRIBUTING.md) for how to add a new skill.

### Skill Template

Use the [skill-template/](./skill-template/) directory as a starting point for new skills.

## Why Skills?

Skills help the WebdriverIO community:

- **Learn faster**: See real-world patterns and best practices
- **Avoid mistakes**: Learn from common anti-patterns
- **Stay consistent**: Use proven patterns across projects
- **Contribute easily**: Share your expertise in a structured way

## Related Resources

- [WebdriverIO Documentation](https://webdriver.io/docs)
- [API Reference](https://webdriver.io/docs/api)
- [Community Discord](https://discord.webdriver.io)
- [GitHub Discussions](https://github.com/webdriverio/webdriverio/discussions)

## License

[MIT](./LICENSE)
