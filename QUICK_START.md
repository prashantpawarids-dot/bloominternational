# Quick Start Guide - Bright Flow Academy Website

## 🚀 Getting the Site Running

```bash
# 1. Install dependencies
pnpm install

# 2. Start development server
pnpm dev

# 3. Open browser to http://localhost:3000
```

## 🎨 Most Important Customization Steps

### 1. Change School Name & Info (5 minutes)
Edit `data/school.ts`:

```ts
export const schoolInfo = {
  name: 'YOUR SCHOOL NAME',  // Change this
  tagline: 'Your tagline here',
  description: 'Your description',
  logo: '📚',  // Change emoji if desired
  phone: '+1 (555) 123-4567',
  email: 'your@email.edu',
  address: 'Your Address',
}
```

### 2. Update Navigation Menu (2 minutes)
Still in `data/school.ts`:

```ts
export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Academics', href: '#academics' },
  // Add/remove menu items here
]
```

### 3. Replace Staff Photos (5 minutes)
Update staff image URLs in `data/school.ts`:

```ts
export const staff = [
  {
    id: 1,
    name: 'Dr. John Doe',
    role: 'Principal',
    image: 'https://your-image-url.jpg',  // Replace with real photo
    bio: 'Bio text here',
  },
  // ... more staff
]
```

**Tip**: Use free image services:
- Unsplash: https://unsplash.com
- Pexels: https://www.pexels.com
- Pixabay: https://pixabay.com

### 4. Update Programs (3 minutes)
Customize academic programs in `data/school.ts`:

```ts
export const programs = [
  {
    id: 1,
    title: 'Primary School',
    icon: '📚',  // Change emoji
    description: 'Your description',
    color: 'accent-purple',  // accent-purple, accent-blue, accent-yellow, accent-green
  },
  // ... more programs
]
```

### 5. Replace Gallery Images (5 minutes)
Update gallery URLs in `data/school.ts`:

```ts
export const galleryImages = [
  {
    id: 1,
    title: 'Campus Grounds',
    category: 'Campus',
    image: 'https://your-campus-image.jpg',  // Replace
  },
  // ... more images
]
```

### 6. Change Brand Colors (3 minutes)
Edit `app/globals.css`:

```css
:root {
  --primary: oklch(0.35 0.15 260);      /* Main brand color */
  --accent-purple: oklch(0.82 0.1 290); /* Pastel purple */
  --accent-blue: oklch(0.8 0.1 220);    /* Pastel blue */
  --accent-pink: oklch(0.85 0.08 340);  /* Pastel pink */
  --accent-green: oklch(0.8 0.08 150);  /* Pastel green */
  --accent-yellow: oklch(0.88 0.12 90); /* Pastel yellow */
}
```

**Color Generator**: Use https://oklch.com/ to customize colors

### 7. Update Meta Tags (2 minutes)
Edit `app/layout.tsx`:

```ts
export const metadata: Metadata = {
  title: 'Your School Name',  // Browser tab title
  description: 'Your school description',  // Search engine description
  // ... rest of metadata
}
```

## 🎬 Customizing Animations

### Change Animation Speed
In `lib/animations.ts`:

```ts
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,  // Time between items (change this)
      delayChildren: 0.2,    // Initial delay (change this)
    },
  },
}
```

### Disable Animations
Comment out motion components or replace with regular divs:

```tsx
// From:
<motion.div whileHover={{ scale: 1.05 }}>

// To:
<div>
```

### Adjust Scroll Reveal Timing
In `components/ScrollReveal.tsx`:

```tsx
<motion.div
  transition={{ 
    duration: 0.6,  // Change this (0.3 = fast, 1.0 = slow)
    delay 
  }}
>
```

## 📱 Mobile Menu Customization

The mobile menu is pre-configured and works automatically. To customize:

1. Edit navigation in `data/school.ts`
2. Menu will automatically update
3. Colors inherit from primary color

## 🎯 Page Sections Customization

Each section has its own component:

