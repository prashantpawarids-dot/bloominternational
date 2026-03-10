# 🚀 Getting Started - Bright Flow Academy Website

Welcome! Your complete, professional school website is ready. This guide will take you from initial setup to live deployment in about 40 minutes.

## ⏱️ Quick Timeline

- **Setup**: 5 minutes (install and run)
- **Customize**: 20 minutes (add your content)
- **Test**: 5 minutes (preview locally)
- **Deploy**: 10 minutes (go live)

## 1️⃣ Initial Setup (5 minutes)

### Install Dependencies
```bash
pnpm install
```

### Start Development Server
```bash
pnpm dev
```

### View Your Site
Open [http://localhost:3000](http://localhost:3000) in your browser. You should see the beautiful animated school website!

## 2️⃣ Customize Content (20 minutes)

Open your favorite code editor and edit these files in order:

### File 1: School Information
📍 **Location**: `data/school.ts`

Replace with your information:
```typescript
export const schoolInfo = {
  name: 'YOUR SCHOOL NAME',        // ← Change this
  tagline: 'Your unique tagline',   // ← Change this
  description: 'Your description',  // ← Change this
  logo: '📚',                       // ← Optional: change emoji
  phone: 'YOUR PHONE',              // ← Change this
  email: 'your@email.edu',          // ← Change this
  address: 'Your address',          // ← Change this
}
```

### File 2: Navigation Menu
📍 **Same file**: `data/school.ts`

The navigation menu automatically updates from:
```typescript
export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Academics', href: '#academics' },
  // ... add or remove items
]
```

### File 3: Staff Photos
📍 **Same file**: `data/school.ts`, find `staff` array

Replace with your staff:
```typescript
{
  id: 1,
  name: 'Your Name',
  role: 'Your Role',
  image: 'https://your-image-url.jpg',  // ← Replace URL
  bio: 'Your bio',
}
```

**Image sources**:
- Unsplash: https://unsplash.com (free)
- Pexels: https://www.pexels.com (free)
- Or your own hosted images

### File 4: Academic Programs
📍 **Same file**: `data/school.ts`, find `programs` array

Update your programs:
```typescript
{
  id: 1,
  title: 'Your Program',
  icon: '📚',  // any emoji
  description: 'Your description',
  color: 'accent-purple',  // accent-purple, accent-blue, accent-yellow, accent-green
}
```

### File 5: Gallery Images
📍 **Same file**: `data/school.ts`, find `galleryImages` array

Add your campus photos:
```typescript
{
  id: 1,
  title: 'Photo Title',
  category: 'Category',
  image: 'https://your-image-url.jpg',  // ← Replace URL
}
```

### File 6: Brand Colors (Optional)
📍 **Location**: `app/globals.css`

Find the `:root` CSS variables section and change:
```css
--primary: oklch(0.35 0.15 260);      /* Your main brand color */
--accent-purple: oklch(0.82 0.1 290); /* Accent color 1 */
--accent-blue: oklch(0.8 0.1 220);    /* Accent color 2 */
```

**Color Helper**: Use https://oklch.com/ to generate colors

### File 7: Page Title & Description
📍 **Location**: `app/layout.tsx`

Update metadata:
```typescript
export const metadata: Metadata = {
  title: 'Your School Name',  // ← Browser tab title
  description: 'Your school description',  // ← Search engines
}
```

## 3️⃣ Preview Your Changes (5 minutes)

Your dev server automatically reloads as you edit files. Just:

1. Save your changes
2. Look at browser (should auto-refresh)
3. See your content live!

### Test on Mobile
- Open DevTools (F12)
- Click mobile icon
- Verify it looks good on phone sizes

### Test Navigation
- Click menu items to test scroll
- Try hamburger menu on mobile
- Check all links work

## 4️⃣ Optional Customizations

### Change Section Headings
Search for `<h2>` in component files and edit text. Keep the `font-serif` class.

### Change Button Text
Find `<motion.button>` and update text inside.

### Adjust Colors More
Edit component backgrounds in files like `components/Academics.tsx`:
```tsx
className={`bg-[#E9D5FF] hover:bg-[#DDD6FE]`}  // ← Change these
```

### Modify Form Fields
In `components/Contact.tsx`, add more input fields like:
```tsx
<motion.input
  type="text"
  placeholder="New Field"
  className="px-4 py-3 rounded-lg bg-white border border-border/50"
/>
```

### Change Animations Speed
In `lib/animations.ts`, modify duration values:
```ts
transition: {
  duration: 0.6,  // ← Change this (0.3=fast, 1.0=slow)
}
```

## 5️⃣ Deploy to Live (10 minutes)

### Option A: Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git
   git push -u origin main
   ```

2. **Go to Vercel**
   - Visit https://vercel.com
   - Click "New Project"
   - Select your GitHub repo
   - Click "Deploy"
   - Wait 1-2 minutes
   - ✅ Your site is live!

3. **Add Custom Domain (Optional)**
   - In Vercel dashboard, go to Settings → Domains
   - Add your domain name
   - Follow DNS instructions

### Option B: Deploy to Other Platforms

Build and deploy:
```bash
pnpm build
pnpm start
```

Then deploy to:
- **Netlify**: Connect your GitHub repo
- **Firebase Hosting**: `firebase deploy`
- **Heroku**: `git push heroku main`
- **AWS**: Upload to S3 + CloudFront
- **DigitalOcean**: Deploy to App Platform

## ✅ Pre-Launch Checklist

Before going live, verify:

- [ ] School name is correct
- [ ] Contact info is accurate
- [ ] Staff photos are real people
- [ ] Program descriptions match your school
- [ ] Gallery images are relevant
- [ ] Colors match your brand
- [ ] All links work when clicked
- [ ] Mobile menu works
- [ ] Animations look smooth
- [ ] Social links in footer are correct (or update)
- [ ] Copyright year is correct
- [ ] No placeholder text remains

## 🎯 Common Edits Quick Reference

| What to Change | Where | How |
|---|---|---|
| School name | `data/school.ts` | Edit `schoolInfo.name` |
| Menu items | `data/school.ts` | Edit `navigation` array |
| Staff photos | `data/school.ts` | Edit `staff` image URLs |
| Programs | `data/school.ts` | Edit `programs` array |
| Gallery photos | `data/school.ts` | Edit `galleryImages` URLs |
| Colors | `app/globals.css` | Edit CSS variables |
| Page title | `app/layout.tsx` | Edit `metadata.title` |
| Section text | `components/*.tsx` | Edit text directly |

## 🐛 Troubleshooting

### Issue: Dev server won't start
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm dev
```

### Issue: Images not showing
- Check URL is complete (starts with `https://`)
- Check image file still exists online
- Try different image URL

### Issue: Styles look wrong
```bash
# Clear Tailwind cache
pnpm dev --reset
```

### Issue: Mobile menu not working
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console (F12) for errors
- Verify JavaScript is enabled

### Issue: Colors look different
- Use oklch.com to verify color values
- Check CSS variable names are spelled correctly
- Clear browser cache

## 📚 Documentation Files

Once deployed, your team can reference:

- **README.md** - Complete technical docs
- **QUICK_START.md** - Customization guide
- **DESIGN_GUIDE.md** - Design system details
- **PROJECT_SUMMARY.md** - Feature overview

## 🎨 What Makes This Site Special

✨ **Beautiful Animations**
- Word-by-word headline reveal
- Smooth scroll reveal animations
- Hover effects on cards
- Mobile menu animations
- Bounce scroll indicator

📱 **Fully Responsive**
- Perfect on phones
- Optimized for tablets
- Beautiful on desktop

⚡ **Fast & Smooth**
- 60fps animations
- Optimized images
- No slowdown on interactions

🎯 **Professional Design**
- Agency-quality aesthetic
- Elegant color palette
- Thoughtful spacing
- Modern typography

## 🚀 Next Steps After Launch

1. **Monitor Performance**
   - Add Google Analytics
   - Check PageSpeed Insights
   - Monitor uptime

2. **Gather Feedback**
   - Share with colleagues
   - Get community feedback
   - Make improvements

3. **Expand Features**
   - Add blog section
   - Add events calendar
   - Add student testimonials
   - Add admissions form with validation
   - Integrate with email service

4. **Optimize for SEO**
   - Add more detailed descriptions
   - Create blog posts
   - Build backlinks
   - Submit sitemap to Google

## 💡 Pro Tips

1. **Update Images Regularly**
   - Keep photos fresh
   - Show real campus life
   - Update gallery seasonally

2. **Keep Content Current**
   - Update staff changes
   - Add new programs
   - Update news and announcements

3. **Test Everything**
   - Test on different browsers
   - Test on different devices
   - Test all forms and buttons

4. **Monitor Analytics**
   - See what content visitors like
   - Improve based on behavior
   - Track conversions

## 📞 Support

- **Next.js Help**: https://nextjs.org/docs
- **Tailwind Help**: https://tailwindcss.com/docs
- **Vercel Help**: https://vercel.com/help
- **React Help**: https://react.dev

## 🎉 You're Ready!

Your professional school website is complete and ready to serve your community. The hardest part is done—now just customize it with your content and launch!

**Quick Summary**:
1. ✅ Install dependencies: `pnpm install`
2. ✅ Run dev server: `pnpm dev`
3. ✅ Edit `data/school.ts` with your info
4. ✅ Preview at localhost:3000
5. ✅ Deploy to Vercel or other platform
6. ✅ Share your site!

---

## 📋 File Checklist

Essential files you've received:

### Code Files
- ✅ 10 React components
- ✅ 1 data file with all content
- ✅ 1 animations library
- ✅ Updated layout with fonts
- ✅ Global styles with design tokens
- ✅ Tailwind config

### Documentation
- ✅ README.md (full docs)
- ✅ DESIGN_GUIDE.md (design system)
- ✅ QUICK_START.md (customization)
- ✅ IMPLEMENTATION.md (technical)
- ✅ PROJECT_SUMMARY.md (overview)
- ✅ GETTING_STARTED.md (this file)

---

**Made with ❤️ using Next.js, Framer Motion, and Tailwind CSS**

**Status**: ✅ Complete & Production Ready

**Go build something amazing!** 🚀
