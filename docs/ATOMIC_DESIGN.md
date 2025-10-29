# Atomic Design Guide

This guide explains how to structure and create components following Atomic Design principles in this project.

## 🧬 What is Atomic Design?

Atomic Design is a design methodology that breaks interfaces into smaller, reusable components, organized into five levels:

1. **Atoms** - Basic, indivisible components
2. **Molecules** - Simple combinations of atoms
3. **Organisms** - Complex combinations of molecules and atoms
4. **Templates** - Page structures without real content
5. **Pages** - Specific instances of templates with real content

## 📁 Folder Structure

```
src/components/
├── atoms/           # Atomic components
│   ├── Button/
│   ├── Heading/
│   └── Text/
├── molecules/       # Molecular components
│   ├── Card/
│   └── Input/
├── organisms/       # Organism components
│   ├── Header/
│   └── Footer/
├── templates/       # Page templates
│   └── BaseLayout/
└── pages/           # Page components
    └── HomePage/
```

## 🔬 Atoms

Atoms are the most basic, indivisible components. They should not depend on other components in the system.

### Atom Examples
- `Button` - Basic button
- `Heading` - Headings
- `Text` - Text
- `Input` - Input field
- `Icon` - Icons
- `Label` - Labels

### Characteristics
- ✅ Independent and reusable
- ✅ Don't depend on other components
- ✅ Highly configurable with props
- ✅ Small and specialized

### Example: Create an Atom

```typescript
// src/components/atoms/Badge/Badge.tsx
"use client";

import { forwardRef } from "react";
import { css, cx } from "../../../styled-system/css";
import { BaseComponentProps } from "@/types";

export interface BadgeProps extends BaseComponentProps {
  variant?: "success" | "error" | "warning" | "info";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = "info", size = "md", children, className, ...props }, ref) => {
    const badgeStyles = css({
      display: "inline-flex",
      alignItems: "center",
      borderRadius: "full",
      fontWeight: "medium",
      variants: {
        variant: {
          success: { bg: "success.100", color: "success.700" },
          error: { bg: "error.100", color: "error.700" },
          warning: { bg: "warning.100", color: "warning.700" },
          info: { bg: "info.100", color: "info.700" },
        },
        size: {
          sm: { fontSize: "xs", padding: "1 2" },
          md: { fontSize: "sm", padding: "2 3" },
          lg: { fontSize: "base", padding: "3 4" },
        },
      },
    });

    return (
      <span ref={ref} className={cx(badgeStyles, className)} {...props}>
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";
```

## 🧪 Molecules

Molecules combine atoms to form more complex but still relatively simple components.

### Molecule Examples
- `Card` - Combines Heading + Text + Button
- `InputField` - Combines Label + Input + Error
- `SearchBar` - Combines Input + Button
- `NavigationItem` - Combines Link + Icon

### Characteristics
- ✅ Combine multiple atoms
- ✅ Have a specific function
- ✅ May include basic logic
- ✅ Reusable in different contexts

### Example: Create a Molecule

```typescript
// src/components/molecules/SearchBar/SearchBar.tsx
"use client";

import { forwardRef } from "react";
import { css } from "../../../styled-system/css";
import { Input } from "@/atoms/Input/Input";
import { Button } from "@/atoms/Button/Button";

export interface SearchBarProps {
  placeholder?: string;
  onSearch: (value: string) => void;
}

export const SearchBar = forwardRef<HTMLDivElement, SearchBarProps>(
  ({ placeholder = "Search...", onSearch }, ref) => {
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const formData = new FormData(e.target as HTMLFormElement);
      onSearch(formData.get("search") as string);
    };

    return (
      <form ref={ref} onSubmit={handleSubmit} className={css({ display: "flex", gap: "2" })}>
        <Input name="search" placeholder={placeholder} />
        <Button type="submit">Search</Button>
      </form>
    );
  }
);

SearchBar.displayName = "SearchBar";
```

## 🦠 Organisms

Organisms combine molecules and atoms to form complex sections of the interface.

### Organism Examples
- `Header` - Combines Logo + Navigation + SearchBar + UserMenu
- `Footer` - Combines Links + SocialMedia + Copyright
- `ProductCard` - Combines Image + Title + Price + AddToCart
- `Form` - Combines multiple InputField + Submit Button

### Characteristics
- ✅ Combine multiple molecules and atoms
- ✅ Represent complex UI sections
- ✅ May have state and complex logic
- ✅ Generally context-specific

### Example: Create an Organism

