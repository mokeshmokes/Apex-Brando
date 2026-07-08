# APEX BRANDO - TESTING GUIDE

## 🧪 How to Test the Completed Work

### 🚀 Quick Start

1. **Dev server is already running** at: http://localhost:5173/
2. Open your browser and visit the URL
3. Follow the testing checklist below

---

## ✅ MODULE 1 TESTING CHECKLIST

### Theme System
- [ ] Click the sun/moon icon in the navbar
- [ ] Theme should switch smoothly
- [ ] All colors should adapt properly
- [ ] Refresh the page - theme should persist
- [ ] Open DevTools → Application → Local Storage → Check `apex-brando-theme`

### Navigation (Desktop)
- [ ] All menu items visible
- [ ] Hover over "Services" - dropdown should appear
- [ ] Click any navigation link - page should change
- [ ] Active page should be highlighted
- [ ] Scroll down - navbar should get shadow/border

### Navigation (Mobile)
- [ ] Resize browser to < 1024px width
- [ ] Hamburger menu icon should appear
- [ ] Click hamburger - menu slides in
- [ ] Click "Services" - dropdown expands
- [ ] Click any link - menu closes
- [ ] Page changes correctly

### Footer
- [ ] Scroll to bottom
- [ ] All columns display correctly
- [ ] Social media icons present
- [ ] Links are clickable
- [ ] Responsive layout (test on mobile)

### Routes
Test each route by clicking or entering URL:
- [ ] `/` - Home page
- [ ] `/about` - About placeholder
- [ ] `/services` - Services placeholder
- [ ] `/services/content-strategy` - Service detail placeholder
- [ ] `/process` - Process placeholder
- [ ] `/results` - Results placeholder
- [ ] `/pricing` - Pricing placeholder
- [ ] `/contact` - Contact placeholder
- [ ] `/random-invalid-url` - Should show 404 page

### 404 Page
- [ ] Visit `/invalid-page`
- [ ] 404 page displays with big "404"
- [ ] "Go to Homepage" button works
- [ ] "Go Back" button works

---

## ✅ MODULE 2 TESTING CHECKLIST

### Hero Section
- [ ] "10X Revenue Blueprint" title visible
- [ ] Two CTA buttons present
- [ ] "Book a Strategy Call" button prominent
- [ ] Trust indicators show metrics (₹2.5Cr+, 100+, 10X)
- [ ] Animations fade in smoothly
- [ ] Badge at top ("Trusted by 100+ Growing Businesses")

### Problem Section
- [ ] Four problem cards display
- [ ] Each card has an icon
- [ ] Hover over card - slight elevation
- [ ] Bottom message: "You have the value..."
- [ ] Animations stagger on scroll

### Blueprint Section
- [ ] Four numbered steps (01, 02, 03, 04)
- [ ] Each step has icon
- [ ] Connectors between steps (desktop)
- [ ] Hover effect moves card right
- [ ] CTA box at bottom

### Growth Strategy Section
- [ ] Three stages display
- [ ] "Stage 1", "Stage 2", "Stage 3" badges
- [ ] Icons for each stage
- [ ] Arrows between stages
- [ ] Orange result box at bottom
- [ ] Hover effect lifts cards

### Services Preview
- [ ] Six service cards display
- [ ] Each card has icon and description
- [ ] Hover over card - lifts up
- [ ] Click card - navigates to service detail page
- [ ] "Learn More" link has arrow
- [ ] "View All Services" button at bottom

### Why Apex Brando
- [ ] Six reasons listed
- [ ] Check mark icons
- [ ] Side-by-side layout
- [ ] Hover effect on each reason
- [ ] Orange CTA box at bottom
- [ ] "Book Your Strategy Call" button

### Final CTA
- [ ] Large dark gradient card
- [ ] "Ready to Scale?" label
- [ ] Main title: "Let's Build Your 10X Growth System"
- [ ] Two buttons (primary and outline)
- [ ] Three trust checkmarks at bottom
- [ ] Radial gradient effect visible

---

## 📱 RESPONSIVE TESTING

### Desktop (> 1024px)
- [ ] Navbar shows all items horizontally
- [ ] All sections use full width
- [ ] Grid layouts show multiple columns
- [ ] Footer shows 4 columns
- [ ] CTAs side-by-side

### Tablet (768px - 1024px)
- [ ] Navbar switches to hamburger menu
- [ ] Sections remain readable
- [ ] Grids collapse to 2 columns
- [ ] Footer shows 2 columns
- [ ] Touch targets adequate

### Mobile (< 768px)
- [ ] All sections stack vertically
- [ ] Text remains readable
- [ ] Buttons full-width where appropriate
- [ ] Images scale properly
- [ ] Navigation smooth
- [ ] No horizontal scroll

### Test These Specific Widths:
- [ ] 375px (iPhone SE)
- [ ] 414px (iPhone Pro Max)
- [ ] 768px (iPad)
- [ ] 1024px (iPad Pro)
- [ ] 1440px (Desktop)

---

## 🎨 THEME TESTING

### Light Theme
- [ ] Background is white
- [ ] Text is dark
- [ ] Cards have subtle borders
- [ ] Shadows visible
- [ ] Orange accent pops
- [ ] Gradient readable

### Dark Theme
- [ ] Background is dark
- [ ] Text is light
- [ ] Cards have darker borders
- [ ] Shadows adjusted
- [ ] Orange accent still pops
- [ ] Gradient adjusted properly

### Theme Transition
- [ ] Toggle happens smoothly
- [ ] No jarring color flashes
- [ ] All elements transition
- [ ] No broken styles
- [ ] Icons change (sun ↔ moon)

