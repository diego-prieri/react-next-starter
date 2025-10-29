/**
 * Common TypeScript types and interfaces
 */

export type BaseComponentProps = {
  className?: string;
  "data-testid"?: string;
  id?: string;
};

export type ResponsiveValue<T> = T | { base?: T; sm?: T; md?: T; lg?: T; xl?: T; "2xl"?: T };

export type ComponentSize = "sm" | "md" | "lg";

export type ComponentVariant = "primary" | "secondary" | "accent" | "neutral";

export type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: "website" | "article" | "product";
}

