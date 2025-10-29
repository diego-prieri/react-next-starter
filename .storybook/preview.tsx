import type { Preview } from "@storybook/react";
import "../src/styles/globals.css";
import { defaultTheme } from "../src/theme/theme.config";

// Import PandaCSS generated styles
// This will be available after running panda codegen
try {
  require("../styled-system/css");
} catch (e) {
  // PandaCSS styles not yet generated
  console.warn("PandaCSS styles not yet generated. Run 'panda codegen' first.");
}

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    a11y: {
      config: {
        rules: [
          {
            id: "color-contrast",
            enabled: true,
          },
          {
            id: "keyboard-navigation",
            enabled: true,
          },
        ],
      },
    },
    backgrounds: {
      default: "light",
      values: [
        {
          name: "light",
          value: "#ffffff",
        },
        {
          name: "dark",
          value: "#111827",
        },
      ],
    },
    viewport: {
      viewports: {
        mobile: {
          name: "Mobile",
          styles: {
            width: "375px",
            height: "667px",
          },
        },
        tablet: {
          name: "Tablet",
          styles: {
            width: "768px",
            height: "1024px",
          },
        },
        desktop: {
          name: "Desktop",
          styles: {
            width: "1280px",
            height: "800px",
          },
        },
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: "2rem", fontFamily: defaultTheme.typography.body }}>
        <Story />
      </div>
    ),
  ],
};

export default preview;