---

## ⚡ ANIMATION TESTING

### Scroll Animations
- [ ] Hero fades in on load
- [ ] Problem cards stagger in
- [ ] Blueprint steps slide in
- [ ] Growth stages scale up
- [ ] Services grid staggers
- [ ] Why section slides in
- [ ] Final CTA fades up

### Hover Animations
- [ ] Navigation links
- [ ] Buttons scale slightly
- [ ] Service cards lift
- [ ] Problem cards elevate
- [ ] Footer social icons
- [ ] Theme toggle

### Page Transitions
- [ ] Click between pages
- [ ] Smooth fade transition
- [ ] No jank or stutter
- [ ] Content loads properly

---

## 🔗 LINK TESTING

### Internal Links
- [ ] All navbar links work
- [ ] Footer quick links work
- [ ] Footer service links work
- [ ] Service cards link properly
- [ ] CTA buttons navigate correctly
- [ ] Logo links to home

### Button CTAs
Test these buttons:
- [ ] Hero "Book a Strategy Call" → `/contact`
- [ ] Hero "See How We Scale Brands" → `/results`
- [ ] Services "View All Services" → `/services`
- [ ] Why Apex "Book Your Strategy Call" → `/contact`
- [ ] Final CTA "Book a Strategy Call" → `/contact`
- [ ] Final CTA "See Our Process" → `/process`

### Service Card Links
- [ ] Content Strategy → `/services/content-strategy`
- [ ] Video Production → `/services/video-production`
- [ ] Video Editing → `/services/video-editing`
- [ ] Social Media Management → `/services/social-media-management`
- [ ] DM Automation → `/services/dm-automation`
- [ ] Performance Marketing → `/services/performance-marketing`

---

## 🐛 COMMON ISSUES TO CHECK

### Console Errors
- [ ] Open DevTools (F12)
- [ ] Check Console tab
- [ ] Should have no red errors
- [ ] Warnings are okay

### Performance
- [ ] Scroll feels smooth
- [ ] Animations don't lag
- [ ] No layout shift on load
- [ ] Images load quickly
- [ ] No flashing content

### Layout Issues
- [ ] No content overflow
- [ ] No horizontal scroll
- [ ] Cards align properly
- [ ] Spacing consistent
- [ ] Typography readable

---

## 📊 WHAT TO LOOK FOR

### ✅ Good Signs
- Smooth scrolling
- Clear typography
- Prominent CTAs
- Consistent spacing
- Professional appearance
- Intuitive navigation
- Fast interactions

### 🚨 Red Flags
- Console errors
- Broken links
- Missing images
- Layout breaks
- Slow animations
- Unreadable text
- Broken responsive

---

## 🎯 CONVERSION ELEMENTS TO VERIFY

### Trust Indicators
- [ ] Metric numbers visible (₹2.5Cr+, 100+, 10X)
- [ ] "Trusted by 100+" badge in hero
- [ ] "No long-term contracts" in final CTA
- [ ] "Proven Track Record" in Why section

### CTAs
- [ ] High contrast buttons
- [ ] Clear action words
- [ ] Icons reinforce meaning
- [ ] Multiple touchpoints throughout
- [ ] Primary CTA most prominent

### Value Propositions
- [ ] "10X Revenue Blueprint" clear
- [ ] Three-stage strategy explained
- [ ] Service benefits listed
- [ ] Differentiators highlighted
- [ ] ROI-focused language used

---

## 📸 SCREENSHOT TESTING

Take screenshots of:
1. Hero section (desktop & mobile)
2. Full home page scroll (desktop)
3. Mobile navigation menu open
4. Service cards hover state
5. Dark theme vs light theme comparison

---

## ✅ APPROVAL CRITERIA

Before approving, ensure:
- [ ] All sections display correctly
- [ ] No broken links or 404s
- [ ] Theme toggle works perfectly
- [ ] Mobile experience smooth
- [ ] Animations subtle and smooth
- [ ] CTAs clear and clickable
- [ ] Content readable in both themes
- [ ] Professional appearance
- [ ] Fast and responsive
- [ ] No console errors

---

## 🆘 TROUBLESHOOTING

### If something doesn't work:

**Issue: Links don't work**
- Check if dev server is running
- Refresh the browser
- Clear browser cache

**Issue: Styles look broken**
- Hard refresh (Ctrl + Shift + R)
- Check if CSS files imported
- Verify theme is set

**Issue: Animations jerky**
- Check browser performance
- Try in a different browser
- Verify GPU acceleration enabled

**Issue: Mobile menu won't open**
- Check browser width < 1024px
- Try clicking hamburger icon
- Refresh page

---

## 📝 FEEDBACK CHECKLIST

When providing feedback, please note:
1. Which section/component?
2. What device/browser?
3. Light or dark theme?
4. What's the issue?
5. Expected vs actual behavior?
6. Screenshot if possible?

---

## ✅ FINAL CHECK

Once testing is complete:
- [ ] All MODULE 1 tests passed
- [ ] All MODULE 2 tests passed
- [ ] Responsive tests passed
- [ ] Theme tests passed
- [ ] Animation tests passed
- [ ] Link tests passed
- [ ] No critical issues found

**If all checks pass: ✅ READY TO APPROVE MODULE 2**

**If issues found: 🔄 Note them for fixes**

---

**Testing URL**: http://localhost:5173/  
**Expected Time**: 15-20 minutes for thorough testing  
**Browsers to Test**: Chrome, Firefox, Safari (if available)
