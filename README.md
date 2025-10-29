# Starter Project

A production-ready starter project with Next.js, Atomic Design, PandaCSS, and full WCAG 2.1 AA accessibility support.

## 🚀 Features

- ✅ **Next.js 14** with App Router and TypeScript
- ✅ **Atomic Design** - Organized component structure (Atoms, Molecules, Organisms, Templates, Pages)
- ✅ **PandaCSS** - Token-based design system with white-label support
- ✅ **WCAG 2.1 AA Accessibility** - All components meet accessibility standards
- ✅ **Storybook** - Interactive component documentation with accessibility addons
- ✅ **Testing** - Jest + React Testing Library configured
- ✅ **ESLint + Prettier** - Preconfigured code linting and formatting
- ✅ **White-Label** - Easy customization of colors and typography
- ✅ **Responsive Design** - Mobile-first with configurable breakpoints
- ✅ **SEO Optimized** - Metadata, Open Graph, and semantic structure

## 📋 Prerequisites

- Node.js >= 18.0.0
- Yarn >= 1.22.0

## 🛠️ Installation

1. **Install dependencies:**

```bash
yarn install
```

2. **Generate PandaCSS styles:**

```bash
yarn panda codegen
```

3. **Run the development server:**

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Main layout
│   └── page.tsx           # Home page
├── components/
│   ├── atoms/             # Atomic components (Button, Heading, Text)
│   ├── molecules/         # Molecular components (Card, Input)
│   ├── organisms/         # Organism components (Header, Footer)
│   ├── templates/         # Page templates
│   └── pages/             # Complete page components
├── styles/
│   └── globals.css        # Global styles
├── theme/
│   └── theme.config.ts    # White-label theme configuration
├── utils/
│   └── accessibility.ts   # Accessibility utilities
└── types/
    └── index.ts           # Shared TypeScript types
```

## 🎨 Color Customization (White-Label)

### Theme Configuration

Edit the `src/theme/theme.config.ts` file to customize colors and typography:

```typescript
export const defaultTheme: ThemeConfig = {
  colors: {
    primary: "#3b82f6",    // Primary color
    secondary: "#8b5cf6",  // Secondary color
    accent: "#10b981",     // Accent color
  },
  typography: {
    heading: "system-ui, -apple-system, sans-serif",
    body: "system-ui, -apple-system, sans-serif",
  },
};
```

### Update Colors in PandaCSS

After modifying `theme.config.ts`, update `panda.config.ts` with new color values or run an update script.

**Note:** PandaCSS will automatically generate all color variants (50-950) based on your base color.

## 🧩 Atomic Design

This project follows Atomic Design principles:

### Atoms
Basic, indivisible components:
- `Button` - Button with multiple variants
- `Heading` - Semantic headings
- `Text` - Flexible text component

### Molecules
Simple combinations of atoms:
- `Card` - Card with image, title and description
- `Input` - Input field with label and validation

### Organisms
Complex combinations of molecules and atoms:
- `Header` - Site header with navigation
- `Footer` - Footer with links

### Templates
Page templates that define structure:
- Examples in `src/components/templates/`

### Pages
Specific instances of templates:
- Examples in `src/components/pages/`

## 📚 Storybook

View and test components interactively:

```bash
yarn storybook
```

Storybook includes:
- **Addon A11y** - Accessibility verification
- **Addon Viewport** - Responsive testing
- **Controls** - Modify props in real-time
- **Documentation** - Auto-generated from JSDoc

## 🧪 Testing

Run tests:

```bash
# All tests
yarn test

# Watch mode
yarn test:watch

# With coverage
yarn test:coverage
```

Components include unit tests using Jest and React Testing Library.

## ♿ Accessibility

This project complies with **WCAG 2.1 AA**:

- ✅ Full keyboard navigation
- ✅ Visible focus indicators
- ✅ Adequate color contrast (4.5:1 for normal text)
- ✅ Appropriate ARIA labels
- ✅ Semantic HTML
- ✅ Screen reader support

### Accessibility Utilities

The `src/utils/accessibility.ts` file provides useful functions:

```typescript
import { meetsWCAGAA, ariaLabels, focusManagement } from "@/utils/accessibility";

// Check color contrast
const isAccessible = meetsWCAGAA("#000000", "#ffffff", false);

// Focus trap for modals
useEffect(() => {
  const cleanup = focusManagement.trapFocus(modalRef.current);
  return cleanup;
}, []);
```

## 🚀 Available Scripts

```bash
# Development
yarn dev              # Next.js development server
yarn build            # Production build
yarn start            # Production server

# Code quality
yarn lint             # Run ESLint
yarn format           # Format code with Prettier
yarn type-check       # Check TypeScript types

# Testing
yarn test             # Run tests
yarn test:watch       # Tests in watch mode
yarn test:coverage    # Tests with coverage

# Storybook
yarn storybook        # Start Storybook
yarn build-storybook  # Build static Storybook

# PandaCSS
yarn panda codegen    # Generate CSS styles
```

## 🔧 Configuration

### ESLint

Configured with strict rules for TypeScript and React. Edit `.eslintrc.json` to customize.

### Prettier

Automatic formatting configured. Edit `.prettierrc.json` to customize.

### TypeScript

Strict mode enabled with configured path aliases. Edit `tsconfig.json` to customize.

## 📖 Component Creation Guide

### Create a new Atom

1. Create the folder in `src/components/atoms/YourComponent/`
2. Create `YourComponent.tsx`:

```typescript
"use client";

import { forwardRef } from "react";
import { css, cx } from "../../../styled-system/css";
import { BaseComponentProps } from "@/types";

export interface YourComponentProps extends BaseComponentProps {
  // Props here
}

export const YourComponent = forwardRef<HTMLDivElement, YourComponentProps>(
  ({ className, ...props }, ref) => {
    const styles = css({
      // PandaCSS styles
    });

    return <div ref={ref} className={cx(styles, className)} {...props} />;
  }
);

YourComponent.displayName = "YourComponent";
```

3. Create `YourComponent.test.tsx` with tests
4. Create `YourComponent.stories.tsx` for Storybook
5. Create `index.ts` to export the component

### Best Practices

- ✅ Use `forwardRef` to allow refs
- ✅ Include `BaseComponentProps` for common props
- ✅ Document with JSDoc
- ✅ Test accessibility with Storybook A11y addon
- ✅ Make components responsive by default
- ✅ Use design tokens (colors, spacing, etc.)

## 🌐 SEO

The project includes SEO configuration in `src/app/layout.tsx`:

- Dynamic metadata
- Open Graph tags
- Twitter Cards
- Robots meta tags
- Semantic HTML structure

Customize metadata on each page:

```typescript
export const metadata: Metadata = {
  title: "Your Page",
  description: "Your page description",
};
```

## 📦 Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Vercel will automatically detect Next.js
3. Configure environment variables if needed
4. Done!

### Other Providers

The project can be deployed on any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 🤝 Contributing

1. Fork the project
2. Create a branch for your feature (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Review Storybook documentation
2. Check examples in `src/components/`
3. Open an issue in the repository

## 🎯 Roadmap

- [ ] More example components
- [ ] Dark themes
- [ ] Internationalization (i18n)
- [ ] Advanced form components
- [ ] CMS integration

---

Made with ❤️ using Next.js, PandaCSS, and Atomic Design
