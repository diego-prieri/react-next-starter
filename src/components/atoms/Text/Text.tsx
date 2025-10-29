"use client";

import { forwardRef } from "react";
import classNames from "classnames";
import styles from "./Text.module.scss";
import { BaseComponentProps } from "@/types";

export interface TextProps extends BaseComponentProps {
  /**
   * HTML element to render (p, span, div, etc.)
   */
  as?: "p" | "span" | "div" | "label" | "strong" | "em";
  /**
   * Visual size of the text
   */
  size?: "xs" | "sm" | "base" | "lg" | "xl";
  /**
   * Font weight
   */
  weight?: "normal" | "medium" | "semibold" | "bold";
  /**
   * Text color variant
   */
  color?: "primary" | "secondary" | "tertiary" | "inverse";
  /**
   * Text alignment
   */
  align?: "left" | "center" | "right" | "justify";
  /**
   * Children elements
   */
  children?: React.ReactNode;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Inline styles
   */
  style?: React.CSSProperties;
}

/**
 * Text component (Atom)
 * 
 * A flexible text component for consistent typography across the application.
 * Supports semantic HTML elements while allowing visual customization.
 * 
 * @example
 * ```tsx
 * <Text size="lg" color="secondary">
 *   This is some text
 * </Text>
 * ```
 */
export const Text = forwardRef<HTMLElement, TextProps>(
  (
    {
      as: Component = "p",
      size = "base",
      weight = "normal",
      color = "primary",
      align,
      children,
      className,
      style,
      ...props
    },
    ref
  ) => {
    return (
      <Component
        ref={ref as any}
        className={classNames(
          styles.text,
          styles[`textSize${size.charAt(0).toUpperCase() + size.slice(1)}`],
          styles[`textColor${color.charAt(0).toUpperCase() + color.slice(1)}`],
          className
        )}
        style={{
          fontWeight: `var(--font-weight-${weight})`,
          textAlign: align,
          ...style,
        }}
        {...(props as any)}
      >
        {children}
      </Component>
    );
  }
);

Text.displayName = "Text";
