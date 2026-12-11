import type { Config } from "tailwindcss";

/**
 * Design tokens taken 1:1 from DESIGN.md (bmw.com system).
 * Radius is 0 everywhere except circular icon buttons; no shadows.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "16px", md: "24px", lg: "32px" },
      screens: { "2xl": "1440px" },
    },
    extend: {
      colors: {
        primary: { DEFAULT: "#1c69d4", active: "#0653b6", disabled: "#d6d6d6" },
        ink: "#262626",
        body: { DEFAULT: "#3c3c3c", strong: "#1a1a1a" },
        muted: { DEFAULT: "#6b6b6b", soft: "#9a9a9a" },
        hairline: { DEFAULT: "#e6e6e6", strong: "#cccccc" },
        canvas: "#ffffff",
        surface: {
          soft: "#f7f7f7",
          card: "#fafafa",
          strong: "#ebebeb",
          dark: "#1a2129",
          "dark-elevated": "#262e38",
        },
        "on-dark": { DEFAULT: "#ffffff", soft: "#bbbbbb" },
        success: "#22c55e",
        warning: "#f59e0b",
        error: "#dc2626",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      fontWeight: { light: "300", normal: "400", bold: "700" },
      fontSize: {
        "display-xl": ["64px", { lineHeight: "1.05", fontWeight: "700" }],
        "display-lg": ["48px", { lineHeight: "1.1", fontWeight: "700" }],
        "display-md": ["32px", { lineHeight: "1.15", fontWeight: "700" }],
        "display-sm": ["24px", { lineHeight: "1.25", fontWeight: "700" }],
        "title-lg": ["20px", { lineHeight: "1.3", fontWeight: "700" }],
        "title-md": ["18px", { lineHeight: "1.4", fontWeight: "700" }],
        "title-sm": ["16px", { lineHeight: "1.4", fontWeight: "700" }],
        "body-md": ["16px", { lineHeight: "1.55", fontWeight: "300" }],
        "body-sm": ["14px", { lineHeight: "1.55", fontWeight: "300" }],
        caption: ["12px", { lineHeight: "1.4", letterSpacing: "0.5px", fontWeight: "400" }],
        label: ["13px", { lineHeight: "1.3", letterSpacing: "1.5px", fontWeight: "700" }],
        button: ["14px", { lineHeight: "1", letterSpacing: "0.5px", fontWeight: "700" }],
        nav: ["14px", { lineHeight: "1.4", letterSpacing: "0.3px", fontWeight: "400" }],
      },
      spacing: {
        xxs: "4px",
        xs: "8px",
        sm: "12px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        xxl: "48px",
        section: "80px",
      },
      borderRadius: {
        none: "0px",
        xs: "2px",
        sm: "4px",
        md: "8px",
        lg: "12px",
        DEFAULT: "0px",
        full: "9999px",
      },
      maxWidth: { content: "1440px" },
      boxShadow: { none: "none" },
      keyframes: {
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "slide-up": { from: { transform: "translateY(100%)" }, to: { transform: "translateY(0)" } },
        "slide-left": { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
        pulse: { "50%": { opacity: "0.5" } },
      },
      animation: {
        "fade-in": "fade-in 150ms ease-out",
        "slide-up": "slide-up 200ms ease-out",
        "slide-left": "slide-left 200ms ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
