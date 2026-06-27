import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0F62FE",
          50: "#EBF2FF",
          100: "#D6E4FF",
          200: "#ADC8FF",
          300: "#84ABFF",
          400: "#5B8EFF",
          500: "#0F62FE",
          600: "#0050E6",
          700: "#003EB5",
          800: "#002D84",
          900: "#001C53",
        },
        secondary: {
          DEFAULT: "#00C2A8",
          50: "#E0FBF8",
          100: "#C0F7F1",
          200: "#80EFE3",
          300: "#40E7D5",
          400: "#00DFC7",
          500: "#00C2A8",
          600: "#009E89",
          700: "#007A6A",
          800: "#00574B",
          900: "#00332D",
        },
        accent: "#4CC9F0",
        dark: "#0B1120",
        success: "#00C853",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "serif"],
        outfit: ["var(--font-outfit)", "sans-serif"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "marquee": "marquee 30s linear infinite",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "spin-slow": "spin 8s linear infinite",
        "bounce-slow": "bounce 3s infinite",
        "gradient": "gradientShift 4s ease infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(15, 98, 254, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(15, 98, 254, 0.6)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #0B1120 0%, #0F1E3D 50%, #0B1120 100%)",
        "card-gradient": "linear-gradient(135deg, rgba(15,98,254,0.1), rgba(0,194,168,0.1))",
        "glow-radial": "radial-gradient(circle at center, rgba(15,98,254,0.15) 0%, transparent 70%)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
