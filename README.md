# Ambiance Maker - Premium Interior Designer Website

A stunning, modern interior designer website built with Next.js, React, and Tailwind CSS. Featuring a premium aesthetic design with smooth animations, responsive layout, and comprehensive functionality for interior design services.

## 🎨 Features

### Design & UI
- ✨ Modern, premium aesthetic with dark theme and gold accents
- 🎯 Fully responsive design (mobile, tablet, desktop)
- 🎬 Smooth animations using Framer Motion
- 🎨 Custom Tailwind CSS for perfect styling
- 📱 Mobile-first approach
- ⚡ Fast loading and optimized performance

### Sections
- **Home/Hero** - Stunning hero section with smooth animations
- **About** - Company story and values
- **Services** - 6 core services with detailed descriptions
- **Design Categories** - 14 design specializations with beautiful icons and hover effects:
  - Bedroom, Kitchen, Bathroom, Sofa, Door, Almari, Hall, Office, Living Room, Dining Room, Modular Kitchen, Wardrobe, Interior Decoration, Furniture Design
- **Portfolio** - Filterable project gallery with 6+ projects
- **Pricing** - Transparent pricing with 3 packages
- **Testimonials** - Client success stories with ratings
- **Consultation Booking** - Free consultation booking form
- **Contact** - Multiple contact methods and business hours
- **Footer** - Complete footer with links and social media

### Features Included
- 🔗 Navigation with smooth scrolling
- 💬 WhatsApp contact integration
- 📅 Consultation booking system
- 📧 Contact form with validation
- 🖼️ Image galleries with hover effects
- ⭐ Rating system for testimonials
- 📱 Mobile responsive forms
- 🎯 SEO-optimized structure
- 🔔 Call-to-action buttons throughout
- 🌟 Hover effects and interactive elements

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd "Ambiance Maker"
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
Ambiance Maker/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About section
│   ├── Services.tsx        # Services section
│   ├── DesignCategories.tsx # Design categories grid
│   ├── Portfolio.tsx       # Portfolio gallery
│   ├── Pricing.tsx         # Pricing section
│   ├── Testimonials.tsx    # Testimonials section
│   ├── Booking.tsx         # Consultation booking
│   ├── Contact.tsx         # Contact section
│   └── Footer.tsx          # Footer
├── public/                 # Static assets
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── tsconfig.json          # TypeScript configuration
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to modify the color scheme:
```javascript
colors: {
  primary: '#1a1a1a',      // Dark background
  secondary: '#d4af37',     // Gold
  accent: '#f5f5f5',        // Light
}
```

### Content
- Update contact information in `Contact.tsx` and `Footer.tsx`
- Modify testimonials in `Testimonials.tsx`
- Update portfolio images and projects in `Portfolio.tsx`
- Change pricing in `Pricing.tsx`

### Images
Replace placeholder images from Unsplash with your own images. Current images are used with React's Image component.

## 📦 Dependencies

- **Next.js** - React framework for production
- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library

## 🌐 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect to Vercel
3. Deploy with one click

### Other Platforms
- AWS
- Netlify
- DigitalOcean
- Heroku

## 📝 Environment Variables

Create a `.env.local` file:
```
NEXT_PUBLIC_WHATSAPP_NUMBER=1234567890
NEXT_PUBLIC_CONTACT_EMAIL=hello@ambiancemaker.com
NEXT_PUBLIC_PHONE_NUMBER=+91XXXXXXXXXX
```

## ✅ Best Practices Implemented

- ✨ Component-based architecture
- 🔄 Server and client components
- 📱 Mobile-first responsive design
- ⚡ Performance optimization
- 🎨 Consistent design system
- 📚 Semantic HTML
- ♿ Accessibility considerations
- 🔍 SEO-friendly structure

## 🎯 Integration Tips

### WhatsApp Integration
Update WhatsApp links in `Header.tsx`, `Booking.tsx`, and `Footer.tsx`:
```javascript
href="https://wa.me/your-number"
```

### Contact Forms
Connect form submissions to your backend service:
- Email service (SendGrid, Nodemailer)
- Database (Firebase, MongoDB)
- Form service (Formspree, Basin)

### Analytics
Add Google Analytics or Vercel Analytics for tracking.

## 🤝 Support

For issues or questions, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)

## 📄 License

This is a premium custom design for Ambiance Maker. All rights reserved.

---

**Built with ❤️ for creating beautiful spaces**
