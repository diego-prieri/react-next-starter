import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Button } from "@/atoms/Button/Button";

const meta: Meta<typeof Card> = {
  title: "Molecules/Card",
  component: Card,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A flexible card component that combines Heading and Text atoms. Supports images, titles, descriptions, and footer content.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Title of the card",
    },
    description: {
      control: "text",
      description: "Description or content of the card",
    },
    image: {
      control: "text",
      description: "Image URL to display in the card",
    },
    interactive: {
      control: "boolean",
      description: "Whether the card is interactive (clickable)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: "Card Title",
    description: "This is a card description that provides more context about the card content.",
  },
};

export const WithImage: Story = {
  args: {
    title: "Card with Image",
    description: "A card component that includes an image at the top.",
    image: "https://via.placeholder.com/400x225",
    imageAlt: "Placeholder image",
  },
  parameters: {
    layout: "padded",
  },
};

export const Interactive: Story = {
  args: {
    title: "Interactive Card",
    description: "This card has hover effects and is keyboard accessible.",
    interactive: true,
  },
};

export const WithFooter: Story = {
  args: {
    title: "Card with Footer",
    description: "This card includes footer content.",
    footer: (
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <Button size="sm" variant="primary">Action</Button>
        <Button size="sm" variant="neutral">Cancel</Button>
      </div>
    ),
  },
};

export const WithChildren: Story = {
  args: {
    title: "Card with Custom Content",
    description: "This card contains custom children content.",
    children: (
      <div>
        <p>Additional custom content goes here.</p>
        <ul style={{ marginTop: "1rem", paddingLeft: "1.5rem" }}>
          <li>Feature one</li>
          <li>Feature two</li>
          <li>Feature three</li>
        </ul>
      </div>
    ),
  },
};

