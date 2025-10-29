import type { Meta, StoryObj } from "@storybook/react";
import { Footer } from "./Footer";

const meta: Meta<typeof Footer> = {
  title: "Organisms/Footer",
  component: Footer,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "Site footer with links and copyright information. Fully responsive and accessible.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    copyright: {
      control: "text",
      description: "Footer copyright text",
    },
    links: {
      control: "object",
      description: "Footer links grouped by section",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const Default: Story = {
  args: {
    copyright: "© 2024 Starter Project. All rights reserved.",
    links: [
      {
        title: "Product",
        items: [
          { label: "Features", href: "/features" },
          { label: "Pricing", href: "/pricing" },
          { label: "Documentation", href: "/docs" },
        ],
      },
      {
        title: "Company",
        items: [
          { label: "About us", href: "/about" },
          { label: "Blog", href: "/blog" },
          { label: "Careers", href: "/careers" },
        ],
      },
      {
        title: "Support",
        items: [
          { label: "Help Center", href: "/help" },
          { label: "Contact", href: "/contact" },
          { label: "Status", href: "/status" },
        ],
      },
    ],
  },
};

export const Minimal: Story = {
  args: {
    copyright: "© 2024 Starter Project",
  },
};

