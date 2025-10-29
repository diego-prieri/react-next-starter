"use client";

import styles from "./Footer.module.scss";
import { Text } from "@/atoms/Text/Text";
import { Heading } from "@/atoms/Heading/Heading";

export interface FooterProps {
  /**
   * Footer copyright text
   */
  copyright?: string;
  /**
   * Footer links grouped by section
   */
  links?: Array<{
    title: string;
    items: Array<{ label: string; href: string }>;
  }>;
}

/**
 * Footer component (Organism)
 * 
 * Site footer with links and copyright information.
 * Fully responsive and accessible.
 * 
 * @example
 * ```tsx
 * <Footer
 *   copyright="© 2024 Starter Project"
 *   links={[
 *     {
 *       title: "Company",
 *       items: [
 *         { label: "About", href: "/about" },
 *       ],
 *     },
 *   ]}
 * />
 * ```
 */
export function Footer({ copyright = "© 2024 Starter Project", links = [] }: FooterProps) {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        {links.map((section) => (
          <div key={section.title}>
            <Heading as="h3" size="sm" className={styles.sectionTitle}>
              {section.title}
            </Heading>
            <nav aria-label={`${section.title} links`}>
              <ul className={styles.linkList}>
                {section.items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={styles.footerLink}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        ))}
      </div>
      <div className={styles.copyright}>
        <Text size="sm" color="secondary">
          {copyright}
        </Text>
      </div>
    </footer>
  );
}
