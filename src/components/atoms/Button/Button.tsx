"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import classNames from "classnames";
import styles from "./Button.module.scss";
import { BaseComponentProps, ComponentSize, ComponentVariant } from "@/types";

export interface ButtonProps extends BaseComponentProps, ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual variant of the button
   */
  variant?: ComponentVariant;
  /**
   * Size of the button
   */
  size?: ComponentSize;
  /**
   * Whether the button is in a loading state
   */
  loading?: boolean;
  /**
   * Whether the button should take full width
   */
  fullWidth?: boolean;
  /**
   * Icon to display before the button text
   */
  leftIcon?: React.ReactNode;
  /**
   * Icon to display after the button text
   */
  rightIcon?: React.ReactNode;
}

/**
 * Button component (Atom)
 * 
 * A versatile button component with multiple variants and sizes.
 * Fully accessible with keyboard navigation and focus states.
 * 
 * @example
 * ```tsx
 * <Button variant="primary" size="md" onClick={handleClick}>
 *   Click me
 * </Button>
 * ```
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={classNames(
          styles.button,
          styles[`buttonVariant${variant.charAt(0).toUpperCase() + variant.slice(1)}`],
          styles[`buttonSize${size.charAt(0).toUpperCase() + size.slice(1)}`],
          {
            [styles.buttonFullWidth]: fullWidth,
            [styles.buttonLoading]: loading,
          },
          className
        )}
        disabled={disabled || loading}
        aria-busy={loading}
        aria-disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <span aria-hidden="true">⏳</span>
            <span className={styles.buttonLoadingContent}>{children}</span>
          </>
        ) : (
          <>
            {leftIcon && <span aria-hidden="true">{leftIcon}</span>}
            {children}
            {rightIcon && <span aria-hidden="true">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
