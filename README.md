# Bright Flow Academy - School Website

A modern, beautifully animated school website built with Next.js, Framer Motion, and Tailwind CSS. Inspired by the Awake Agency design system with sophisticated animations, bold typography, and a vibrant color palette.

## 🎨 Design Features

### Color System
- **Primary Color**: Deep purple/blue for branding and CTAs
- **Accent Colors**: Pastel palette (purple, blue, yellow, green, pink) for section highlights
- **Neutrals**: Cream/white backgrounds with soft gray text
- **Gradients**: Subtle gradient accents throughout

### Typography
- **Serif Font**: Playfair Display for headlines and brand elements
- **Sans-serif Font**: DM Sans for body text and UI elements
- **Typography Approach**: Bold headlines with italic accents for visual interest

### Animations
- ✨ **Scroll Reveal**: Staggered element reveals on scroll
- 📝 **Word-by-Word Animation**: Hero heading animates word by word
- 🔄 **Hover Effects**: Smooth scale and lift effects on interactive elements
- 🌊 **Scroll Indicator**: Bouncing chevron arrow in hero section
- 🎯 **Smooth Scroll**: Page-wide smooth scrolling behavior
- 🔼 **Back-to-Top Button**: Animated button that appears on scroll

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with font setup
│   ├── globals.css             # Global styles and design tokens
│   ├── page.tsx                # Main page (home)
│   └── favicon.ico
├── components/
│   ├── Navbar.tsx              # Navigation with mobile menu
│   ├── Hero.tsx                # Hero section with animations
│   ├── About.tsx               # About section with values grid
│   ├── Academics.tsx           # Programs showcase
│   ├── Team.tsx                # Staff/leadership section
│   ├── Gallery.tsx             # Image gallery with overlay effects
│   ├── Contact.tsx             # Contact form and CTAs
│   ├── Footer.tsx              # Footer with links and contact info
│   ├── ScrollReveal.tsx        # Reusable scroll reveal component
│   ├── BackToTop.tsx           # Back to top button
│   └── ui/                     # shadcn/ui components
├── data/
│   └── school.ts               # School data and content
├── lib/
│   ├── animations.ts           # Animation variants
│   └── utils.ts                # Utility functions
├── public/                     # Static assets
├── package.json                # Dependencies
├── tailwind.config.ts          # Tailwind configuration
└── tsconfig.json               # TypeScript configuration
```

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 📦 Dependencies

### Core Framework
- `next`: 16.1.6 - React framework with file-based routing
- `react`: 19.2.4 - JavaScript library for building UIs
- `react-dom`: 19.2.4 - React package for DOM

### Animation & Motion
- `framer-motion`: ^11.0.3 - Production-ready animation library

### Styling
- `tailwindcss`: ^4.2.0 - Utility-first CSS framework
- `tailwind-merge`: ^3.3.1 - Merge Tailwind classes intelligently
- `class-variance-authority`: ^0.7.1 - Component variants

### UI Components
- `@radix-ui/*`: Unstyled, accessible components
- `lucide-react`: ^0.564.0 - Icon library

### Utilities
- `next-themes`: ^0.4.6 - Theme management
- `date-fns`: 4.1.0 - Date manipulation

## 🎭 Animation Examples

### Scroll Reveal Component
```tsx
<ScrollReveal variant="slideUp" delay={0.2}>
  <div>Content revealed on scroll</div>
</ScrollReveal>
```

### Motion Hover Effects
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click me
</motion.button>
```

### Staggered Container
```tsx
<motion.div
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  {items.map((item) => (
    <motion.div key={item.id} variants={itemVariants}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `app/globals.css`:

```css
:root {
  --primary: oklch(0.35 0.15 260);      /* Change primary color */
  --accent-purple: oklch(0.82 0.1 290); /* Change accent colors */
  /* ... other variables ... */
}
```

### Updating School Data
Edit `data/school.ts` to customize:
- School information (name, contact details)
- Navigation menu items
- Academic programs
- Team members
- Gallery images
- Testimonials

### Modifying Typography
Update fonts in `app/layout.tsx`:

```tsx
const dmSans = DM_Sans({ /* your config */ });
const playfairDisplay = Playfair_Display({ /* your config */ });
```

Then update `tailwind.config.ts`:

```ts
fontFamily: {
  sans: ["var(--font-sans)"],
  serif: ["var(--font-serif)"],
}
```

## 📱 Responsive Design

The website is fully responsive with mobile-first approach:
- **Mobile**: Single column layouts, hamburger menu
- **Tablet**: Two-column grids, optimized spacing
- **Desktop**: Multi-column layouts, full animations

Breakpoints: `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`

## ♿ Accessibility

- Semantic HTML elements (`<main>`, `<nav>`, `<section>`)
- ARIA labels on interactive elements
- Proper heading hierarchy
- Alt text on images
- Focus states on interactive elements
- Sufficient color contrast ratios

## 🚀 Performance Optimizations

- Image optimization with Next.js Image component
- Code splitting with dynamic imports
- CSS-in-JS animations (no layout shifts)
- Smooth scroll behavior
- Lazy loading for images
- Optimized font loading

## 📄 Sections Overview

1. **Navbar**: Sticky navigation with mobile menu and smooth scroll links
2. **Hero**: Eye-catching hero section with word-by-word animation and CTAs
3. **About**: School mission, vision, and core values
4. **Academics**: Academic programs grid with hover effects
5. **Team**: Staff members showcase with image cards
6. **Gallery**: Campus image gallery with overlay effects
7. **Contact**: Admission inquiry form and contact information
8. **Footer**: Comprehensive footer with links and social media

## 🔧 Developer Notes

- All animations use Framer Motion for smooth 60fps performance
- ScrollReveal component automatically triggers on element visibility
- Design tokens in globals.css provide consistent theming
- Responsive design implemented with Tailwind's responsive prefixes
- Mobile menu uses Framer Motion for smooth open/close animations

## 📝 License

This project is created as an educational template for school websites.

## 🤝 Support

For issues or questions, refer to the documentation or create an issue in the repository.

---

**Made with ❤️ using Next.js, Framer Motion, and Tailwind CSS**
