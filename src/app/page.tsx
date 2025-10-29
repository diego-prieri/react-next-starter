import styles from "./page.module.scss";
import { Button } from "@/atoms/Button/Button";
import { Heading } from "@/atoms/Heading/Heading";
import { Text } from "@/atoms/Text/Text";
import { Card } from "@/molecules/Card/Card";
import { Header } from "@/organisms/Header/Header";
import { Footer } from "@/organisms/Footer/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className={styles.heroSection}>
          <Heading as="h1" size="4xl" className={styles.headingContainer}>
            Welcome to Starter Project
          </Heading>
          <Text size="xl" color="secondary" className={styles.textContainer}>
            A production-ready starter with Next.js, Atomic Design and CSS Modules
          </Text>
          <div className={styles.buttonsContainer}>
            <Button variant="primary">Get Started</Button>
            <Button variant="secondary">Documentation</Button>
          </div>
        </section>

        <section className={styles.featuresSection}>
          <Heading as="h2" size="3xl" className={styles.featuresHeading}>
            Features
          </Heading>
          <div className={styles.featuresGrid}>
            <Card
              title="Atomic Design"
              description="Organized component structure following Atomic Design principles"
            />
            <Card
              title="WCAG 2.1 AA Accessibility"
              description="All components meet the strictest accessibility standards"
            />
            <Card
              title="White-Label"
              description="Easy customization of colors and typography through configuration"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
