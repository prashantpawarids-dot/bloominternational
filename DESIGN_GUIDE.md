# Bright Flow Academy - Design Guide

## 🎨 Design System Overview

This website follows the Awake Agency design language - modern, sophisticated, and playful with elegant animations.

## Color Palette

### Primary Colors
- **Primary**: `oklch(0.35 0.15 260)` - Deep purple/blue used for CTAs and accents
- **Background**: `oklch(0.98 0.001 70)` - Soft cream/white

### Accent Colors (Pastel Palette)
- **Purple**: `oklch(0.82 0.1 290)` - Used in card backgrounds
- **Blue**: `oklch(0.8 0.1 220)` - Used in featured sections
- **Yellow**: `oklch(0.88 0.12 90)` - Used for highlights
- **Green**: `oklch(0.8 0.08 150)` - Used for special programs
- **Pink**: `oklch(0.85 0.08 340)` - Used for testimonials

### Neutral Colors
- **Text**: `oklch(0.18 0.008 286.31)` - Dark gray/blue
- **Muted Text**: `oklch(0.5 0.02 286)` - Light gray
- **Border**: `oklch(0.93 0.003 70)` - Very light gray
- **Muted Background**: `oklch(0.93 0.003 70)` - Light gray background

## Typography

### Font Families
- **Serif (Headlines)**: Playfair Display
  - Weights: 400, 500, 600, 700
  - Used for: Main headings, subheadings, brand elements
  
- **Sans-serif (Body)**: DM Sans
  - Weights: 400, 500, 700
  - Used for: Body text, UI elements, labels

### Text Sizes & Hierarchy
- **H1 (Hero)**: `text-5xl md:text-7xl` - 48px / 84px
- **H2 (Sections)**: `text-4xl md:text-5xl` - 36px / 48px
- **H3 (Subsections)**: `text-2xl md:text-3xl` - 24px / 28px
- **H4 (Card titles)**: `text-lg md:text-xl` - 18px / 20px
- **Body**: `text-base md:text-lg` - 16px / 18px
- **Small text**: `text-sm` - 14px

### Line Height
- Headlines: `leading-tight` (1.2)
- Body text: `leading-relaxed` (1.625)

## Animation Library

### 1. Scroll Reveal Animations
Triggered when elements come into viewport.

```tsx
<ScrollReveal variant="slideUp">
  <div>Element animates up from below</div>
</ScrollReveal>
```

**Variants:**
- `slideUp`: Element slides up with fade
- `slideDown`: Element slides down with fade
- `slideLeft`: Element slides from right to left
- `slideRight`: Element slides from left to right
- `fadeIn`: Simple fade in
- `scale`: Scale from 0.9 to 1.0

### 2. Hover Effects

**Scale Hover:**
```tsx
whileHover={{ scale: 1.05 }}  // 5% growth
whileTap={{ scale: 0.95 }}    // Shrink on click
```

**Lift Hover:**
```tsx
whileHover={{ 
  y: -8,                       // Move up 8px
  boxShadow: '0 20px 25px ...' // Add shadow
}}
```

**Underline Hover:**
```tsx
<span className="group-hover:w-full" />  // Grows on hover
```

### 3. Container Stagger Animations
Parent container staggers children animations.

