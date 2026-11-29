/**
 * Design Tokens - Premium Luxury Real Estate
 * 
 * Inspired by high-end property showcases with organic shapes,
 * elegant typography, and sophisticated earth tones.
 */

export const designTokens = {
  colors: {
    // Primary: Sophisticated sage green (nature, premium, trust)
    primary: {
      50: '#f6f7f4',
      100: '#e8ebe3',
      200: '#d1d7c7',
      300: '#b0baa1',
      400: '#8f9d7b',
      500: '#74825f', // Main sage
      600: '#5c674a',
      700: '#4a523c',
      800: '#3d4332',
      900: '#34382b',
    },
    
    // Accent: Warm beige/cream (luxury, warmth, elegance)
    accent: {
      50: '#fdfcfb',
      100: '#faf8f5',
      200: '#f4f0ea',
      300: '#ebe5db',
      400: '#ddd4c5',
      500: '#c9bca8', // Main cream
      600: '#b4a390',
      700: '#968776',
      800: '#7a6f61',
      900: '#645b4f',
    },
    
    // Neutral: Warm stone grays with subtle warmth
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
    
    // Additional luxury colors
    gold: '#c9a961',      // Luxury accent
    darkGreen: '#2d4a3e', // Deep forest green
    softWhite: '#fdfcfb', // Off-white backgrounds
    
    // Semantic colors (subtle, premium)
    success: '#6b9f7f',
    warning: '#d4a574',
    error: '#c17567',
    info: '#7a9fb8',
  },

  typography: {
    fonts: {
      serif: "'Playfair Display', 'Lora', 'Georgia', serif", // Premium headings
      sans: "'Inter', 'system-ui', sans-serif", // Clean body text
    },
    sizes: {
      xs: '0.75rem',      // 12px
      sm: '0.875rem',     // 14px
      base: '1rem',       // 16px
      lg: '1.125rem',     // 18px
      xl: '1.25rem',      // 20px
      '2xl': '1.5rem',    // 24px
      '3xl': '1.875rem',  // 30px
      '4xl': '2.25rem',   // 36px
      '5xl': '3rem',      // 48px
      '6xl': '3.75rem',   // 60px
      '7xl': '4.5rem',    // 72px
      '8xl': '6rem',      // 96px
    },
    lineHeights: {
      tight: 1.1,
      snug: 1.3,
      normal: 1.5,
      relaxed: 1.75,
      loose: 2,
    },
  },

  spacing: {
    xs: '0.25rem',    // 4px
    sm: '0.5rem',     // 8px
    md: '1rem',       // 16px
    lg: '1.5rem',     // 24px
    xl: '2rem',       // 32px
    '2xl': '3rem',    // 48px
    '3xl': '4rem',    // 64px
    '4xl': '6rem',    // 96px
    '5xl': '8rem',    // 128px
    '6xl': '12rem',   // 192px
    '7xl': '16rem',   // 256px
  },

  borderRadius: {
    none: '0',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '2.5rem',
    '3xl': '3rem',
    '4xl': '4rem',
    full: '9999px',
  },

  shadows: {
    sm: '0 2px 8px 0 rgba(0, 0, 0, 0.04)',
    md: '0 4px 16px -2px rgba(0, 0, 0, 0.08)',
    lg: '0 8px 32px -4px rgba(0, 0, 0, 0.1)',
    xl: '0 16px 48px -8px rgba(0, 0, 0, 0.12)',
    '2xl': '0 24px 64px -12px rgba(0, 0, 0, 0.15)',
    soft: '0 8px 32px rgba(116, 130, 95, 0.12)',
    glow: '0 0 32px rgba(201, 169, 97, 0.15)',
  },

  breakpoints: {
    xs: '360px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
} as const;
