/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "hsl(220 15% 98%)",
        accent: "hsl(120 70% 45%)",
        border: "hsl(220 15% 85%)",
        primary: "hsl(240 85% 50%)",
        surface: "hsl(0 0% 100%)",
        textPrimary: "hsl(220 15% 20%)",
        textSecondary: "hsl(220 15% 40%)",
      },
      borderRadius: {
        lg: "16px",
        md: "12px",
        sm: "6px",
        xl: "24px",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        xxl: "32px",
      },
      boxShadow: {
        card: "0 4px 16px hsla(220 15% 0% / 0.08)",
        modal: "0 10px 40px hsla(220 15% 0% / 0.12)",
      },
      animation: {
        "fade-in": "fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)",
        "slide-up": "slideUp 0.4s cubic-bezier(0.22,1,0.36,1)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
}