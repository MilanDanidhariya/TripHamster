# TripHamster - Travel & Destination Wedding Website

A modern, playful yet classy tours & travel website built with Next.js, featuring unique layouts, theme switching, and destination wedding services.

## 🚀 Features

- **Modern Design**: Clean, responsive design with unique layouts
- **Theme System**: Light/Dark/Summer theme switching with CSS variables
- **Destination Weddings**: Specialized wedding planning services
- **Travel Packages**: Curated travel experiences worldwide
- **Interactive Components**: Framer Motion animations and micro-interactions
- **Inquiry System**: Contact forms for trip planning and wedding inquiries
- **SEO Optimized**: Built with Next.js SEO best practices

## 🛠 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS + CSS Variables
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **SEO**: Next SEO

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── destinations/      # Destinations page
│   ├── packages/          # Travel packages page
│   ├── weddings/          # Destination weddings page
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   └── blog/              # Blog page
├── components/            # Reusable components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ThemeSwitcher.tsx
│   ├── HeroCinematic.tsx
│   ├── SearchBarInline.tsx
│   ├── DestinationCard.tsx
│   ├── PackageCard.tsx
│   ├── InquiryForm.tsx
│   └── TestimonialsCarousel.tsx
├── contexts/              # React contexts
│   └── ThemeContext.tsx
├── data/                  # Mock data
│   ├── destinations.ts
│   ├── packages.ts
│   ├── weddings.ts
│   ├── testimonials.ts
│   └── blogs.ts
└── styles/                # Global styles
    ├── globals.css
    └── theme.css
```

## 🎨 Theme System

The website features a sophisticated theme system with three themes:

- **Light Theme**: Clean and bright default theme
- **Dark Theme**: Elegant dark mode for night browsing
- **Summer Theme**: Warm, vibrant colors for summer vibes

Themes are implemented using CSS variables and can be switched dynamically.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd triphamster-nextjs
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📱 Pages Overview

### Home Page
- Hero section with cinematic background
- Search bar for trip planning
- Featured destinations grid
- Customer testimonials carousel

### Destinations
- Filterable grid of travel destinations
- Search and filter functionality
- Detailed destination information

### Packages
- Travel package listings
- Category and difficulty filters
- Package details and pricing

### Weddings
- Destination wedding venues
- Wedding planning process
- Specialized wedding packages

### About
- Company story and timeline
- Team member profiles
- Company values and mission

### Contact
- Contact form with inquiry types
- Company contact information
- FAQ section

### Blog
- Travel tips and guides
- Destination spotlights
- Wedding inspiration

## 🎯 Key Components

### ThemeSwitcher
Dropdown component for switching between light, dark, and summer themes with localStorage persistence.

### HeroCinematic
Full-screen hero section with background video/image and animated elements.

### SearchBarInline
Horizontal search form with destination, dates, and guest selection.

### InquiryForm
Multi-step form for trip planning and wedding inquiries with validation.

### TestimonialsCarousel
Auto-playing carousel with customer reviews and ratings.

## 🎨 Design Features

- **Responsive Design**: Mobile-first approach with breakpoints
- **Smooth Animations**: Framer Motion for page transitions and interactions
- **Glass Effects**: Backdrop blur effects for modern UI
- **Custom Scrollbars**: Themed scrollbars matching the design
- **Focus States**: Accessible focus indicators
- **Loading States**: Skeleton loaders and micro-interactions

## 🔧 Customization

### Adding New Themes
1. Add theme variables to `src/styles/theme.css`
2. Update the ThemeContext to include the new theme
3. Add theme option to ThemeSwitcher component

### Adding New Destinations
1. Add destination data to `src/data/destinations.ts`
2. Update the destination filtering logic if needed

### Customizing Colors
Modify CSS variables in `src/styles/theme.css` to change the color scheme.

## 📦 Deployment

The project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎉 Acknowledgments

- Images from Unsplash
- Icons from Lucide React
- Animations powered by Framer Motion
- Built with Next.js and TailwindCSS

---

**TripHamster** - Making travel dreams come true! 🐹✈️
