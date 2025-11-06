# LuxeSpace Interiors - Project Structure

## Overview
A premium interior design business portfolio website built with React, TypeScript, Tailwind CSS, GSAP, and Framer Motion.

## Key Features
- Fully responsive design with mobile-first approach
- Glass morphism effects throughout the site
- Parallax scrolling effects on hero sections
- GSAP scroll-triggered animations
- Framer Motion page transitions and hover effects
- Clean, modular code architecture
- Centralized business data management

## Technology Stack
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **GSAP** - Advanced animations
- **Framer Motion** - Page transitions and animations
- **React Router DOM** - Client-side routing
- **Lucide React** - Icon library
- **Vite** - Build tool

## Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation with scroll effects
│   ├── Footer.tsx      # Site footer with links
│   ├── GlassCard.tsx   # Glass morphism card component
│   ├── ScrollToTop.tsx # Auto scroll to top on route change
│   └── PageTransition.tsx # Page transition wrapper
│
├── pages/              # Route pages
│   ├── Home.tsx        # Homepage with hero and services
│   ├── About.tsx       # Company story and team
│   ├── Services.tsx    # Detailed service offerings
│   ├── Accessories.tsx # Product showcase (no prices)
│   ├── Contact.tsx     # Contact form and info
│   ├── Terms.tsx       # Terms and conditions
│   └── Privacy.tsx     # Privacy policy
│
├── constants/          # Centralized data
│   └── data.ts         # Business name, services, team, etc.
│
├── types/              # TypeScript type definitions
│   └── index.ts        # Interface definitions
│
├── App.tsx             # Main app component with routing
├── main.tsx            # Entry point
└── index.css           # Global styles and utilities
```

## Business Data Configuration

All business information is centralized in `src/constants/data.ts`:

- **BUSINESS_NAME**: Company name, logo, email, tagline, contact info
- **NAVIGATION_LINKS**: Site navigation structure
- **SERVICES_DATA**: Service offerings with features
- **ACCESSORIES_DATA**: Product catalog
- **TEAM_MEMBERS**: Team profiles
- **TESTIMONIALS**: Client reviews
- **SOCIAL_LINKS**: Social media URLs

## Design Features

### Glass Morphism
- Semi-transparent backgrounds with backdrop blur
- Border highlights for depth
- Hover effects for interactivity

### Parallax Effects
- Background images move at different speeds
- Creates depth and visual interest
- Implemented on all hero sections

### GSAP Animations
- Scroll-triggered number counters
- Staggered text animations
- Smooth parallax scrolling

### Framer Motion
- Page transition animations
- Hover and tap interactions
- Scroll-based reveal animations
- Layout animations for filtering

## Pages Description

### Home
- Hero section with parallax background
- Animated statistics section
- Services overview with glass cards
- Client testimonials
- Call-to-action sections

### About
- Company story and mission
- Core values with icons
- Team member profiles
- Interactive animations

### Services
- Detailed service descriptions
- Alternating image layouts
- Feature lists with checkmarks
- Design process timeline

### Accessories
- Filterable product grid
- Category-based filtering
- Image hover effects
- No pricing (showcase only)

### Contact
- Contact information cards
- Interactive contact form
- Embedded Google Maps
- Business hours display

### Terms & Privacy
- Legal documentation
- Clean, readable layout
- Numbered sections
- Contact information footer

## Color Scheme
- Primary: Amber (600-700)
- Accent: White/Gray
- Dark: Gray (800-900)
- Glass effects with white opacity

## Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## Animation Libraries Usage

### GSAP
- Hero text animations
- Parallax scrolling
- Number counters
- ScrollTrigger integration

### Framer Motion
- Page transitions
- Card animations
- Hover effects
- Layout shifts

## Development Commands

```bash
npm install      # Install dependencies
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Notes
- All images are from Pexels (stock photos)
- Icons from Lucide React
- Smooth scroll behavior enabled globally
- Business name and email used consistently throughout
