import type { Meta, StoryObj } from "@storybook/react";
import { Heading } from "./Heading";

const meta: Meta<typeof Heading> = {
  title: "Atoms/Heading",
  component: Heading,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A semantic heading component that separates visual styling from HTML heading level. Important for accessibility.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    as: {
      control: "select",
      options: ["h1", "h2", "h3", "h4", "h5", "h6"],
      description: "HTML heading level",
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl"],
      description: "Visual size of the heading",
    },
    weight: {
      control: "select",
      options: ["normal", "medium", "semibold", "bold"],
      description: "Font weight",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Heading>;

export const Default: Story = {
  args: {
    children: "Heading Text",
  },
};

export const H1: Story = {
  args: {
    as: "h1",
    size: "4xl",
    children: "Main Heading (H1)",
  },
};

export const H2: Story = {
  args: {
    as: "h2",
    size: "3xl",
    children: "Section Heading (H2)",
  },
};

export const H3: Story = {
  args: {
    as: "h3",
    size: "2xl",
    children: "Subsection Heading (H3)",
  },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Heading as="h1" size="6xl">Size 6xl</Heading>
      <Heading as="h1" size="5xl">Size 5xl</Heading>
      <Heading as="h1" size="4xl">Size 4xl</Heading>
      <Heading as="h2" size="3xl">Size 3xl</Heading>
      <Heading as="h2" size="2xl">Size 2xl</Heading>
      <Heading as="h3" size="xl">Size xl</Heading>
      <Heading as="h4" size="lg">Size lg</Heading>
      <Heading as="h5" size="md">Size md</Heading>
      <Heading as="h6" size="sm">Size sm</Heading>
    </div>
  ),
};

