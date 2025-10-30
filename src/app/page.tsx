import styles from "./page.module.scss";
import { Button } from "@tempo-ui/atoms/Button";
import { Text } from "@tempo-ui/atoms/Text";
import { Card } from "@tempo-ui/molecules/Card";
import { Header } from "@tempo-ui/organisms/Header";

export default function HomePage() {
  return (
    <>
      <Header 
        logo="Starter Project"
        navigation={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Contact", href: "/contact" }
        ]}
        actions={
          <div className={styles.buttonsContainer}>
            <Button variant="primary">Get Started</Button>
            <Button variant="secondary">Documentation</Button>
          </div>
        }
      />
      <main>
        <section className={styles.heroSection}>
          <Text as="h1" variant="heading" size="4xl" className={styles.headingContainer}>
            Welcome to Starter Project
          </Text>
          <Text variant="body" size="xl" className={styles.textContainer}>
            A production-ready starter with Next.js, Atomic Design and Tempo UI
          </Text>
          <div className={styles.buttonsContainer}>
            <Button variant="primary">Get Started</Button>
            <Button variant="secondary">Documentation</Button>
          </div>
        </section>

        <section className={styles.featuresSection}>
          <Text as="h2" variant="heading" size="3xl" className={styles.featuresHeading}>
            Features
          </Text>
          <div className={styles.featuresGrid}>
            <Card
              title="Atomic Design"
              subtitle="Organized component structure following Atomic Design principles"
            >
              <Text variant="body" size="sm">
                Learn more about our component architecture
              </Text>
            </Card>
            <Card
              title="WCAG 2.1 AA Accessibility"
              subtitle="All components meet the strictest accessibility standards"
            >
              <Text variant="body" size="sm">
                Built with accessibility in mind
              </Text>
            </Card>
            <Card
              title="Tempo UI Library"
              subtitle="Modern component library with design tokens and theming"
            >
              <Text variant="body" size="sm">
                Customizable design system
              </Text>
            </Card>
          </div>
        </section>
      </main>
    </>
  );
}
