# Ambiance Maker - Complete Setup Guide

## 📋 Table of Contents
1. [Quick Start](#quick-start)
2. [Detailed Setup](#detailed-setup)
3. [Customization](#customization)
4. [Deployment](#deployment)
5. [Troubleshooting](#troubleshooting)

---

## 🚀 Quick Start

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🔧 Detailed Setup

### Prerequisites
- **Node.js** 16.x or higher ([Download](https://nodejs.org/))
- **npm** 8.x or higher (comes with Node.js)
- A code editor (VS Code recommended)

### Step-by-Step Installation

#### 1. Check Node.js Installation
```bash
node --version
npm --version
```

#### 2. Extract or Setup Project
- Place all files in your project directory
- Navigate to the project folder in terminal

#### 3. Install Dependencies
```bash
npm install
```
This installs:
- Next.js - React framework
- React - UI library
- Framer Motion - Animations
- Tailwind CSS - Styling
- React Icons - Icons library

#### 4. Environment Setup
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your information:
```
NEXT_PUBLIC_WHATSAPP_NUMBER=your-whatsapp-number
NEXT_PUBLIC_CONTACT_EMAIL=your@email.com
NEXT_PUBLIC_PHONE_NUMBER=+91XXXXXXXXXX
```

#### 5. Start Development Server
```bash
npm run dev
```

Output should show:
```
- ready started server on 0.0.0.0:3000, url: http://localhost:3000
```

---

## 🎨 Customization

### Update Contact Information

**File:** `components/Header.tsx` (Line ~48)
```javascript
href="https://wa.me/YOUR_WHATSAPP_NUMBER"
```

**File:** `components/Contact.tsx` (Around line 200)
```javascript
'📞 +91 YOUR_PHONE_NUMBER'
'📧 your@email.com'
```

**File:** `components/Footer.tsx` (Around line 80)
```javascript
const footerLinks = {
  // Update all links here
}
```

### Customize Colors

**File:** `tailwind.config.js`
```javascript
colors: {
  primary: '#1a1a1a',    // Dark background
  secondary: '#d4af37',   // Gold/accent
  accent: '#f5f5f5',      // Light text
}
```

### Update Homepage Content

**Hero Section:** `components/Hero.tsx`
- Update heading text
- Change description
- Update statistics

**Services:** `components/Services.tsx`
- Modify service titles
- Update descriptions
- Add/remove services

**Design Categories:** `components/DesignCategories.tsx`
- All 14 categories are here
- Each has an icon and label

**Pricing:** `components/Pricing.tsx`
- Update price points
- Modify features list
- Change package names

**Portfolio:** `components/Portfolio.tsx`
- Replace project images
- Update project titles
- Modify filter categories

**Testimonials:** `components/Testimonials.tsx`
- Update client names and roles
- Change testimonial text
- Replace profile images

### Upload Custom Images

1. Place images in `public/` folder
2. Update image paths in components:
```javascript
src="/images/your-image.jpg"
```

Or use external URLs from Unsplash, Pexels, etc.

---

## 🌐 Deployment

### Option 1: Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

### Option 2: Netlify

1. Create production build:
   ```bash
   npm run build
   ```

2. Go to [netlify.com](https://netlify.com)
3. Drag and drop the `.next` and `public` folders
4. Deploy!

### Option 3: Traditional Hosting (Shared/VPS)

1. Build the project:
   ```bash
   npm run build
   ```

2. Start production server:
   ```bash
   npm start
   ```

3. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start npm --name "ambiance-maker" -- start
   ```

---

## 🔗 Integration Guide

### WhatsApp Integration

Update WhatsApp links:
```javascript
// Format: https://wa.me/1234567890?text=message
href="https://wa.me/+919876543210?text=I%20want%20to%20book%20a%20consultation"
```

### Email Form Submission

Install email service:
```bash
npm install nodemailer
```

Create API route `pages/api/send-email.js`:
```javascript
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    // Handle form submission
  }
}
```

### Analytics

Add Google Analytics in `app/layout.tsx`:
```javascript
<script
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'GA_ID');
    `,
  }}
/>
```

---

## ⚠️ Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
# On Mac/Linux:
lsof -ti:3000 | xargs kill -9

# On Windows:
netstat -ano | findstr :3000
taskkill /PID YOUR_PID /F
```

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clean build
npm run build
# If still failing, check Node version
node --version  # Should be 16+
```

### Styling Not Working
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server (Ctrl+C then `npm run dev`)
- Check tailwind.config.js path configurations

### Images Not Loading
- Check image paths (should be relative to `public/`)
- Verify image files exist
- Check console for 404 errors

---

## 📦 Production Checklist

- [ ] Update all contact information
- [ ] Replace placeholder images
- [ ] Update company details
- [ ] Set up email forms
- [ ] Configure WhatsApp number
- [ ] Add Google Analytics
- [ ] Test on mobile devices
- [ ] Check form submissions
- [ ] Optimize images
- [ ] Set up SSL certificate
- [ ] Configure domain
- [ ] Test all links
- [ ] Performance testing

---

## 📞 Support Resources

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)

---

## 🎯 Next Steps

1. **Customize Content** - Update all text and images
2. **Add Domain** - Connect your custom domain
3. **Set Up Analytics** - Track visitor behavior
4. **Optimize Performance** - Use Lighthouse
5. **SEO Optimization** - Add meta tags and schema
6. **Go Live!** - Deploy and promote

---

**Built with ❤️ for beautiful spaces**

Last Updated: 2024