| Section | File | What to Edit |
|---------|------|--------------|
| Navigation | `components/Navbar.tsx` | Logo, menu items |
| Hero | `components/Hero.tsx` | Main headline, description |
| About | `components/About.tsx` | Mission, values |
| Academics | `components/Academics.tsx` | Programs (from data) |
| Team | `components/Team.tsx` | Staff (from data) |
| Gallery | `components/Gallery.tsx` | Images (from data) |
| Contact | `components/Contact.tsx` | Form fields, info |
| Footer | `components/Footer.tsx` | Links, copyright |

## 🔍 Common Edits Quick Reference

### Change Button Text
Search for `<motion.button>` in the component files and edit the text inside.

### Change Section Heading
Search for `<h2>` and edit the text. Keep the `font-serif` class for serif font.

### Change Icon
Replace emoji in data files with any emoji from https://emojipedia.org

### Change Link
Search for `href="#"` and update with correct URL or anchor.

### Add New Section
1. Create new component in `components/`
2. Import in `app/page.tsx`
3. Add to page in correct order

## 🎨 Color Quick Reference

### Changing Accent Colors
Colors are used in card backgrounds:

```tsx
// In components
className={`${accentColors[program.color]}`}

// Values in data/school.ts:
color: 'accent-purple'   // Purple card
color: 'accent-blue'     // Blue card
color: 'accent-yellow'   // Yellow card
color: 'accent-green'    // Green card
```

### Custom Gradient Backgrounds
Edit section background in components:

```tsx
// Current:
<div className="bg-gradient-to-b from-muted/50 to-transparent">

// Customize:
<div className="bg-gradient-to-br from-accent-blue/20 via-primary/10 to-transparent">
```

## 📝 Form Customization

The contact form in `Contact.tsx` has these fields:
- First Name
- Last Name  
- Email
- Phone
- Message

To add more fields:

```tsx
<motion.input
  type="text"
  placeholder="Your new field"
  className="px-4 py-3 rounded-lg bg-white border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary"
  initial={{ opacity: 0, x: -20 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ delay: 0.5 }}  // Adjust delay
/>
```

## 🔧 Advanced Customization

### Add New Animation Variant
In `lib/animations.ts`:

```ts
export const newVariant = {
  hidden: { opacity: 0, rotate: -10 },
  visible: {
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.6 },
  },
}
```

### Customize Typography
Edit font in `app/layout.tsx`:

```ts
const newFont = YourFont({
  subsets: ["latin"],
  variable: '--font-sans',
  weight: ['400', '500', '700']
});
```

### Change Breakpoints
Edit `tailwind.config.ts`:

```ts
theme: {
  extend: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      // Add custom breakpoints
    }
  }
}
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"

### Deploy to Other Platforms
```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## 🐛 Troubleshooting

### Images Not Showing
- Check image URL is correct and accessible
- Ensure CORS is enabled
- Use full HTTP/HTTPS URLs, not relative paths

### Animations Not Working
- Ensure Framer Motion is installed: `pnpm install framer-motion`
- Check browser supports ES2020+ (modern browsers)
- Open DevTools console for errors

### Styles Not Applied
- Check class names are spelled correctly
- Run `pnpm dev` to rebuild Tailwind
- Clear browser cache (Ctrl+Shift+Delete)

### Mobile Menu Not Working
- Check JavaScript is enabled
- Ensure no console errors (F12)
- Verify state management in Navbar.tsx

## 📚 Documentation Files

- **README.md** - Full project documentation
- **DESIGN_GUIDE.md** - Design system and color guide  
- **IMPLEMENTATION.md** - Technical details and file overview
- **QUICK_START.md** - This file!

## ✅ Pre-Launch Checklist

- [ ] Updated school name and contact info
- [ ] Replaced all staff photos
- [ ] Updated academic programs
- [ ] Added real campus images to gallery
- [ ] Updated social media links in footer
- [ ] Set up domain name
- [ ] Tested on mobile devices
- [ ] Checked all links work
- [ ] Updated meta description
- [ ] Set favicon
- [ ] Added Google Analytics (optional)

## 🎉 You're Ready!

Your professional, animated school website is ready to customize and deploy. Start with the 7 main customization steps above, then explore more advanced changes.

Happy building! 🚀

---

**Need Help?**
- Check DESIGN_GUIDE.md for styling questions
- Check README.md for technical questions
- Check component files for feature questions
