/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        royal: {
          50: "#f4fbf7",
          100: "#eef9f2",
          200: "#d5efe1",
          300: "#e2e8f0",
          400: "#94a3b8",
          500: "#22c55e",
          600: "#16a34a",
          700: "#1e4e36",
          800: "#0d3523",
          850: "#08281a",
          900: "#052015",
          950: "#02120a"
        },
        accent: {
          DEFAULT: "#D4AF37",
          hover: "#AA8C2C",
          light: "#F5E0a3",
          muted: "#B3922D"
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Playfair Display", "serif"]
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 3s infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shine: "shine 4s linear infinite",
        "fade-in": "fadeIn 0.5s ease-out forwards"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" }
        },
        shine: {
          to: { backgroundPosition: "200% center" }
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: []
};

