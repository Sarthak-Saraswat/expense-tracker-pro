# Contributing to ExpenseTracker Pro

Thank you for your interest in contributing to ExpenseTracker Pro! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git
- A GitHub account

### Setting Up Your Development Environment

1. **Fork the repository**
   - Go to the [ExpenseTracker Pro repository](https://github.com/yourusername/expense-tracker-pro)
   - Click the "Fork" button in the top right corner

2. **Clone your fork**
   ```bash
   git clone https://github.com/yourusername/expense-tracker-pro.git
   cd expense-tracker-pro
   ```

3. **Add the upstream remote**
   ```bash
   git remote add upstream https://github.com/originalowner/expense-tracker-pro.git
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

## 🔄 Development Workflow

### Creating a Feature Branch

1. **Sync with upstream**
   ```bash
   git checkout main
   git pull upstream main
   git push origin main
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

### Making Changes

1. **Follow the coding standards**
   - Use TypeScript for type safety
   - Follow the existing code style
   - Use meaningful variable and function names
   - Add comments for complex logic

2. **Test your changes**
   ```bash
   npm run lint        # Check for linting errors
   npm run type-check  # Check TypeScript types
   npm run build       # Ensure the build works
   ```

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   ```

### Commit Message Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Examples:
```
feat: add multi-currency support
fix: resolve expense deletion bug
docs: update installation instructions
style: improve button hover states
refactor: optimize analytics calculations
```

### Submitting a Pull Request

1. **Push your branch**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Create a Pull Request**
   - Go to your fork on GitHub
   - Click "New Pull Request"
   - Select your feature branch
   - Fill out the PR template

3. **PR Requirements**
   - Clear description of changes
   - Screenshots for UI changes
   - Tests pass
   - No linting errors
   - Responsive design considerations

## 📋 Code Style Guidelines

### TypeScript
- Use TypeScript for all new code
- Define proper interfaces and types
- Avoid `any` type when possible
- Use meaningful type names

### React Components
- Use functional components with hooks
- Follow the single responsibility principle
- Use proper prop types
- Implement proper error boundaries

### CSS/Tailwind
- Use Tailwind CSS classes
- Follow mobile-first responsive design
- Use consistent spacing (8px grid)
- Implement proper hover and focus states

### File Organization
- Keep components under 200 lines
- Use proper imports/exports
- Group related functionality
- Follow the existing folder structure

## 🐛 Bug Reports

When reporting bugs, please include:

1. **Bug Description**
   - Clear, concise description
   - Expected vs actual behavior

2. **Reproduction Steps**
   - Step-by-step instructions
   - Minimal code example if applicable

3. **Environment Information**
   - Browser and version
   - Operating system
   - Node.js version

4. **Screenshots/Videos**
   - Visual evidence of the issue
   - Console errors if applicable

## 💡 Feature Requests

When suggesting features:

1. **Use Case Description**
   - Why is this feature needed?
   - Who would benefit from it?

2. **Proposed Solution**
   - How should it work?
   - Any implementation ideas?

3. **Alternatives Considered**
   - Other approaches you've thought of
   - Why this approach is preferred

## 🎨 Design Guidelines

### UI/UX Principles
- **Simplicity**: Keep interfaces clean and intuitive
- **Consistency**: Follow established patterns
- **Accessibility**: Ensure WCAG compliance
- **Performance**: Optimize for speed and efficiency

### Visual Design
- Use the established color palette
- Follow typography guidelines
- Implement proper spacing
- Ensure responsive design

## 🧪 Testing

### Manual Testing
- Test on different screen sizes
- Verify accessibility features
- Check browser compatibility
- Test with different data scenarios

### Automated Testing (Future)
- Unit tests for utilities
- Component testing
- Integration tests
- E2E testing

## 📚 Resources

### Documentation
- [React Documentation](https://reactjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/guide)

### Tools
- [VS Code Extensions](.vscode/extensions.json)
- [ESLint Configuration](eslint.config.js)
- [TypeScript Configuration](tsconfig.json)

## 🤝 Community

### Communication
- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Follow the code of conduct

### Getting Help
- Check existing issues and discussions
- Ask questions in issue comments
- Provide context and examples
- Be patient and understanding

## 📝 License

By contributing to ExpenseTracker Pro, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to ExpenseTracker Pro! Your efforts help make this project better for everyone. 🎉