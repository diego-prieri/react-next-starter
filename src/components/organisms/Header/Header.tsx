"use client";

import { useState } from "react";
import classNames from "classnames";
import styles from "./Header.module.scss";
import { Button } from "@/atoms/Button/Button";
import { Heading } from "@/atoms/Heading/Heading";
import { ariaLabels } from "@/utils/accessibility";

export interface HeaderProps {
  /**
   * Site logo or brand name
   */
  brand?: string;
  /**
   * Navigation items
   */
  navItems?: Array<{ label: string; href: string }>;
  /**
   * Call to action button text
   */
  ctaText?: string;
  /**
   * Call to action button action
   */
  onCtaClick?: () => void;
}

/**
 * Header component (Organism)
 * 
 * Site header with navigation and branding.
 * Fully responsive with mobile menu support.
 * Accessible with proper ARIA labels and keyboard navigation.
 * 
 * @example
 * ```tsx
 * <Header
 *   brand="Starter Project"
 *   navItems={[
 *     { label: "Home", href: "/" },
 *     { label: "About", href: "/about" },
 *   ]}
 *   ctaText="Contact"
 * />
 * ```
 */
export function Header({
  brand = "Starter Project",
  navItems = [],
  ctaText,
  onCtaClick,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={styles.header} role="banner">
      <Heading as="h1" size="xl" className={styles.brand}>
        {brand}
      </Heading>

      <nav
        className={classNames(styles.nav, {
          [styles.navOpen]: isMenuOpen,
          [styles.navClosed]: !isMenuOpen,
        })}
        role="navigation"
        aria-label="Main navigation"
        id="main-navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={styles.navLink}
          >
            {item.label}
          </a>
        ))}
        {ctaText && (
          <Button variant="primary" size="sm" onClick={onCtaClick}>
            {ctaText}
          </Button>
        )}
      </nav>

      <button
        onClick={toggleMenu}
        aria-label={isMenuOpen ? ariaLabels.closeMenu : ariaLabels.openMenu}
        aria-expanded={isMenuOpen}
        aria-controls="main-navigation"
        className={styles.menuButton}
      >
        <span aria-hidden="true">{isMenuOpen ? "✕" : "☰"}</span>
      </button>
    </header>
  );
}
