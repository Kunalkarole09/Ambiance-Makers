# 🚀 QUICK REFERENCE GUIDE - Ambiance Maker

## 📖 Commands

### Installation & Running
```bash
npm install              # Install dependencies
npm run dev             # Start development (http://localhost:3000)
npm run build           # Build for production
npm start               # Run production build
npm run lint            # Run linter
```

### Quick Startup (Windows)
```
Double-click: start-dev.bat
```

### Quick Startup (Mac/Linux)
```bash
chmod +x start-dev.sh
./start-dev.sh
```

---

## 📁 File Locations to Edit

### Company Information
**File**: `config.ts`
```typescript
company: {
  name: 'Ambiance Maker',
  email: 'hello@ambiancemaker.com',
  phone: '+91 XXXXX XXXXX',
  whatsapp: 'https://wa.me/1234567890',
}
```

### WhatsApp Link
**Files**: 
- `components/Header.tsx` (Line 48)
- `components/Booking.tsx` (Line 370)
- `components/Footer.tsx` (Line 380)

### Contact Information
**File**: `components/Contact.tsx`
- Line 200: Phone number
- Line 202: Email
- Line 203: Location

### Colors & Theme
**File**: `tailwind.config.js`
```javascript
colors: {
  primary: '#1a1a1a',
  secondary: '#d4af37',
  accent: '#f5f5f5',
}
```

### Pricing
**File**: `components/Pricing.tsx`
- Lines 10-50: Update tier names and prices

### Services
**File**: `components/Services.tsx`
- Lines 10-30: Modify service titles and descriptions

### Design Categories
**File**: `components/DesignCategories.tsx`
- Lines 12-25: Edit categories list

### Testimonials
**File**: `components/Testimonials.tsx`
- Lines 8-35: Update client testimonials

---

## 🎨 Customization Snippets

### Change Primary Color
```javascript
// In tailwind.config.js
primary: '#your-color-hex'
```

### Update Logo
```jsx
// In components/Header.tsx
<span className="text-xl">Your Logo</span>
```

### Add New Service
```jsx
// In components/Services.tsx
{
  title: 'Your Service',
  description: 'Your description here'
}
```

### Change Hero Image
```jsx
// In components/Hero.tsx
src="your-image-url"
```

---

## 🔗 Navigation Sections

| Section | ID | Component |
|---------|----|---------  |
| Home | #home | Hero.tsx |
| About | #about | About.tsx |
| Services | #services | Services.tsx |
| Categories | #categories | DesignCategories.tsx |
| Portfolio | #portfolio | Portfolio.tsx |
| Pricing | #pricing | Pricing.tsx |
| Testimonials | #testimonials | Testimonials.tsx |
| Booking | #booking | Booking.tsx |
| Contact | #contact | Contact.tsx |

---

## 📦 Important Folders

```
app/              → Next.js pages & layouts
components/       → React components (12 files)
public/           → Static assets (images, etc.)
```

---

## 🎯 Before Deployment Checklist

- [ ] Update company name
- [ ] Update WhatsApp number (3 files)
- [ ] Update email address
- [ ] Update phone number
- [ ] Replace hero image
- [ ] Replace portfolio images
- [ ] Update testimonials
- [ ] Update pricing if needed
- [ ] Test all forms
- [ ] Test on mobile
- [ ] Test on desktop

---

## 🌐 Deployment Services

### Quick Deploy (Recommended)
**Vercel**: https://vercel.com
1. Push code to GitHub
2. Connect Vercel
3. Deploy!

### Alternative Options
- **Netlify**: https://netlify.com
- **AWS**: https://aws.amazon.com
- **DigitalOcean**: https://digitalocean.com

---

## 🐛 Troubleshooting

### Port 3000 in use
```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID YOUR_PID /F

# On Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Dependencies not installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Styles not loading
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server
- Check tailwind.config.js paths

---

## 📊 File Sizes

| Component | Lines |
|-----------|-------|
| Header | ~150 |
| Hero | ~180 |
| About | ~140 |
| Services | ~100 |
| DesignCategories | ~150 |
| Portfolio | ~160 |
| Pricing | ~150 |
| Testimonials | ~140 |
| Booking | ~200 |
| Contact | ~220 |
| Footer | ~180 |

**Total**: ~1,500+ lines of component code + styling

---

## 🔑 Key Technologies

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: React Icons

---

## ⚡ Performance Tips

1. Optimize images (use TinyPNG)
2. Enable compression
3. Use CDN for assets
4. Minimize JavaScript
5. Cache static content

---

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

All components are optimized for these breakpoints!

---

## 🎨 Color Palette Reference

| Color | Value | Usage |
|-------|-------|-------|
| Primary | #1a1a1a | Background |
| Secondary | #d4af37 | Accents |
| Accent | #f5f5f5 | Text |
| Dark | #0f0f0f | Deep backgrounds |
| Light | #fafafa | Light text |

---

## 📞 Quick Contact Info Locations

1. **Header**: WhatsApp button
2. **Booking**: Contact details on right
3. **Contact**: Contact form & hours
4. **Footer**: All links & social
5. **config.ts**: Centralized config

---

## ✨ Animation Classes

```css
.animate-fadeInUp      /* Fade in with upward motion */
.animate-slideInLeft   /* Slide in from left */
.animate-slideInRight  /* Slide in from right */
.animate-float         /* Floating up/down */
.animate-glow          /* Glowing effect */
```

---

## 🚀 Deploy Commands

```bash
# Build for production
npm run build

# Test production build locally
npm start

# Push to GitHub
git add .
git commit -m "Deploy"
git push

# Vercel will auto-deploy!
```

---

## 💡 Pro Tips

1. Use `config.ts` for all content
2. Test on mobile regularly
3. Keep images under 100KB
4. Use descriptive alt text
5. Update metadata for SEO
6. Monitor analytics
7. Get SSL certificate
8. Enable caching

---

## 📖 Documentation Files

- `README.md` - Overview
- `SETUP.md` - Detailed setup
- `CHECKLIST.md` - Implementation guide
- `PROJECT_SUMMARY.md` - Complete summary
- `QUICK_REFERENCE.md` - This file

---

## 🎁 Included Features

✅ Responsive Design  
✅ Dark Theme  
✅ Smooth Animations  
✅ 14 Design Categories  
✅ Portfolio Gallery  
✅ Pricing Plans  
✅ Testimonials  
✅ Booking Form  
✅ Contact Form  
✅ WhatsApp Integration  
✅ SEO Optimized  
✅ Mobile Menu  

---

## 🆘 Need Help?

1. Check **SETUP.md** for detailed guide
2. Check **PROJECT_SUMMARY.md** for overview
3. Refer to component files - they're well-commented
4. Read Next.js documentation
5. Check React documentation

---

## 🎉 You're All Set!

Your Ambiance Maker website is ready to customize and deploy!

**Next Steps**:
1. Run `npm install`
2. Run `npm run dev`
3. Customize content
4. Deploy!

---

**Happy coding! 🚀**
