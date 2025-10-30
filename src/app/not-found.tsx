import styles from "./not-found.module.scss";
import { Button } from "@tempo-ui/atoms/Button";
import { Text } from "@tempo-ui/atoms/Text";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <Text as="h1" variant="heading" size="4xl" className={styles.heading1}>
          404
        </Text>
        <Text as="h2" variant="heading" size="2xl" className={styles.heading2}>
          Page Not Found
        </Text>
        <Text variant="body" size="lg" className={styles.text}>
          Sorry, the page you are looking for does not exist or has been moved.
        </Text>
        <Link href="/">
          <Button variant="primary">Back to Home</Button>
        </Link>
      </div>
    </div>
  );
}
