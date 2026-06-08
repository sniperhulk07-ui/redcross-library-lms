/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        redcross: {
          DEFAULT: "#C1121F",
          50: "#FDECEC",
          100: "#FAD1D3",
          200: "#F3A3A6",
          300: "#EA6F74",
          400: "#DB3E45",
          500: "#C1121F",
          600: "#9E0E19",
          700: "#780000",
          800: "#5A0006",
          900: "#3D0004",
        },
        ink: {
          DEFAULT: "#1A1A1A",
          soft: "#3F3F46",
          muted: "#71717A",
        },
        mist: {
          DEFAULT: "#F4F4F5",
          100: "#FAFAFA",
          200: "#F4F4F5",
          300: "#E4E4E7",
          400: "#D4D4D8",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      fontWeight: {
        300: "300",
        400: "400",
        500: "500",
        600: "600",
        700: "700",
        800: "800",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(26,26,26,0.18)",
        cardhover: "0 20px 45px -15px rgba(193,18,31,0.30)",
        soft: "0 4px 16px -6px rgba(26,26,26,0.12)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(193,18,31,0.35)" },
          "70%": { boxShadow: "0 0 0 12px rgba(193,18,31,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(193,18,31,0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "fade-in": "fade-in 0.8s ease-out forwards",
        "scale-in": "scale-in 0.4s ease-out forwards",
        "pulse-ring": "pulse-ring 2s infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};
