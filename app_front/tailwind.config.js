/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        "20min": {
          sapphire: "#0D2880",
          night: "#07184D",
          white: "#FFFFFF",
          pink: "#DB009D",
          purple: "#7133ff",
        },
        content: {
          primary: "#202020",
          secondary: "#4c4c4c",
          divider: "#e8e8e8",
          outline: "#a3a3a3",
        },
        surface: {
          bg: "#f9f9f9",
          nav: "#fffefc",
        },
        buttons: {
          primary: "#2659ff",
        },
      },
      spacing: {
        "size-0": "4px",
        "size-1": "8px",
        "size-2": "12px",
        "size-3": "16px",
        "size-4": "24px",
      },
      borderRadius: {
        xs: "8px",
        s: "8px",
        round: "360px",
      },
      fontSize: {
        sm: "14px",
        base: "16px",
        lg: "18px",
        xl: "20px",
        "2xl": "36px",
      },
      // Matter (brand typeface) as five explicit weight families, so each type
      // role selects its exact weight. Family names match the keys loaded via
      // expo-font in src/app/_layout.tsx.
      fontFamily: {
        matter: ["Matter-Regular"],
        "matter-medium": ["Matter-Medium"],
        "matter-semibold": ["Matter-SemiBold"],
        "matter-bold": ["Matter-Bold"],
        "matter-light": ["Matter-Light"],
      },
    },
  },
  plugins: [],
};
