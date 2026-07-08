# Sanity CMS Setup Guide for Apex Brando

## 📋 Overview

This guide explains how to set up and use Sanity CMS for managing services on the Apex Brando website.

---

## 🚀 Initial Setup

### Step 1: Create a Sanity Project

1. Go to [sanity.io](https://www.sanity.io/)
2. Sign in or create an account
3. Click "Create Project"
4. Choose a project name (e.g., "Apex Brando")
5. Choose a dataset name (e.g., "production")
6. Note down your **Project ID** and **Dataset name**

### Step 2: Configure Environment Variables

1. Create a `.env` file in the project root (same level as `package.json`):

```bash
# Create .env file
cp .env.example .env
```

2. Edit `.env` and add your Sanity credentials:

```env
VITE_SANITY_PROJECT_ID=your_actual_project_id_here
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2024-01-01
```

3. Create `.env` file in the `sanity/` folder:

```bash
cd sanity
# Create .env file
echo SANITY_STUDIO_PROJECT_ID=your_actual_project_id_here > .env
echo SANITY_STUDIO_DATASET=production >> .env
```

### Step 3: Deploy Sanity Studio

```bash
# Navigate to sanity folder
cd sanity

# Install dependencies (if not already done)
npm install

# Deploy the studio
npx sanity deploy
```

You'll be prompted to:
- Choose a studio hostname (e.g., `apex-brando`)
- Your studio will be available at `https://apex-brando.sanity.studio`

---

## 🖥️ Running the Project

### Option 1: Run Both Servers Separately

**Terminal 1 - Frontend (React + Vite):**
```bash
# In project root
npm run dev
```
Frontend will run at: http://localhost:5173/

**Terminal 2 - Sanity Studio:**
```bash
# In sanity folder
cd sanity
npm run dev
```
Sanity Studio will run at: http://localhost:3333/

### Option 2: Use Deployed Studio

If you've deployed your studio, you can access it at:
```
https://your-studio-name.sanity.studio
```

---

## 📝 Adding Services in Sanity Studio

### Access the Studio

1. Open your Sanity Studio URL (local or deployed)
2. Sign in with your Sanity account

### Create a New Service

1. Click **"Service"** in the left sidebar
2. Click **"Create new Service"**
3. Fill in the required fields:

#### Required Fields:
- **Service Title**: e.g., "Content Strategy & Scripting"
- **Slug**: Click "Generate" to auto-create from title
- **Short Description**: Brief description (max 200 characters)
- **Display Order**: Number for ordering (0, 1, 2, etc.)

#### Optional Fields:
- **Icon Name**: Choose from dropdown (FileText, Video, Scissors, etc.)
- **Service Image**: Upload an image (with alt text for accessibility)
- **Overview**: Rich text introduction
- **Hero Headline**: Main headline for service detail page
- **Problem**: What problem does this service solve?
- **Solution**: How does it solve the problem?
- **Process Steps**: Add multiple steps with title and description
- **Benefits**: Add multiple benefits
- **CTA Text**: Custom button text (default: "Explore Service")
- **Featured Service**: Toggle ON to show on Home page
- **SEO Title**: Custom title for search engines
- **SEO Description**: Meta description (max 160 characters)
- **Active**: Toggle to show/hide on website

4. Click **"Publish"** when done

### Managing Services

**To Edit:**
- Click on any service in the list
- Make your changes
- Click "Publish" to save

**To Reorder:**
- Change the "Display Order" number
- Lower numbers appear first
- Publish changes

**To Hide:**
- Toggle "Active" to OFF
- Publish
- Service won't appear on website but data is preserved

**To Feature on Home Page:**
- Toggle "Featured Service" to ON
- Publish
- Service will appear in Home page services preview (max 6)

---

## 🎨 Icon Mapping

Available icon names (must match exactly):
- **FileText** - Document/text icon
- **Video** - Video camera icon
- **Scissors** - Editing/cutting icon
- **Share2** - Social/sharing icon
- **MessageCircle** - Chat/messaging icon
- **TrendingUp** - Growth/analytics icon
- **Users** - People/community icon
- **Zap** - Speed/automation icon

If no icon is selected, a default "Layers" icon will be used.

---

## 🔒 Security Notes

### ⚠️ Important Security Rules:

1. **NEVER commit `.env` files** to version control
2. **NEVER expose write tokens** in the frontend
3. The `.env.example` file should only contain placeholders
4. Frontend uses **read-only** Sanity client
5. Write access is only through Sanity Studio

### What's Safe to Expose:
- ✅ Project ID (public)
- ✅ Dataset name (public)
- ✅ API version (public)

### What's NOT Safe:
- ❌ Write tokens
- ❌ API keys with write permissions
- ❌ User credentials

---

## 🧪 Testing the Integration

### Test Frontend Connection:

1. Start the frontend: `npm run dev`
2. Visit: http://localhost:5173/services
3. You should see:
   - Loading spinner briefly
   - Services from Sanity (if configured)
   - Fallback services (if Sanity not configured)

### Test Home Page Integration:

1. Visit: http://localhost:5173/
2. Scroll to "Our Services" section
3. Should show featured services from Sanity (or fallback)

### Verify Data Flow:

1. Add a new service in Sanity Studio
2. Mark it as "Featured" and "Active"
3. Publish the service
4. Refresh your website
5. New service should appear

---

## 🐛 Troubleshooting

### Services Not Showing

**Check:**
1. Is `.env` configured with correct Project ID and Dataset?
2. Are services marked as "Active" in Sanity Studio?
3. Are services published (not just saved as draft)?
4. Open browser console - any errors?

### "Unable to load services" Error

**Possible causes:**
1. Sanity project ID incorrect
2. Dataset name incorrect
3. No published active services
4. Network/CORS issues

**Solution:**
- Check `.env` values
- Verify Sanity Studio has published services
- Check browser console for specific error

### Studio Not Loading

**Check:**
1. Is `sanity` folder's `.env` configured?
2. Run `npm install` in the `sanity` folder
3. Try deleting `node_modules` and reinstalling

---

## 📦 Initial Service Data

### Recommended Services to Add:

1. **Content Strategy & Scripting**
   - Icon: FileText
   - Order: 0
   - Featured: Yes

2. **Video Production & Shoot Direction**
   - Icon: Video
   - Order: 1
   - Featured: Yes

3. **High-Impact Video Editing**
   - Icon: Scissors
   - Order: 2
   - Featured: Yes

4. **Social Media Account Management**
   - Icon: Share2
   - Order: 3
   - Featured: Yes

5. **Comment & DM Automation**
   - Icon: MessageCircle
   - Order: 4
   - Featured: Yes

6. **Performance Marketing**
   - Icon: TrendingUp
   - Order: 5
   - Featured: Yes

---

## 🔄 Workflow

### Content Manager Workflow:

1. **Access Studio** (local or deployed)
2. **Create/Edit Service**
3. **Set display order** (for sorting)
4. **Toggle featured** (for Home page)
5. **Publish changes**
6. **Verify on website** (auto-updates)

### Developer Workflow:

1. Keep `.env` files updated locally
2. Never commit `.env` to Git
3. Share Project ID with team securely
4. Deploy Studio to make it accessible to non-technical users

---

## 📚 Additional Resources

- [Sanity Documentation](https://www.sanity.io/docs)
- [GROQ Query Language](https://www.sanity.io/docs/groq)
- [Sanity Studio Documentation](https://www.sanity.io/docs/sanity-studio)

---

## ✅ Quick Reference

### Start Development:
```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Sanity Studio  
cd sanity && npm run dev
```

### Deploy Studio:
```bash
cd sanity
npx sanity deploy
```

### Build Frontend for Production:
```bash
npm run build
```

---

**Need Help?** Check the Sanity dashboard or documentation for more details.
