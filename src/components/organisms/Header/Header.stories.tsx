import type { Meta, StoryObj } from "@storybook/react";
import { Header } from "./Header";

const meta: Meta<typeof Header> = {
  title: "Organisms/Header",
  component: Header,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Site header with navigation and branding. Fully responsive with mobile menu support.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    brand: {
      control: "text",
      description: "Site logo or brand name",
    },
    navItems: {
      control: "object",
      description: "Navigation items",
    },
    ctaText: {
      control: "text",
      description: "Call to action button text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Header>;

export const Default: Story = {
  args: {
    brand: "Starter Project",
    navItems: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Contact", href: "/contact" },
    ],
    ctaText: "Get Started",
  },
};

export const Minimal: Story = {
  args: {
    brand: "Brand",
  },
};

export const WithCTA: Story = {
  args: {
    brand: "Starter Project",
    navItems: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
    ],
    ctaText: "Contact Us",
  },
};

