module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Desert Gold
        primary: {
          DEFAULT: "#C9A961", // desert-gold
          50: "#FBF8F0", // desert-gold-50
          100: "#F5EDDA", // desert-gold-100
          200: "#EEDBB5", // desert-gold-200
          300: "#E6C890", // desert-gold-300
          400: "#DEB66B", // desert-gold-400
          500: "#C9A961", // desert-gold-500
          600: "#B8984E", // desert-gold-600
          700: "#A6873B", // desert-gold-700
          800: "#947628", // desert-gold-800
          900: "#826515", // desert-gold-900
        },
        // Secondary Colors - Ocean Blue
        secondary: {
          DEFAULT: "#2E86AB", // ocean-blue
          50: "#F0F7FB", // ocean-blue-50
          100: "#E1EFF7", // ocean-blue-100
          200: "#C3DFEF", // ocean-blue-200
          300: "#A5CFE7", // ocean-blue-300
          400: "#87BFDF", // ocean-blue-400
          500: "#2E86AB", // ocean-blue-500
          600: "#29789A", // ocean-blue-600
          700: "#246A89", // ocean-blue-700
          800: "#1F5C78", // ocean-blue-800
          900: "#1A4E67", // ocean-blue-900
        },
        // Accent Colors - Cultural Burgundy
        accent: {
          DEFAULT: "#8B1538", // cultural-burgundy
          50: "#F7F0F2", // cultural-burgundy-50
          100: "#EFE1E5", // cultural-burgundy-100
          200: "#DFC3CB", // cultural-burgundy-200
          300: "#CFA5B1", // cultural-burgundy-300
          400: "#BF8797", // cultural-burgundy-400
          500: "#8B1538", // cultural-burgundy-500
          600: "#7D1332", // cultural-burgundy-600
          700: "#6F112C", // cultural-burgundy-700
          800: "#610F26", // cultural-burgundy-800
          900: "#530D20", // cultural-burgundy-900
        },
        // Background Colors
        background: "#FEFEFE", // pure-canvas
        surface: "#F4E4BC", // warm-sand
        // Text Colors
        text: {
          primary: "#2C2C2C", // rich-charcoal
          secondary: "#6B6B6B", // clear-hierarchy
        },
        // Status Colors
        success: {
          DEFAULT: "#4A7C59", // natural-green
          50: "#F2F7F4", // natural-green-50
          100: "#E5EFE9", // natural-green-100
          200: "#CBDFD3", // natural-green-200
          300: "#B1CFBD", // natural-green-300
          400: "#97BFA7", // natural-green-400
          500: "#4A7C59", // natural-green-500
          600: "#427050", // natural-green-600
          700: "#3A6447", // natural-green-700
          800: "#32583E", // natural-green-800
          900: "#2A4C35", // natural-green-900
        },
        warning: {
          DEFAULT: "#D4A574", // warm-amber
          50: "#FBF7F2", // warm-amber-50
          100: "#F7EFE5", // warm-amber-100
          200: "#EFDFCB", // warm-amber-200
          300: "#E7CFB1", // warm-amber-300
          400: "#DFBF97", // warm-amber-400
          500: "#D4A574", // warm-amber-500
          600: "#BF9569", // warm-amber-600
          700: "#AA855E", // warm-amber-700
          800: "#957553", // warm-amber-800
          900: "#806548", // warm-amber-900
        },
        error: {
          DEFAULT: "#B85450", // muted-red
          50: "#F9F2F2", // muted-red-50
          100: "#F3E5E5", // muted-red-100
          200: "#E7CBCB", // muted-red-200
          300: "#DBB1B1", // muted-red-300
          400: "#CF9797", // muted-red-400
          500: "#B85450", // muted-red-500
          600: "#A64C48", // muted-red-600
          700: "#944440", // muted-red-700
          800: "#823C38", // muted-red-800
          900: "#703430", // muted-red-900
        },
      },
      fontFamily: {
        headlines: ['Playfair Display', 'serif'],
        body: ['Source Sans Pro', 'sans-serif'],
        cta: ['Montserrat', 'sans-serif'],
        accent: ['Amiri', 'serif'],
        sans: ['Source Sans Pro', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      boxShadow: {
        'subtle': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'prominent': '0 8px 30px rgba(0, 0, 0, 0.12)',
      },
      borderColor: {
        'hairline': 'rgba(107, 107, 107, 0.15)',
        'accent-highlight': 'rgba(139, 21, 56, 0.2)',
      },
      transitionDuration: {
        'smooth': '300ms',
        'considered': '400ms',
      },
      transitionTimingFunction: {
        'smooth': 'ease-out',
        'considered': 'ease-out',
      },
    },
  },
  plugins: [],
}