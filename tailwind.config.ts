import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F5F0",
        surface: "#FFFDF9",
        raised: "#ECEAE2",
        ink: {
          DEFAULT: "#1B303A",
          secondary: "#3B5561",
          muted: "#5E7480",
        },
        line: {
          DEFAULT: "rgba(27, 48, 58, 0.14)",
          strong: "rgba(27, 48, 58, 0.28)",
        },
        signal: {
          DEFAULT: "#2B6F7A",
          hover: "#215962",
          soft: "#E4F0F2",
          border: "rgba(43, 111, 122, 0.34)",
        },
        positive: {
          DEFAULT: "#3F6F58",
          soft: "#E5EFEA",
          border: "rgba(63, 111, 88, 0.34)",
        },
        caution: {
          DEFAULT: "#9A6316",
          soft: "#F9EFE0",
          border: "rgba(154, 99, 22, 0.36)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "-apple-system", "sans-serif"],
        // Nomor tiket dan nominal memakai huruf body dengan angka tabular.
        mono: ["var(--font-body)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        md: "6px",
        lg: "8px",
        xl: "12px",
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(27, 48, 58, 0.05)",
        float: "0 4px 14px rgba(27, 48, 58, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
