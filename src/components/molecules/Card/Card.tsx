"use client";

import { HTMLAttributes, forwardRef } from "react";
import classNames from "classnames";
import styles from "./Card.module.scss";
import { Heading } from "@/atoms/Heading/Heading";
import { Text } from "@/atoms/Text/Text";
import { BaseComponentProps } from "@/types";

export interface CardProps extends BaseComponentProps, HTMLAttributes<HTMLDivElement> {
  /**
   * Title of the card
   */
  title?: string;
  /**
   * Description or content of the card
   */
  description?: string;
  /**
   * Image URL to display in the card
   */
  image?: string;
  /**
   * Alternative text for the image
   */
  imageAlt?: string;
  /**
   * Footer content
   */
  footer?: React.ReactNode;
  /**
   * Whether the card is interactive (clickable)
   */
  interactive?: boolean;
}

/**
 * Card component (Molecule)
 * 
 * A flexible card component that combines Heading and Text atoms.
 * Supports images, titles, descriptions, and footer content.
 * Fully accessible with proper semantic HTML.
 * 
 * @example
 * ```tsx
 * <Card
 *   title="Card Title"
 *   description="Card description text"
 *   image="/image.jpg"
 *   imageAlt="Description"
 * />
 * ```
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      title,
      description,
      image,
      imageAlt,
      footer,
      interactive = false,
      children,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={classNames(
          styles.card,
          {
            [styles.cardInteractive]: interactive,
          },
          className
        )}
        role={interactive ? "button" : undefined}
        tabIndex={interactive ? 0 : undefined}
        {...props}
      >
        {image && (
          <div className={styles.cardImageContainer}>
            <img
              src={image}
              alt={imageAlt || title || ""}
              className={styles.cardImage}
            />
          </div>
        )}
        {(title || description || children) && (
          <div className={styles.cardContent}>
            {title && (
              <Heading as="h3" size="lg" style={{ marginBottom: "var(--spacing-2)" }}>
                {title}
              </Heading>
            )}
            {description && (
              <Text size="base" color="secondary" style={{ marginBottom: children ? "var(--spacing-4)" : "0" }}>
                {description}
              </Text>
            )}
            {children}
          </div>
        )}
        {footer && (
          <div className={styles.cardFooter}>
            {footer}
          </div>
        )}
      </div>
    );
  }
);

Card.displayName = "Card";
