import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury sage green palette
        primary: {
          50: '#f6f7f4',
          100: '#e8ebe3',
          200: '#d1d7c7',
          300: '#b0baa1',
          400: '#8f9d7b',
          500: '#74825f',
          600: '#5c674a',
          700: '#4a523c',
          800: '#3d4332',
          900: '#34382b',
        },
        // Warm beige/cream palette
        accent: {
          50: '#fdfcfb',
          100: '#faf8f5',
          200: '#f4f0ea',
          300: '#ebe5db',
          400: '#ddd4c5',
          500: '#c9bca8',
          600: '#b4a390',
          700: '#968776',
          800: '#7a6f61',
          900: '#645b4f',
        },
        // Warm stone grays
        neutral: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
        },
        // Special colors
        gold: '#c9a961',
        darkGreen: '#2d4a3e',
        softWhite: '#fdfcfb',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Lora"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      fontSize: {
        '7xl': '4.5rem',
        '8xl': '6rem',
      },
      spacing: {
        '5xl': '8rem',
        '6xl': '12rem',
        '7xl': '16rem',
      },
      borderRadius: {
        '2xl': '2.5rem',
        '3xl': '3rem',
        '4xl': '4rem',
      },
      boxShadow: {
        soft: '0 8px 32px rgba(116, 130, 95, 0.12)',
        glow: '0 0 32px rgba(201, 169, 97, 0.15)',
        '2xl': '0 24px 64px -12px rgba(0, 0, 0, 0.15)',
      },
    },
  },
  plugins: [],
};

export default config;
