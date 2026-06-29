/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: { '2xl': '1400px' },
    },
    extend: {
      colors: {
        // TBP Brand Palette
        navy: {
          950: '#040810',
          900: '#080C18',
          800: '#0D1628',
          700: '#111D36',
          600: '#162444',
          500: '#1E2D4A',
          400: '#2A3D5E',
          300: '#3A4F72',
        },
        gold: {
          50:  '#FAF5E4',
          100: '#F5EBCA',
          200: '#EBD795',
          300: '#E2C060',
          400: '#D4AF37',
          500: '#C9A44C',
          600: '#B8922A',
          700: '#97781F',
          800: '#765E18',
          900: '#554511',
        },
        // Semantic aliases
        background: '#080C18',
        surface: '#0D1628',
        'surface-elevated': '#111D36',
        border: '#1E2D4A',
        'text-primary': '#F8F9FB',
        'text-secondary': '#8492AB',
        'text-muted': '#4A5A7A',
        accent: '#C9A44C',
        'accent-light': '#E2C060',
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        info: '#3B82F6',
        // shadcn compatibility
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: 0 },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'fade-in': {
          from: { opacity: 0, transform: 'translateY(8px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        'gold-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201,164,76,0.4)' },
          '50%': { boxShadow: '0 0 0 6px rgba(201,164,76,0)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        shimmer: 'shimmer 2s infinite',
        'fade-in': 'fade-in 0.3s ease-out',
        'gold-pulse': 'gold-pulse 2s infinite',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A44C 0%, #E2C060 50%, #C9A44C 100%)',
        'navy-gradient': 'linear-gradient(180deg, #080C18 0%, #0D1628 100%)',
        'card-gradient': 'linear-gradient(135deg, #0D1628 0%, #111D36 100%)',
        'hero-gradient': 'linear-gradient(135deg, #080C18 0%, #0D1628 40%, #162444 100%)',
      },
      boxShadow: {
        gold: '0 0 20px rgba(201,164,76,0.15)',
        'gold-sm': '0 0 10px rgba(201,164,76,0.1)',
        card: '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
