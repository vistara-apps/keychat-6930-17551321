module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: 'hsla(240, 86%, 67%, 1)',
        accent: 'hsla(280, 86%, 67%, 1)',
        bg: 'hsla(210, 35%, 97%, 1)',
        surface: 'hsla(0, 0%, 100%, 1)',
        text: 'hsla(210, 35%, 20%, 1)',
        muted: 'hsla(210, 35%, 50%, 1)',
      },
      spacing: {
        xs: '4px',
        sm: '8px', 
        md: '12px',
        lg: '20px',
        xl: '32px',
      },
      borderRadius: {
        sm: '6px',
        md: '10px', 
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(0, 0%, 0%, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s cubic-bezier(0.23, 1, 0.32, 1)',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
}