```typescript
// src/components/organisms/ProductCard/ProductCard.tsx
"use client";

import { css } from "../../../styled-system/css";
import { Card } from "@/molecules/Card/Card";
import { Button } from "@/atoms/Button/Button";
import { Heading } from "@/atoms/Heading/Heading";
import { Text } from "@/atoms/Text/Text";

export interface ProductCardProps {
  title: string;
  price: number;
  image: string;
  description?: string;
  onAddToCart: () => void;
}

export function ProductCard({
  title,
  price,
  image,
  description,
  onAddToCart,
}: ProductCardProps) {
  return (
    <Card
      image={image}
      imageAlt={title}
      footer={
        <div className={css({ display: "flex", justifyContent: "space-between", alignItems: "center" })}>
          <Text size="xl" weight="bold">
            ${price}
          </Text>
          <Button onClick={onAddToCart}>Add to Cart</Button>
        </div>
      }
    >
      <Heading as="h3" size="lg">
        {title}
      </Heading>
      {description && (
        <Text size="sm" color="secondary">
          {description}
        </Text>
      )}
    </Card>
  );
}
```

## 📄 Templates

Templates define the structure of a page without specific content. They are the "skeleton" of the page.

### Template Examples
- `BaseLayout` - Header + Main + Footer
- `DashboardLayout` - Sidebar + Header + Content
- `AuthLayout` - Centered form layout

### Characteristics
- ✅ Define structure, not content
- ✅ Include main organisms
- ✅ Configurable with slots/children
- ✅ Reusable for multiple pages

### Example: Create a Template

```typescript
// src/components/templates/BaseLayout/BaseLayout.tsx
import { Header } from "@/organisms/Header/Header";
import { Footer } from "@/organisms/Footer/Footer";
import { css } from "../../../styled-system/css";

export interface BaseLayoutProps {
  children: React.ReactNode;
}

export function BaseLayout({ children }: BaseLayoutProps) {
  return (
    <div className={css({ display: "flex", flexDirection: "column", minHeight: "100vh" })}>
      <Header />
      <main className={css({ flex: 1 })}>{children}</main>
      <Footer />
    </div>
  );
}
```

## 📃 Pages

Pages are specific instances of templates with real content.

### Page Examples
- `HomePage` - Home page
- `ProductPage` - Product page
- `AboutPage` - About us page

### Characteristics
- ✅ Use specific templates
- ✅ Contain real content
- ✅ May include data logic
- ✅ Generally connected to routes

### Example: Create a Page

```typescript
// src/components/pages/HomePage/HomePage.tsx
import { BaseLayout } from "@/templates/BaseLayout/BaseLayout";
import { ProductCard } from "@/organisms/ProductCard/ProductCard";

export function HomePage() {
  const products = [
    { id: 1, title: "Product 1", price: 29.99, image: "/product1.jpg" },
    { id: 2, title: "Product 2", price: 39.99, image: "/product2.jpg" },
  ];

  return (
    <BaseLayout>
      <section>
        <h1>Featured Products</h1>
        <div>
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>
    </BaseLayout>
  );
}
```

## 🎯 Best Practices

### 1. Start from the Bottom
Create the atoms you need first, then molecules, and so on.

### 2. One Component, One Responsibility
Each component should have a clear, well-defined responsibility.

### 3. Typed Props
Use TypeScript to define props clearly.

### 4. Documentation
Include JSDoc and Storybook stories for each component.

### 5. Tests
Write tests for components, especially for complex logic.

### 6. Accessibility
Ensure all components are accessible from the start.

### 7. Reusability vs Specificity
Find the balance between reusability and context specificity.

## 🔍 Where does each component go?

### Is it an Atom?
- ✅ Is it the most basic component possible?
- ✅ Doesn't it depend on other system components?
- ✅ Can it be used in multiple contexts?

### Is it a Molecule?
- ✅ Does it combine 2-5 atoms?
- ✅ Does it have a specific but simple function?
- ✅ Can it be reused in different organisms?

### Is it an Organism?
- ✅ Does it combine multiple molecules/atoms?
- ✅ Does it represent a complex UI section?
- ✅ Does it have state logic?

### Is it a Template?
- ✅ Does it define a page structure?
- ✅ Doesn't it contain specific content?
- ✅ Can it be used for multiple pages?

### Is it a Page?
- ✅ Is it a specific instance with real content?
- ✅ Is it connected to a route?
- ✅ Does it use a specific template?

## 🚀 Recommended Workflow

1. **Design** - Identify necessary components
2. **Planning** - Decide what level each component belongs to
3. **Implementation** - Start from atoms upward
4. **Testing** - Test each component in isolation
5. **Documentation** - Document in Storybook
6. **Integration** - Combine into templates and pages

---

This structure will help you maintain organized, scalable, and easy-to-maintain code.
