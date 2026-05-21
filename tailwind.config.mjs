/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#005691',    // Main Blue
        secondary: '#004A7C',
        accent: '#25D366',     // WhatsApp
        dark: '#0f172a',       // Slate 900 for borders/text
        paper: '#ffffff',
        surface: '#f8fafc',
      },
      fontFamily: {
        // Brutalist often uses strong Grotesk fonts or monospaced accents.
        sans: ['"General Sans"', 'sans-serif'],
        heading: ['"Cabinet Grotesk"', 'sans-serif'],
      },
      boxShadow: {
        // Hard shadows for brutalist feel
        'brutal': '4px 4px 0px 0px rgba(15, 23, 42, 1)',
        'brutal-sm': '2px 2px 0px 0px rgba(15, 23, 42, 1)',
        'brutal-lg': '8px 8px 0px 0px rgba(15, 23, 42, 1)',
      },
      borderRadius: {
        'brutal': '0.5rem', // Soft brutalism
      }
    },
  },
  plugins: [],
};
