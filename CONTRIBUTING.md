# Contributing to WebdriverIO Skills

Thank you for helping improve WebdriverIO testing practices!

## How to Contribute a Skill

### 1. Choose Your Topic

Skills should focus on:
- **Best practices** for specific WebdriverIO features
- **Reusable patterns** that solve common problems
- **Configuration approaches** for different scenarios
- **Common pitfalls** and how to avoid them

Skills should NOT be:
- Simple wrappers around WebdriverIO APIs
- Basic tutorials (those belong in [main docs](https://webdriver.io/docs))
- Project-specific utilities

### 2. Use the Template

Copy the [skill-template/](./skill-template/) directory:

```bash
cp -r skill-template/ skills/my-new-skill/
cd skills/my-new-skill/
```

### 3. Fill in skill.json

Edit `skill.json` with your skill's metadata:

```json
{
  "name": "my-skill",
  "version": "1.0.0",
  "displayName": "My Skill Name",
  "description": "Brief description of what this skill teaches",
  "category": "best-practices",
  "tags": ["relevant", "keywords"],
  "author": "Your Name",
  "wdioVersion": ">=8.0.0"
}
```

### 4. Write SKILL.md

Follow the template structure:

1. **Overview**: What and why
2. **When to Use**: Specific scenarios
3. **Best Practices**: Do's with examples
4. **Common Patterns**: Reusable code
5. **Anti-Patterns**: Don'ts with explanations
6. **Examples**: Link to working code

### 5. Create Working Examples

In the `examples/` directory:

- Create complete, runnable test files
- Use realistic scenarios
- Add comments explaining key concepts
- Include both good and bad examples (commented out)
- Test your examples to ensure they work

### 6. Submit Your Skill

1. Fork this repository
2. Create a branch: `git checkout -b skill/my-skill-name`
3. Add your skill to `skills/my-skill/`
4. Update the main [README.md](./README.md) to list your skill
5. Submit a pull request

## Quality Checklist

Before submitting, ensure your skill has:

- [ ] Clear, concise documentation in SKILL.md
- [ ] Complete skill.json metadata
- [ ] At least 2 working example files
- [ ] Both good ✅ and bad ❌ code examples
- [ ] Explanations of WHY, not just HOW
- [ ] Links to relevant WebdriverIO documentation
- [ ] No typos or grammatical errors
- [ ] Tested and working code (WebdriverIO v8+)

## Writing Style Guidelines

### Documentation

- Use clear, simple language
- Explain the "why" behind practices
- Include code examples inline
- Use emoji indicators: ✅ (good) ❌ (bad) ⚠️ (warning)

### Code Examples

- Follow WebdriverIO coding standards
- Use async/await (no callbacks)
- Include descriptive comments
- Use realistic variable names
- Keep examples focused and concise

### File Naming

- Use kebab-case: `my-example.test.js`
- Be descriptive: `data-testid-selectors.test.js` not `example1.test.js`
- Use `.test.js` extension for test files

## Need Help?

- Check existing skills for examples
- Ask in the [WebdriverIO Discord](https://discord.webdriver.io)
- Open a draft PR for early feedback
- Open an issue with questions

## Skill Ideas

Not sure what to contribute? Here are some ideas:

- Authentication and session management
- File upload/download patterns
- Handling iframes and windows
- Mobile app testing patterns
- Visual regression setup
- Accessibility testing integration
- Performance monitoring
- Flaky test debugging strategies
- Cross-browser compatibility patterns
- Database setup and teardown
