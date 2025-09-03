/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(234, 82%, 57%)',
        accent: 'hsl(158, 75%, 50%)',
        bg: 'hsl(0, 0%, 98%)',
        surface: 'hsl(0, 0%, 100%)',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
      },
      spacing: {
        sm: '8px',
        md: '16px',
        lg: '32px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        modal: '0 16px 48px hsla(0, 0%, 0%, 0.16)',
      },
      transitionDuration: {
        fast: '100ms',
        base: '200ms',
        slow: '400ms',
      },
      transitionTimingFunction: {
        'ease-out': 'ease-out',
      },
      typography: {
        DEFAULT: {
          css: {
            color: 'white',
            a: {
              color: 'hsl(158, 75%, 50%)',
              '&:hover': {
                color: 'hsl(158, 75%, 60%)',
              },
            },
            h1: {
              color: 'white',
            },
            h2: {
              color: 'white',
            },
            h3: {
              color: 'white',
            },
            h4: {
              color: 'white',
            },
            strong: {
              color: 'white',
            },
            code: {
              color: 'white',
            },
            figcaption: {
              color: 'rgba(255, 255, 255, 0.7)',
            },
          },
        },
      },
    },
  },
  plugins: [],
}

