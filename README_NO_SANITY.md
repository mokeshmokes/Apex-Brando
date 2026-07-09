# Apex Brando - Static Data Version

**Status**: ✅ Running Successfully  
**Frontend**: http://localhost:5173/

---

## Overview

This is the **Sanity-free version** of Apex Brando. All CMS features have been removed and replaced with static data in JavaScript files.

---

## Quick Start

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
src/
├── data/                    # Static content (edit these!)
│   ├── services.js         # 6 services
│   ├── caseStudies.js      # 2 case studies
│   ├── packages.js         # 1 pricing package
│   └── siteSettings.js     # Site configuration
│
├── pages/                   # Main pages
│   ├── ServiceDetails.jsx  # Individual service pages
│   ├── CaseStudyDetails.jsx # Individual case study pages
│   └── Pricing.jsx          # Pricing page
│
├── components/              # Reusable components
│   ├── layout/             # Navbar, Footer
│   ├── home/               # Homepage sections
│   ├── services/           # Service components
│   ├── results/            # Case study components
│   └── pricing/            # Pricing components
│
└── utils/                   # Utilities
    └── iconMap.js          # Icon mapping
```

---

## Available Content

### Services (6)
1. **Social Media Management** - Full details available
2. **Content Marketing**
3. **SEO Optimization**
4. **Brand Strategy**
5. **Email Marketing**
6. **Web Design & Development**

### Case Studies (2)
1. **E-Commerce Brand Growth**
   - 300% revenue growth
   - 250% traffic increase
   - 45% conversion improvement

2. **B2B Lead Generation**
   - 500+ qualified leads
   - $2M pipeline value
   - -60% cost per lead

### Pricing (1 Package)
- **Monthly Unlimited Design & Branding**
- $4,995/month
- Unlimited requests & revisions
- 1-2 day turnaround

---

## How to Edit Content

### 1. Edit Services
File: `src/data/services.js`

```javascript
{
    _id: 'service-1',
    title: 'Your Service Name',
    slug: 'your-service-name',
    shortDescription: 'Brief description',
    iconName: 'Target', // Lucide React icon name
    active: true,
    isFeatured: true,
    displayOrder: 1,
    // Add full service details...
}
```

### 2. Edit Case Studies
File: `src/data/caseStudies.js`

```javascript
{
    _id: 'case-study-1',
    title: 'Your Case Study',
    slug: 'your-case-study',
    client: 'Client Name',
    industry: 'Industry',
    shortDescription: '...',
    challenge: '...',
    solution: '...',
    results: '...',
    metrics: [
        { label: 'Growth', value: '200%', trend: 'up' }
    ]
}
```

### 3. Edit Pricing
File: `src/data/packages.js`

```javascript
{
    title: 'Package Name',
    monthlyPrice: 4995,
    features: {
        included: [...],
        excluded: [...]
    }
}
```

### 4. Edit Site Settings
File: `src/data/siteSettings.js`

```javascript
{
    siteName: 'Your Company',
    contact: {
        email: 'hello@company.com',
        phone: '+1 555 123 4567',
        // ...
    },
    social: {
        instagram: 'https://...',
        // ...
    }
}
```

---

## What Was Removed

### Dependencies
- ❌ `@portabletext/react`
- ❌ `@sanity/client`
- ❌ `@sanity/image-url`

### Files
- ❌ `src/components/common/PortableText.jsx`
- ❌ All Sanity queries and client code

### Environment Variables
- ❌ `VITE_SANITY_PROJECT_ID`
- ❌ `VITE_SANITY_DATASET`
- ❌ `VITE_SANITY_API_VERSION`

---

## Benefits

✅ **No CORS Issues** - No external API calls  
✅ **Faster Loading** - No network requests  
✅ **Simpler Deployment** - No CMS credentials  
✅ **Lower Costs** - No CMS subscription  
✅ **Full Control** - Direct file access  

---

## Trade-offs

⚠️ **Code Changes Required** - Edit JS files for content  
⚠️ **Rebuild Needed** - Changes require `npm run build`  
⚠️ **No Admin UI** - No visual editor  
⚠️ **Technical Skills** - Requires code editing  

---

## Deployment

### Build
```bash
npm run build
```

### Output
The `dist/` folder contains your production-ready files.

### Deploy To
- Vercel
- Netlify
- GitHub Pages
- Any static hosting

### No Environment Variables Needed
Since there's no CMS, you don't need to configure any environment variables for content.

---

## Available Icons

Icons from **Lucide React**:
- `MessageSquare`
- `FileText`
- `Search`
- `Target`
- `Mail`
- `Code`
- `TrendingUp`
- `Users`
- `Zap`
- `Award`

Add more in `src/utils/iconMap.js`

---

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Changes Not Showing
1. Stop the dev server (Ctrl+C)
2. Restart: `npm run dev`
3. Hard refresh browser (Ctrl+Shift+R)

---

## Support

For questions about editing content:
1. Check the data files in `src/data/`
2. Follow the examples already there
3. Make sure to use valid JavaScript syntax

---

## Next Steps

1. ✅ Server running at http://localhost:5173/
2. ✅ Test all pages work
3. ✅ Edit content as needed
4. ✅ Build and deploy

---

**All Sanity features successfully removed!** 🎉

No CMS, no CORS, no external dependencies.
