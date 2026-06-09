/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        typewriter: ['"Special Elite"', 'Courier New', 'monospace'],
      },
      colors: {
        paper: {
          light: '#FBF4E0',
          DEFAULT: '#F5ECD7',
          dark: '#E8D9B5',
          aged: '#D4C49A',
        },
        ink: {
          black: '#1A1A1A',
          red: '#8B0000',
        },
        machine: {
          DEFAULT: '#3D2914',
          dark: '#2A1D0E',
          light: '#5C4024',
        },
      },
      animation: {
        'blink-cursor': 'blink-cursor 1s step-end infinite',
        'type-strike': 'type-strike 0.12s ease-out',
        'page-turn': 'page-turn 0.6s ease-in-out',
        'paper-feed': 'paper-feed 0.35s ease-out',
        'machine-shake': 'machine-shake 0.1s ease-out',
        'knob-turn': 'knob-turn 0.3s ease-out',
      },
      keyframes: {
        'blink-cursor': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'type-strike': {
          '0%': { transform: 'translateY(-3px) scale(0.95)', opacity: '0.7' },
          '50%': { transform: 'translateY(1px) scale(1.02)', opacity: '1' },
          '100%': { transform: 'translateY(0) scale(1)', opacity: '1' },
        },
        'page-turn': {
          '0%': { transform: 'rotateX(0deg)', opacity: '1' },
          '50%': { transform: 'rotateX(-15deg) translateY(-10px)', opacity: '0.6' },
          '100%': { transform: 'rotateX(0deg)', opacity: '1' },
        },
        'paper-feed': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(0.4em)' },
        },
        'machine-shake': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '25%': { transform: 'translate(-1px, 0)' },
          '75%': { transform: 'translate(1px, 0)' },
        },
        'knob-turn': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(180deg)' },
        },
      },
      boxShadow: {
        'paper': '0 8px 32px rgba(0, 0, 0, 0.35), 0 2px 8px rgba(0, 0, 0, 0.2)',
        'paper-edge': 'inset 0 0 60px rgba(139, 115, 65, 0.25)',
        'knob': '0 2px 6px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
      },
    },
  },
  plugins: [],
};
