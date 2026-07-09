# SANITY CMS - QUICK START GUIDE

**Project**: Apex Brando  
**Project ID**: cbwnf781  
**Dataset**: product  

---

## 🚀 GET STARTED IN 3 STEPS

### Step 1: Start Sanity Studio

```bash
cd sanity
npm run dev
```

Open: **http://localhost:3333/**

### Step 2: Log In

- Click "Sign In"
- Use GitHub, Google, or Email
- Grant permissions to project `cbwnf781`

### Step 3: Create Content

In the Studio sidebar, create:

1. **Services** (3-6 documents)
   - Add title, description, slug
   - Set `active = true`
   - Click **"Publish"**

2. **Case Studies** (2-3 documents)
   - Add client, challenge, results
   - Set `active = true` and `featured = true`
   - Click **"Publish"**

3. **Pricing Package** (1 document)
   - Add package name, price, features
   - Set `active = true`
   - Click **"Publish"**

4. **Site Settings** (1 document)
   - Add contact info (optional)
   - Click **"Publish"**

---

## 🌐 Start Frontend

In a new terminal:

```bash
npm run dev
```

Open: **http://localhost:5173/**

---

## ✅ Verify It Works

Visit these pages:
- `/services` - Should show service cards
- `/services/your-slug` - Should show service details
- `/results` - Should show case studies
- `/pricing` - Should show package

---

## ⚠️ If You See CORS Error

1. Go to https://www.sanity.io/manage
2. Select project `cbwnf781`
3. Settings → API → CORS Origins
4. Add: `http://localhost:5173`
5. Save

---

## 📝 Required Service Slugs

Create services with these slugs:
- `content-strategy`
- `video-production`
- `video-editing`
- `social-media-management`
- `dm-automation`
- `performance-marketing`

---

## 🎯 Important Notes

- ✅ Always click **"Publish"** (not just "Save")
- ✅ Set `active = true` on all documents
- ✅ Generate slugs from titles
- ✅ Add at least one featured case study

---

**Need more details?** See `SANITY_CONNECTION_REPORT.md`

**Studio**: http://localhost:3333/  
**Website**: http://localhost:5173/
