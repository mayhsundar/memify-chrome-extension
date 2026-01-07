# Contributing to Memify

First off, thank you for considering contributing to Memify! It's people like you that make Memify such a great tool.

## Code of Conduct

This project and everyone participating in it is governed by respect and professionalism. By participating, you are expected to uphold this code.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

* **Use a clear and descriptive title**
* **Describe the exact steps which reproduce the problem**
* **Provide specific examples to demonstrate the steps**
* **Describe the behavior you observed after following the steps**
* **Explain which behavior you expected to see instead and why**
* **Include screenshots** if possible
* **Include your Chrome version** and operating system

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

* **Use a clear and descriptive title**
* **Provide a step-by-step description of the suggested enhancement**
* **Provide specific examples to demonstrate the steps**
* **Describe the current behavior** and **explain which behavior you expected to see instead**
* **Explain why this enhancement would be useful**

### Pull Requests

* Fill in the required template
* Do not include issue numbers in the PR title
* Follow the JavaScript and CSS style guidelines
* Include screenshots in your pull request whenever possible
* End all files with a newline
* Avoid platform-dependent code

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone https://github.com/mayhsundar/memify-chrome-extension.git`
3. Create a branch: `git checkout -b my-feature-branch`
4. Make your changes
5. Test the extension in Chrome
6. Commit your changes: `git commit -am 'Add some feature'`
7. Push to the branch: `git push origin my-feature-branch`
8. Submit a pull request

## Style Guidelines

### JavaScript Style Guide

* Use ES6+ features when appropriate
* Use `const` and `let`, avoid `var`
* Use async/await for asynchronous code
* Add comments for complex logic
* Use descriptive variable and function names
* Follow the existing code structure

### CSS Style Guide

* Use CSS variables for colors and common values
* Follow BEM-like naming conventions where appropriate
* Group related properties together
* Add comments for complex selectors
* Maintain mobile-first responsive design

### Git Commit Messages

* Use the present tense ("Add feature" not "Added feature")
* Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
* Limit the first line to 72 characters or less
* Reference issues and pull requests liberally after the first line

Examples:
```
Add dark mode toggle to settings
Fix image clipping issue in lightbox
Update README with new installation steps
```

## Project Structure

```
memify/
├── manifest.json       # Extension configuration
├── layout/
│   └── meme.html      # Popup interface
├── scripts/
│   └── scripts.js     # Core functionality
├── style/
│   └── style.css      # Styling
└── resources/         # Images and assets
```

## Testing Checklist

Before submitting a PR, please ensure:

- [ ] Extension loads without errors in `chrome://extensions/`
- [ ] All existing features still work
- [ ] New features work as expected
- [ ] Dark mode works correctly
- [ ] Favorites save and load properly
- [ ] No console errors
- [ ] Code is formatted and commented
- [ ] README updated if needed

## Questions?

Feel free to create an issue with your question, and we'll do our best to help!

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
