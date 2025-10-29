# White-Label Customization Guide

This guide explains how to customize colors, typography, and other design tokens in the project to create your own brand.

## 🎨 Color Customization

### Step 1: Update theme.config.ts

Edit `src/theme/theme.config.ts` and modify the primary, secondary, and accent colors:

```typescript
export const defaultTheme: ThemeConfig = {
  colors: {
    primary: "#3b82f6",    // Change this color
    secondary: "#8b5cf6",  // Change this color
    accent: "#10b981",     // Change this color
  },
  typography: {
    heading: "Georgia, serif",  // Change heading font
    body: "Helvetica, sans-serif", // Change body font
  },
};
```

### Step 2: Update panda.config.ts

After changing colors in `theme.config.ts`, you need to update `panda.config.ts` with complete color variants (50-950).

**Option A: Use a palette generation tool**

1. Visit [Tailwind Color Generator](https://uicolors.app/create) or similar
2. Enter your base color (e.g., `#3b82f6`)
3. Generate the complete palette
4. Copy the hex values to `panda.config.ts`

**Option B: Update manually**

Update the `primary`, `secondary`, and `accent` sections in `panda.config.ts`:

```typescript
primary: {
  50: { value: "#eff6ff" },   // Lightest color
  100: { value: "#dbeafe" },
  200: { value: "#bfdbfe" },
  300: { value: "#93c5fd" },
  400: { value: "#60a5fa" },
  500: { value: "#3b82f6" },  // Base color
  600: { value: "#2563eb" },
  700: { value: "#1d4ed8" },
  800: { value: "#1e40af" },
  900: { value: "#1e3a8a" },
  950: { value: "#172554" },   // Darkest color
},
```

### Step 3: Regenerate styles

Run the command to regenerate CSS styles:

```bash
yarn panda codegen
```

Or simply:

```bash
yarn build
```

## 🔤 Typography Customization

### Change Fonts

Edit `panda.config.ts` in the `fonts` section:

```typescript
fonts: {
  heading: { value: "Georgia, 'Times New Roman', serif" },
  body: { value: "Helvetica, Arial, sans-serif" },
  mono: { value: "'Courier New', monospace" },
},
```

### Add Custom Fonts

1. **Local fonts**: Place font files in `public/fonts/`
2. **Google Fonts**: Install `next/font/google` (already included)
3. **Custom fonts**: Use `next/font/local`

Example with Google Fonts:

```typescript
// src/app/layout.tsx
import { Inter, Roboto } from "next/font/google";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const roboto = Roboto({ 
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

// Then use in panda.config.ts
fonts: {
  heading: { value: "var(--font-roboto)" },
  body: { value: "var(--font-inter)" },
},
```

## 📏 Spacing Customization

Edit the `spacing` values in `panda.config.ts`:

```typescript
spacing: {
  0: { value: "0" },
  1: { value: "0.25rem" },  // 4px
  2: { value: "0.5rem" },   // 8px
  3: { value: "0.75rem" },  // 12px
  4: { value: "1rem" },     // 16px
  // ... add more values
  96: { value: "24rem" },   // 384px
},
```

## 📱 Breakpoint Customization

Modify breakpoints in `panda.config.ts`:

```typescript
breakpoints: {
  sm: { value: "640px" },   // Large mobile
  md: { value: "768px" },   // Tablet
  lg: { value: "1024px" },  // Desktop
  xl: { value: "1280px" },  // Large desktop
  "2xl": { value: "1536px" }, // Extra large desktop
},
```

## 🎯 Border Customization

Customize border radius:

```typescript
radii: {
  none: { value: "0" },
  sm: { value: "0.125rem" },   // 2px
  base: { value: "0.25rem" },  // 4px
  md: { value: "0.375rem" },   // 6px
  lg: { value: "0.5rem" },     // 8px
  xl: { value: "0.75rem" },     // 12px
  "2xl": { value: "1rem" },     // 16px
  full: { value: "9999px" },
},
```

## ✨ Shadow Customization

Adjust system shadows:

```typescript
shadows: {
  sm: { value: "0 1px 2px 0 rgb(0 0 0 / 0.05)" },
  base: { value: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)" },
  md: { value: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)" },
  lg: { value: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)" },
  xl: { value: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" },
},
```

## 🎨 Semantic Colors

Semantic colors (`text`, `bg`, `border`) are automatically adjusted based on your primary colors. You can customize them in the `semanticTokens` section:

```typescript
semanticTokens: {
  colors: {
    text: {
      primary: { value: "{colors.gray.900}" },
      secondary: { value: "{colors.gray.600}" },
      tertiary: { value: "{colors.gray.500}" },
      inverse: { value: "{colors.white}" },
    },
    bg: {
      primary: { value: "{colors.white}" },
      secondary: { value: "{colors.gray.50}" },
      tertiary: { value: "{colors.gray.100}" },
      inverse: { value: "{colors.gray.900}" },
    },
    border: {
      primary: { value: "{colors.gray.200}" },
      secondary: { value: "{colors.gray.300}" },
      focus: { value: "{colors.primary.500}" }, // Use your primary color
    },
  },
},
```

## ✅ Accessibility Verification

After customizing colors, verify contrast:

```typescript
import { meetsWCAGAA } from "@/utils/accessibility";

// Check contrast for normal text (4.5:1)
const isAccessible = meetsWCAGAA(textColor, backgroundColor, false);

// Check contrast for large text (3:1)
const isAccessibleLarge = meetsWCAGAA(textColor, backgroundColor, true);
```

## 🔄 Complete Customization Process

1. **Update `src/theme/theme.config.ts`** with your base colors
2. **Update `panda.config.ts`** with complete color palettes
3. **Regenerate styles**: `yarn panda codegen`
4. **Verify accessibility**: Test color contrast
5. **Test in Storybook**: View changes visually
6. **Update documentation**: If needed, update README

## 📚 Useful Resources

- [Tailwind Color Palette Generator](https://uicolors.app/create)
- [Coolors.co](https://coolors.co) - Palette generator
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [PandaCSS Documentation](https://panda-css.com/)

## 🎯 Complete Example

Here's a complete customization example for a "TechCorp" brand:

```typescript
// src/theme/theme.config.ts
export const defaultTheme: ThemeConfig = {
  colors: {
    primary: "#0066ff",     // Corporate blue
    secondary: "#ff6600",   // Accent orange
    accent: "#00cc66",      // Success green
  },
  typography: {
    heading: "var(--font-poppins)",
    body: "var(--font-inter)",
  },
};
```

Then in `panda.config.ts`, update the `primary`, `secondary`, and `accent` values with the generated palettes.

---

**Note**: After any changes to `panda.config.ts`, always run `yarn panda codegen` before building the application.
