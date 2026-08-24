# Apex Brando

A modern, high-performance static website for a social media growth and brand strategy agency.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The site will be available at [http://localhost:5173](http://localhost:5173)

## 📁 Project Structure

```
src/
├── data/              # All website content (edit these files)
│   ├── site.js        # Site configuration
│   ├── navigation.js  # Navigation structure
│   ├── services.js    # Services data
│   ├── caseStudies.js # Case studies
│   ├── blog.js        # Blog posts
│   ├── testimonials.js # Testimonials
│   └── faq.js         # FAQ
├── components/        # React components
├── pages/             # Route pages
├── utils/             # Utility functions
└── styles/            # Global styles
```

## ✏️ Content Management

All content is managed through JavaScript files in `src/data/`. Simply edit these files to update your website.

### Site Settings
Edit `src/data/site.js` to update:
- Site name and tagline
- Contact information
- Social media links
- SEO defaults

### Navigation
Edit `src/data/navigation.js` to:
- Add/remove navigation items
- Reorder menu items
- Configure footer navigation

### Services
Edit `src/data/services.js` to:
- Add new services
- Update service details
- Manage featured services

### Case Studies
Edit `src/data/caseStudies.js` to:
- Add client success stories
- Update metrics and results

### Blog Posts
Edit `src/data/blog.js` to:
- Add new blog posts
- Update existing content

### Homepage Sections
Edit `src/data/homepage.js` to:
- Reorder homepage sections
- Enable/disable sections
- Update section content

## 🎨 Customization

### Colors & Branding
Update colors in `src/styles/globals.css`

### Images
- Place images in `public/` for static assets
- Or `src/assets/` for bundled assets

### Components
Customize React components in `src/components/`

## 📧 Contact Form

The contact form currently simulates submission (logs to console). To enable real form submissions, integrate with a form service:

1. **Formspree** (Recommended)
   - Sign up at https://formspree.io
   - Get your form endpoint
   - Update `src/components/contact/LeadForm.jsx`

2. **Alternative Services**
   - Getform: https://getform.io
   - Web3Forms: https://web3forms.com
   - EmailJS: https://www.emailjs.com

## 🌐 Routes

- `/` - Home
- `/about` - About Us
- `/services` - Services Listing
- `/services/:slug` - Service Details
- `/process` - Our Process
- `/case-studies` - Case Studies
- `/case-studies/:slug` - Case Study Details
- `/blog` - Blog
- `/blog/:slug` - Blog Post
- `/pricing` - Pricing
- `/contact` - Contact Form

## 🚢 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Netlify
1. Run `npm run build`
2. Drag `/dist` folder to Netlify
3. Or connect GitHub for automatic deployments

### Cloudflare Pages
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`

### GitHub Pages
1. Run `npm run build`
2. Deploy `/dist` folder to `gh-pages` branch

## 🛠️ Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 8
- **Routing**: React Router 7
- **Animations**: Framer Motion 12
- **Icons**: Lucide React + React Icons
- **Styling**: CSS Modules

## 📊 Performance

- Production bundle: ~510KB (gzipped: 153KB)
- Fast page loads
- Optimized for Core Web Vitals

## 🔍 SEO

- Static HTML generation
- Per-page meta tags
- Open Graph support
- Twitter Card support
- Semantic HTML

## 📝 License

All rights reserved © Apex Brando

## 🤝 Support

For questions or support, contact: hello@apexbrando.com
