/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        ink: {
          primary: "#111827",
          secondary: "#5B6472",
        },
        line: {
          subtle: "#E5E7EB",
          control: "#8A94A3",
        },
        teal: {
          brand: "#0F766E",
          brandDark: "#0B5F58",
          brandLight: "#168A99",
          tint: "#E3F3F0",
        },
        risk: {
          red: "#B42318",
        },
      },
      borderRadius: {
        card: "12px",
      },
    },
  },
  plugins: [],
};
