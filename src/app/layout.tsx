import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.scss";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "Starter Project",
    template: "%s | Starter Project",
  },
  description: "A production-ready Next.js starter with Atomic Design, CSS Modules (SCSS), and full accessibility support",
  keywords: ["Next.js", "React", "TypeScript", "CSS Modules", "SCSS", "Accessibility"],
  authors: [{ name: "Starter Project" }],
  creator: "Starter Project",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://url.com",
    siteName: "Starter Project",
    title: "Starter Project",
    description: "A production-ready Next.js starter with Atomic Design, PandaCSS, and full accessibility support",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Starter Project",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Starter Project",
    description: "A production-ready Next.js starter with Atomic Design, PandaCSS, and full accessibility support",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}