```tsx
<motion.div variants={containerVariants} initial="hidden" whileInView="visible">
  {items.map(item => (
    <motion.div variants={itemVariants} key={item.id}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

Delay: 0.1s between each item

### 4. Word-by-Word Animation
Individual words animate in sequence in hero section.

```tsx
<motion.span variants={wordVariants}>Word</motion.span>
```

Duration: 0.5s per word

### 5. Scroll Indicator
Bouncing chevron in hero section.

```tsx
animate={{ y: [0, 10, 0] }}
transition={{ duration: 2, repeat: Infinity }}
```

### 6. Mobile Menu Animation
Smooth expand/collapse of mobile navigation.

```tsx
animate={{ height: isOpen ? 'auto' : 0 }}
transition={{ duration: 0.3 }}
```

### 7. Form Input Animations
Form inputs reveal on scroll.

```tsx
initial={{ opacity: 0, x: -20 }}
whileInView={{ opacity: 1, x: 0 }}
transition={{ delay: index * 0.1 }}
```

## Component Styling Patterns

### Card Style
```tsx
className="p-6 md:p-8 rounded-xl bg-white border border-border hover:shadow-lg transition-shadow"
```

### Button Style
```tsx
className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
```

### Section Padding
```tsx
className="py-20 md:py-24 relative overflow-hidden"
```

### Container
```tsx
className="container mx-auto px-4"
```

## Section Backgrounds

### Hero Section
- Linear gradient with pastel circles
- Cream base with purple and blue accent circles
- Background blur creates depth

### About Section
- Pink accent circle on right side
- White/cream background

### Academics Section
- Gradient from muted to transparent
- Green and yellow accent circles

### Team Section
- Single purple accent circle
- Clean white background

### Gallery Section
- Light blue accent circle
- Gradient from transparent to muted

### Contact Section
- Gradient overlay effect
- Multiple accent colors
- Soft blur effects

### Footer Section
- Muted gray background
- Subtle gradients

## Spacing Guidelines

### Gap Spacing
- Small gap: `gap-2` to `gap-4` (8px - 16px)
- Medium gap: `gap-6` to `gap-8` (24px - 32px)
- Large gap: `gap-12` to `gap-16` (48px - 64px)

### Padding
- Component padding: `p-4` to `p-8` (16px - 32px)
- Section padding: `py-20` to `py-24` (80px - 96px)
- Container padding: `px-4` (16px on mobile)

### Margin
- Text spacing: `mb-4`, `mb-6`, `mb-8`
- Section spacing: `mb-16`, `mb-20`

## Border Radius

- Small components: `rounded-lg` (1rem)
- Medium components: `rounded-xl` (1.25rem)
- Large components: `rounded-2xl` (1.5rem)
- Full: `rounded-full` (9999px)

## Image Gallery Card Effects

On hover:
1. Scale up (1.05x)
2. Image scales down (to create zoom effect)
3. Text overlay fades in with background gradient
4. Smooth transitions (300-500ms)

## Form Elements

- **Input**: Rounded corners, border, focus ring on primary color
- **Textarea**: Same as input, adjustable height
- **Button**: Full width on mobile, fixed width on desktop
- **Focus State**: `focus:outline-none focus:ring-2 focus:ring-primary`

## Responsive Behavior

### Mobile (< 768px)
- Single column layouts
- Hamburger menu
- Larger text for readability
- Full-width buttons
- Reduced gap spacing

### Tablet (768px - 1024px)
- Two column grids
- Sticky navbar
- Medium spacing
- Touch-friendly sizes

### Desktop (> 1024px)
- Multi-column grids
- Full animations enabled
- Optimized spacing
- Hover effects active

## Custom Utility Classes

### Gradient Text
```tsx
className="gradient-text"
```
Creates text with gradient from primary to accent color

### Text Balance
```tsx
className="text-balance"
```
Balances text for better line breaking

### Text Pretty
```tsx
className="text-pretty"
```
Prettier line breaking algorithm

## Z-Index Scale

- `z-0`: Default
- `z-10`: Sticky navbar
- `z-40`: Mobile menu, back-to-top button
- `z-50`: Fixed navbar and overlays

## Animation Timing

- Quick animations: `duration: 0.2s - 0.3s`
- Standard animations: `duration: 0.5s - 0.6s`
- Slow animations: `duration: 0.8s - 1s`
- Container stagger: `delay: 0.1s` between items

## CSS Transitions

- Default: `transition-all duration-300`
- Hover effects: `transition-colors`, `transition-transform`
- Text animations: No transition (motion-based)

---

## Quick Reference: Common Patterns

### Button with Hover
```tsx
<motion.button
  className="px-8 py-3 rounded-full bg-primary text-primary-foreground"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Button
</motion.button>
```

### Card with Lift Effect
```tsx
<motion.div
  className="p-6 rounded-xl bg-white border border-border"
  whileHover={{ y: -8, boxShadow: '0 20px 25px...' }}
>
  Content
</motion.div>
```

### Section with Scroll Reveal
```tsx
<ScrollReveal variant="slideUp">
  <h2 className="font-serif text-5xl font-bold">Title</h2>
</ScrollReveal>
```

### Container with Stagger
```tsx
<motion.div 
  variants={containerVariants} 
  initial="hidden" 
  whileInView="visible"
>
  {items.map(item => (
    <motion.div variants={itemVariants} key={item.id}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

---

**Last Updated**: March 2026
