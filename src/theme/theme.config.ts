/**
 * Theme Configuration for White-Label Support
 * 
 * This file allows easy customization of branding colors and typography.
 * Simply update the values below and rebuild the project.
 * 
 * For color generation, you can use tools like:
 * - https://tailwindcss.com/docs/customizing-colors
 * - https://coolors.co/gradient-maker
 */

export interface ThemeConfig {
  colors: {
    primary: string; // Main brand color
    secondary: string; // Secondary brand color
    accent: string; // Accent/highlight color
  };
  typography: {
    heading: string; // Font family for headings
    body: string; // Font family for body text
  };
}

/**
 * Default theme configuration
 * Update these values to customize your brand
 */
export const defaultTheme: ThemeConfig = {
  colors: {
    primary: "#3b82f6", // Blue
    secondary: "#8b5cf6", // Purple
    accent: "#10b981", // Green
  },
  typography: {
    heading: "system-ui, -apple-system, sans-serif",
    body: "system-ui, -apple-system, sans-serif",
  },
};

/**
 * Generate color shades from a base color
 * This function creates a full palette (50-950) from a single hex color
 */
function generateColorShades(hex: string): Record<string, string> {
  // This is a simplified version. In production, use a proper color manipulation library
  // For now, we'll use predefined mappings that work with common colors
  const colorMap: Record<string, Record<string, string>> = {
    "#3b82f6": {
      // Blue
      50: "#eff6ff",
      100: "#dbeafe",
      200: "#bfdbfe",
      300: "#93c5fd",
      400: "#60a5fa",
      500: "#3b82f6",
      600: "#2563eb",
      700: "#1d4ed8",
      800: "#1e40af",
      900: "#1e3a8a",
      950: "#172554",
    },
    "#8b5cf6": {
      // Purple
      50: "#faf5ff",
      100: "#f3e8ff",
      200: "#e9d5ff",
      300: "#d8b4fe",
      400: "#c084fc",
      500: "#8b5cf6",
      600: "#7c3aed",
      700: "#6d28d9",
      800: "#5b21b6",
      900: "#4c1d95",
      950: "#3b1a6e",
    },
    "#10b981": {
      // Green
      50: "#f0fdf4",
      100: "#dcfce7",
      200: "#bbf7d0",
      300: "#86efac",
      400: "#4ade80",
      500: "#10b981",
      600: "#059669",
      700: "#047857",
      800: "#065f46",
      900: "#064e3b",
      950: "#022c22",
    },
  };

  // Return existing palette or generate a basic one
  if (colorMap[hex.toLowerCase()]) {
    return colorMap[hex.toLowerCase()];
  }

  // Fallback: return a basic palette
  return {
    50: hex,
    100: hex,
    200: hex,
    300: hex,
    400: hex,
    500: hex,
    600: hex,
    700: hex,
    800: hex,
    900: hex,
    950: hex,
  };
}

/**
 * Export theme tokens as CSS variables
 * These will be injected into the PandaCSS configuration
 */
export function getThemeTokens(config: ThemeConfig = defaultTheme) {
  const primaryShades = generateColorShades(config.colors.primary);
  const secondaryShades = generateColorShades(config.colors.secondary);
  const accentShades = generateColorShades(config.colors.accent);

  return {
    colors: {
      brand: {
        primary: primaryShades,
        secondary: secondaryShades,
        accent: accentShades,
      },
      // Neutral grays for UI elements
      gray: {
        50: "#f9fafb",
        100: "#f3f4f6",
        200: "#e5e7eb",
        300: "#d1d5db",
        400: "#9ca3af",
        500: "#6b7280",
        600: "#4b5563",
        700: "#374151",
        800: "#1f2937",
        900: "#111827",
        950: "#030712",
      },
      white: "#ffffff",
      black: "#000000",
    },
    fonts: {
      brand: {
        heading: config.typography.heading,
        body: config.typography.body,
      },
    },
  };
}

/**
 * Validate theme configuration
 */
export function validateTheme(config: ThemeConfig): boolean {
  const hexColorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
  
  return (
    hexColorRegex.test(config.colors.primary) &&
    hexColorRegex.test(config.colors.secondary) &&
    hexColorRegex.test(config.colors.accent) &&
    config.typography.heading.length > 0 &&
    config.typography.body.length > 0
  );
}

