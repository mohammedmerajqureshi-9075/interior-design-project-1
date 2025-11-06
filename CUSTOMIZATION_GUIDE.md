# Customization Guide - LuxeSpace Interiors

## Quick Start: Changing Business Information

All business data is centralized in one file: `src/constants/data.ts`

### 1. Update Business Name and Contact Info

```typescript
export const BUSINESS_NAME = {
  main: "Your Business Name",           // Full business name
  logo: "YourLogo",                      // Short name for logo
  email: "support@yourbusiness.com",     // Support email
  tagline: "Your Custom Tagline",        // Business tagline
  phone: "+1 (555) 123-4567",           // Phone number
  address: "Your Business Address"       // Physical address
};
```

### 2. Modify Services

Edit the `SERVICES_DATA` array to update your service offerings:

```typescript
export const SERVICES_DATA = [
  {
    id: 1,
    title: "Your Service Name",
    description: "Service description",
    features: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"]
  },
  // Add more services...
];
```

### 3. Update Accessories/Products

Modify the `ACCESSORIES_DATA` array:

```typescript
export const ACCESSORIES_DATA = [
  {
    id: 1,
    title: "Product Name",
    image: "https://images.pexels.com/...",  // Stock photo URL
    category: "Category Name"
  },
  // Add more products...
];
```

### 4. Change Team Members

Edit `TEAM_MEMBERS` array:

```typescript
export const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Team Member Name",
    role: "Position/Title",
    bio: "Brief biography or description"
  },
  // Add more team members...
];
```

### 5. Update Testimonials

Modify `TESTIMONIALS` array:

```typescript
export const TESTIMONIALS = [
  {
    id: 1,
    name: "Client Name",
    role: "Client Role/Title",
    text: "Testimonial text",
    rating: 5  // 1-5 stars
  },
  // Add more testimonials...
];
```

### 6. Social Media Links

Update `SOCIAL_LINKS` object:

```typescript
export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/yourhandle",
  facebook: "https://facebook.com/yourpage",
  pinterest: "https://pinterest.com/yourboard",
  linkedin: "https://linkedin.com/company/yourcompany"
};
```

## Color Customization

To change the color scheme, update Tailwind classes throughout the components:

**Current color scheme:**
- Primary: `amber-600`, `amber-700`
- Accents: `amber-500`

**To change to blue:**
Replace all instances of `amber` with `blue` in the components.

**To change to a custom color:**
1. Update `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      'brand': {
        50: '#...',
        100: '#...',
        // ... define all shades
        900: '#...',
      }
    }
  }
}
```

2. Replace `amber-*` classes with `brand-*` in components.

## Images

### Hero Images
Replace image URLs in page files:
- Home: `src/pages/Home.tsx` - line with `backgroundImage`
- About: `src/pages/About.tsx` - hero section
- Services: `src/pages/Services.tsx` - hero section
- Accessories: `src/pages/Accessories.tsx` - hero section
- Contact: `src/pages/Contact.tsx` - hero section

### Product/Accessory Images
Update image URLs in `src/constants/data.ts` in the `ACCESSORIES_DATA` array.

**Tip:** Use Pexels.com for free stock photos. Keep images around 800px wide for best performance.

## Typography

To change fonts:

1. Add your font to `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

2. Update `tailwind.config.js`:
```javascript
theme: {
  extend: {
    fontFamily: {
      'sans': ['Your Font', 'sans-serif'],
    }
  }
}
```

## Navigation

To add/remove pages:

1. Update `NAVIGATION_LINKS` in `src/constants/data.ts`:
```typescript
export const NAVIGATION_LINKS = [
  { name: "Home", path: "/" },
  { name: "Your New Page", path: "/new-page" },
  // ...
];
```

2. Create a new page component in `src/pages/YourNewPage.tsx`

3. Add route in `src/App.tsx`:
```typescript
<Route path="/new-page" element={<YourNewPage />} />
```

## Animation Customization

### GSAP Animations
Located in page files (e.g., `Home.tsx`, `About.tsx`)
- Adjust `duration` values for speed
- Modify `stagger` for sequential animations
- Change `ease` for different animation curves

### Framer Motion
Look for `motion` components:
- Adjust `transition.duration`
- Modify `initial` and `animate` states
- Change `delay` values for timing

## Map Customization

Update the Google Maps embed in `src/pages/Contact.tsx`:
1. Go to Google Maps
2. Search for your location
3. Click "Share" → "Embed a map"
4. Copy the iframe src URL
5. Replace the URL in `Contact.tsx`

## SEO

Update meta tags in `index.html`:
```html
<title>Your Business Name - Your Tagline</title>
<meta name="description" content="Your business description" />
```

## Build and Deploy

```bash
npm run build      # Creates production build in dist/
```

The `dist/` folder can be deployed to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any web server

## Tips

1. **Keep it consistent:** Use the `BUSINESS_NAME` object everywhere instead of hardcoding text
2. **Image optimization:** Compress images before using them
3. **Test responsiveness:** Check the site on mobile, tablet, and desktop
4. **Accessibility:** Ensure all images have proper alt text
5. **Performance:** Keep the total bundle size under 500KB when possible

## Common Customizations

### Remove a Section
Simply delete or comment out the section in the relevant page component.

### Change Animation Speed
Find the `duration` property in motion components or GSAP configs and adjust the value.

### Disable Parallax
Remove or comment out the parallax ref and GSAP parallax code in page components.

### Add Social Media Icons
1. Import the icon from `lucide-react`
2. Add to the Footer component social links section
3. Update `SOCIAL_LINKS` in `data.ts`

## Support

For questions about customization:
- Check component documentation
- Review Tailwind CSS docs: https://tailwindcss.com
- Framer Motion docs: https://www.framer.com/motion
- GSAP docs: https://gsap.com
