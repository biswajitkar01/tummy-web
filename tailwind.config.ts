import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        tummy: {
          purple: '#7557F6',
          'purple-hover': '#6344E5',
          'purple-light': '#F1EEFE',
          'purple-subtle': '#F8F6FF',
          'purple-glow': 'rgba(117, 87, 246, 0.15)',
          pink: '#FF7B93',
          'pink-light': '#FEE6EA',
          orange: '#FF9548',
          'orange-light': '#FFF1E5',
          dark: '#111015',
          muted: '#6C6B7B',
          'muted-light': '#9B99AA',
          surface: '#FAFAF9',
          'card-border': 'rgba(230, 227, 242, 0.8)',
        },
      },
      fontFamily: {
        sans: [
          'SF Pro Display',
          '-apple-system',
          'BlinkMacSystemFont',
          'Geist',
          'Inter',
          'system-ui',
          'sans-serif',
        ],
      },
      borderRadius: {
        '4xl': '32px',
        '3xl': '24px',
        '2xl': '18px',
      },
      boxShadow: {
        'tummy-card': '0 8px 30px rgba(117, 87, 246, 0.06)',
        'tummy-hover': '0 14px 40px rgba(117, 87, 246, 0.12)',
        'tummy-button': '0 4px 20px rgba(117, 87, 246, 0.3)',
        'tummy-phone': '0 25px 60px -15px rgba(20, 15, 45, 0.18)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '0.9' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
