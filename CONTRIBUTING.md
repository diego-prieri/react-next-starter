# Contributing Guide

Thank you for your interest in contributing to this project. This guide will help you understand how to contribute effectively.

## Component Structure

When creating new components, follow these principles:

### 1. Atomic Design

- **Atoms**: Basic and indivisible components
- **Molecules**: Simple combinations of atoms
- **Organisms**: Complex combinations
- **Templates**: Page templates
- **Pages**: Specific instances

### 2. File Structure

Each component must include:

```
ComponentName/
├── ComponentName.tsx      # Main component
├── ComponentName.test.tsx # Unit tests
├── ComponentName.stories.tsx # Storybook stories
└── index.ts              # Exports
```

### 3. Code Conventions

- Use TypeScript with strict types
- Document with JSDoc
- Include accessibility props
- Test keyboard navigation
- Verify color contrast

## Contribution Process

1. Fork the project
2. Create a branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

## Code Standards

- Run `yarn lint` before committing
- Run `yarn format` to format code
- All tests must pass
- Minimum 80% coverage

## Accessibility

All components must:

- Be keyboard navigable
- Have visible focus indicators
- Meet WCAG 2.1 AA
- Include appropriate ARIA labels

## Testing

- Write tests for each component
- Include accessibility test cases
- Test different screen sizes
- Verify in Storybook before PR

## Documentation

- Update README if necessary
- Add examples in Storybook
- Document props with JSDoc
- Include migration notes if there are breaking changes
