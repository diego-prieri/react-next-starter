"use client";

import { HTMLAttributes, forwardRef } from "react";
import classNames from "classnames";
import styles from "./Heading.module.scss";
import { BaseComponentProps, HeadingLevel } from "@/types";

export interface HeadingProps extends BaseComponentProps, HTMLAttributes<HTMLHeadingElement> {
  /**
   * HTML heading level (h1-h6)
   */
  as?: HeadingLevel;
  /**
   * Visual size of the heading
   */
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl";
  /**
   * Font weight
   */
  weight?: "normal" | "medium" | "semibold" | "bold";
}

/**
 * Heading component (Atom)
 * 
 * A semantic heading component that separates visual styling from HTML heading level.
 * Important for accessibility: use appropriate 'as' prop to maintain heading hierarchy.
 * 
 * @example
 * ```tsx
 * <Heading as="h1" size="4xl">Main Title</Heading>
 * <Heading as="h2" size="2xl">Section Title</Heading>
 * ```
 */
export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      as = "h2",
      size = "xl",
      weight = "bold",
      children,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const Component = as;
    const sizeKey = size.replace("xl", "Xl").replace(/^(\d)xl/, "$1xl");

    return (
      <Component
        ref={ref}
        className={classNames(
          styles.heading,
          styles[`headingSize${sizeKey.charAt(0).toUpperCase() + sizeKey.slice(1)}`],
          className
        )}
        style={{
          fontWeight: `var(--font-weight-${weight})`,
          ...style,
        }}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Heading.displayName = "Heading";
