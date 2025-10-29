import { render, screen } from "@testing-library/react";
import { Card } from "./Card";

describe("Card", () => {
  it("renders correctly with title and description", () => {
    render(<Card title="Test Title" description="Test Description" />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("Test Description")).toBeInTheDocument();
  });

  it("renders image when provided", () => {
    render(
      <Card
        title="Test"
        description="Test"
        image="/test.jpg"
        imageAlt="Test image"
      />
    );
    const img = screen.getByAltText("Test image");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/test.jpg");
  });

  it("renders footer when provided", () => {
    render(<Card title="Test" footer={<div>Footer content</div>} />);
    expect(screen.getByText("Footer content")).toBeInTheDocument();
  });

  it("renders children when provided", () => {
    render(<Card title="Test">Custom content</Card>);
    expect(screen.getByText("Custom content")).toBeInTheDocument();
  });

  it("is keyboard accessible when interactive", () => {
    render(<Card title="Test" interactive />);
    const card = screen.getByRole("button");
    expect(card).toHaveAttribute("tabIndex", "0");
  });
});

