# Quick Start Guide

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The site will be available at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```
Output will be in the `dist/` folder

## First Steps: Customize Your Site

### Change Business Name (2 minutes)
1. Open `src/constants/data.ts`
2. Update the `BUSINESS_NAME` object:
```typescript
export const BUSINESS_NAME = {
  main: "Your Business Name Here",
  logo: "YourLogo",
  email: "support@yourbusiness.com",
  tagline: "Your Tagline",
  phone: "+1 (555) 123-4567",
  address: "Your Address"
};
```
3. Save and refresh - your new name appears everywhere!

### Update Services (5 minutes)
1. Open `src/constants/data.ts`
2. Edit the `SERVICES_DATA` array
3. Change titles, descriptions, and features
4. Add or remove services as needed

### Change Colors (10 minutes)
1. Find and replace throughout the project:
   - `amber-500` → `your-color-500`
   - `amber-600` → `your-color-600`
   - `amber-700` → `your-color-700`
2. Use Tailwind color names: blue, green, red, purple, etc.

### Add Your Logo Image
1. Place your logo in `public/` folder
2. Update `Navbar.tsx` to use `<img>` instead of icon
3. Update favicon in `public/`

## Project Structure

```
src/
├── constants/data.ts     ← Edit business info here
├── components/           ← Reusable UI components
├── pages/               ← Individual page components
├── types/               ← TypeScript types
└── App.tsx              ← Main routing setup
```

## Key Files to Edit

1. **Business Data**: `src/constants/data.ts`
2. **Colors**: Search and replace color names in components
3. **Images**: Update URLs in `data.ts` and page files
4. **Navigation**: Update `NAVIGATION_LINKS` in `data.ts`

## Available Commands

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run typecheck  # Check TypeScript types
npm run lint       # Run ESLint
```

## Pages in Your Site

1. **Home** (`/`) - Hero, services, testimonials
2. **About** (`/about`) - Company story and team
3. **Services** (`/services`) - Detailed services
4. **Accessories** (`/accessories`) - Product showcase
5. **Contact** (`/contact`) - Contact form and info
6. **Terms** (`/terms`) - Terms and conditions
7. **Privacy** (`/privacy`) - Privacy policy

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **GSAP** - Advanced animations
- **Framer Motion** - Transitions
- **React Router** - Navigation
- **Lucide React** - Icons
- **Vite** - Build tool

## Common Tasks

### Add a New Page
1. Create file in `src/pages/NewPage.tsx`
2. Add to `NAVIGATION_LINKS` in `data.ts`
3. Add route in `src/App.tsx`

### Change an Image
1. Find image URL in component
2. Replace with new Pexels URL or your own
3. Keep images around 800-1200px wide

### Add a Team Member
1. Open `src/constants/data.ts`
2. Add object to `TEAM_MEMBERS` array
3. Appears automatically on About page

### Modify Contact Form
1. Edit `src/pages/Contact.tsx`
2. Update form fields as needed
3. Add form submission logic

## Deployment

### Build Site
```bash
npm run build
```

### Deploy `dist/` folder to:
- **Netlify**: Drag and drop `dist/` folder
- **Vercel**: Connect GitHub repo
- **GitHub Pages**: Deploy `dist/` to gh-pages branch
- **Any Web Server**: Upload `dist/` contents

## Getting Help

- **Code Documentation**: See `PROJECT_STRUCTURE.md`
- **Customization**: See `CUSTOMIZATION_GUIDE.md`
- **Feature List**: See `FEATURES.md`

## Tips for Success

1. **Test on Mobile**: Always check responsiveness
2. **Optimize Images**: Compress before using
3. **Keep it Simple**: Don't over-customize at first
4. **Use Constants**: Reference `BUSINESS_NAME` everywhere
5. **Check Console**: Look for errors during development

## What's Already Done

- ✅ Fully responsive design
- ✅ Glass morphism effects
- ✅ Parallax scrolling
- ✅ GSAP animations
- ✅ Framer Motion effects
- ✅ 7 complete pages
- ✅ Contact form layout
- ✅ Google Maps integration
- ✅ Clean, organized code
- ✅ TypeScript types
- ✅ Icon system
- ✅ Navigation system
- ✅ Footer with links
- ✅ Production ready

## Next Steps

1. Update business information in `data.ts`
2. Replace placeholder images with your own
3. Customize colors to match brand
4. Add your logo
5. Test on different devices
6. Build and deploy

## Support Resources

- Tailwind CSS: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion
- GSAP: https://gsap.com/docs
- React Router: https://reactrouter.com
- Lucide Icons: https://lucide.dev

---

**Ready to go?** Start with editing `src/constants/data.ts` and see the magic happen!
