/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Industrial Theme Colors
        concrete: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e0e0e0',
          300: '#bdbdbd',
          400: '#9e9e9e',
          500: '#757575',
          600: '#616161',
          700: '#424242',
          800: '#2c2c2c',
          900: '#212121',
        },
        steel: {
          50: '#f8f9fa',
          100: '#e9ecef',
          200: '#dee2e6',
          300: '#ced4da',
          400: '#adb5bd',
          500: '#6c757d',
          600: '#495057',
          700: '#343a40',
          800: '#2c2c2c',
          900: '#1a1a1a',
        },
        rust: {
          50: '#fff3e0',
          100: '#ffe0b2',
          200: '#ffcc80',
          300: '#ffb74d',
          400: '#ffa726',
          500: '#ff6b35',
          600: '#f57c00',
          700: '#ef6c00',
          800: '#e65100',
          900: '#d84315',
        },
        safety: {
          yellow: '#ffeb3b',
          red: '#f44336',
          green: '#4caf50',
          blue: '#2196f3',
        }
      },
      fontFamily: {
        'industrial': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['Roboto Mono', 'monospace'],
      },
      fontSize: {
        'industrial-xs': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.1em' }],
        'industrial-sm': ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0.05em' }],
        'industrial-base': ['1rem', { lineHeight: '1.5rem', letterSpacing: '0.025em' }],
        'industrial-lg': ['1.125rem', { lineHeight: '1.75rem', letterSpacing: '0.025em' }],
        'industrial-xl': ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '0.025em' }],
        'industrial-2xl': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.025em' }],
        'industrial-3xl': ['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.025em' }],
        'industrial-4xl': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.025em' }],
        'industrial-5xl': ['3rem', { lineHeight: '1', letterSpacing: '-0.025em' }],
        'industrial-6xl': ['3.75rem', { lineHeight: '1', letterSpacing: '-0.025em' }],
        'industrial-7xl': ['4.5rem', { lineHeight: '1', letterSpacing: '-0.025em' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      boxShadow: {
        'industrial': '0 4px 20px rgba(0, 0, 0, 0.1), 0 2px 8px rgba(0, 0, 0, 0.05)',
        'industrial-lg': '0 8px 25px rgba(0, 0, 0, 0.15), 0 4px 12px rgba(0, 0, 0, 0.1)',
        'industrial-xl': '0 12px 35px rgba(0, 0, 0, 0.2), 0 6px 16px rgba(0, 0, 0, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
