import styles from "./not-found.module.scss";
import { Heading } from "@/atoms/Heading/Heading";
import { Text } from "@/atoms/Text/Text";
import { Button } from "@/atoms/Button/Button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <Heading as="h1" size="6xl" className={styles.heading1}>
          404
        </Heading>
        <Heading as="h2" size="2xl" className={styles.heading2}>
          Page Not Found
        </Heading>
        <Text size="lg" color="secondary" className={styles.text}>
          Sorry, the page you are looking for does not exist or has been moved.
        </Text>
        <Link href="/">
          <Button variant="primary">Back to Home</Button>
        </Link>
      </div>
    </div>
  );
}
