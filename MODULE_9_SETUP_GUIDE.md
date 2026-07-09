# MODULE 9 SETUP GUIDE — CONTACT & LEAD SYSTEM

## 📋 OVERVIEW

This guide will help you set up the complete contact form system with:
- **Supabase** - Database for storing leads
- **Resend** - Email notifications
- **Vercel** - Serverless API deployment

---

## 🔧 PREREQUISITES

1. **Supabase Account** - https://supabase.com
2. **Resend Account** - https://resend.com
3. **Vercel Account** - https://vercel.com (for deployment)

---

## PART 1: SUPABASE SETUP

### Step 1: Create Supabase Project

1. Go to https://supabase.com/dashboard
2. Click "New Project"
3. Enter project details:
   - Name: `apex-brando` (or your choice)
   - Database Password: (generate a strong password)
   - Region: Choose closest to your users
4. Wait for project to be created (~2 minutes)

### Step 2: Run Database Migration

1. In your Supabase project, go to **SQL Editor**
2. Click "New Query"
3. Copy the entire contents of `supabase_migration_contact_leads.sql`
4. Paste into the SQL editor
5. Click "Run" or press `Ctrl/Cmd + Enter`
6. Verify success message appears

### Step 3: Verify Table Creation

Run this query to verify:
```sql
SELECT table_name, column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'contact_leads'
ORDER BY ordinal_position;
```

You should see all 14 columns listed.

### Step 4: Get Supabase Credentials

1. Go to **Project Settings** → **API**
2. Copy these values:
   - **URL** (Project URL)
   - **service_role key** (⚠️ KEEP THIS SECRET!)

---

## PART 2: RESEND SETUP

### Step 1: Create Resend Account

1. Go to https://resend.com
2. Sign up for free account
3. Verify your email address

### Step 2: Add Your Domain (Optional but Recommended)

For production use, add your custom domain:

1. Go to **Domains** in Resend dashboard
2. Click "Add Domain"
3. Enter your domain (e.g., `apexbrando.com`)
4. Add the provided DNS records to your domain provider
5. Wait for verification (usually 5-15 minutes)

**OR** use Resend's testing domain for now:
- From: `onboarding@resend.dev`
- Limited to 100 emails/day

### Step 3: Get Resend API Key

1. Go to **API Keys** in Resend dashboard
2. Click "Create API Key"
3. Name: "Apex Brando Contact Form"
4. Permission: "Sending access"
5. Copy the API key (⚠️ KEEP THIS SECRET!)

---

## PART 3: LOCAL DEVELOPMENT SETUP

### Step 1: Create .env File

Create a `.env` file in the project root (never commit this!):

```env
# Frontend (Sanity CMS - existing)
VITE_SANITY_PROJECT_ID=your_sanity_project_id
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2024-01-01

# Backend (SERVER-SIDE ONLY - never prefix with VITE_)
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
RESEND_API_KEY=re_your_resend_api_key_here
CLIENT_NOTIFICATION_EMAIL=your@business-email.com
RESEND_FROM_EMAIL=noreply@yourdomain.com
```

### Step 2: Install Vercel CLI (for local API testing)

```bash
npm install -g vercel
```

### Step 3: Test API Locally

```bash
# Start Vite dev server
npm run dev

# In another terminal, start Vercel dev server for API
vercel dev
```

The Vercel dev server will:
- Serve your frontend at `http://localhost:3000`
- Run API functions at `http://localhost:3000/api/contact`
- Load environment variables from `.env`

### Step 4: Test Contact Form

1. Go to `http://localhost:3000/contact`
2. Fill out the form with test data
3. Submit the form
4. Check:
   - Form shows success message
   - Supabase has new row in `contact_leads` table
   - Email notification received (check spam folder)

---

## PART 4: VERCEL DEPLOYMENT

### Step 1: Push Code to GitHub

```bash
git add .
git commit -m "Add MODULE 9 - Contact & Lead System"
git push origin main
```

### Step 2: Import Project to Vercel

1. Go to https://vercel.com/dashboard
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: **Vite**
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist`

### Step 3: Add Environment Variables

In Vercel project settings → **Environment Variables**, add:

```
SUPABASE_URL = https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY = your_service_role_key
RESEND_API_KEY = re_your_resend_api_key
CLIENT_NOTIFICATION_EMAIL = your@business-email.com
RESEND_FROM_EMAIL = noreply@yourdomain.com
```

⚠️ **IMPORTANT**:
- DO NOT prefix these with `VITE_`
- These are server-side secrets only
- Never expose in browser code

### Step 4: Deploy

1. Click "Deploy"
2. Wait for deployment to complete
3. Visit your deployed site at `https://your-site.vercel.app`
4. Test the contact form

---

## PART 5: TESTING CHECKLIST

### Database Testing

- [ ] Table `contact_leads` exists
- [ ] All 14 columns present
- [ ] Row Level Security (RLS) enabled
- [ ] Can insert via service-role key
- [ ] Cannot query table publicly (should fail)

### Email Testing

- [ ] Domain verified in Resend (or using test domain)
- [ ] API key has "Sending access" permission
- [ ] Test email sent successfully
- [ ] Email received in inbox (check spam)
- [ ] HTML email renders correctly
- [ ] Plain text fallback works

### Form Testing

Test these scenarios:

- [ ] **Valid submission** - Success message appears
- [ ] **Missing required field** - Error shown
- [ ] **Invalid email** - Error shown
- [ ] **Invalid phone** - Error shown
- [ ] **Very short challenge/goal** - Error shown
- [ ] **Rapid double-click** - Cooldown prevents duplicate
- [ ] **Honeypot triggered** - Silently accepts (fake success)
- [ ] **Network error** - User-friendly message shown
- [ ] **Supabase down** - Error shown, lead not saved
- [ ] **Resend down** - Lead saved, no email sent (success shown)

### Security Testing

- [ ] **No secrets in frontend code** (check browser DevTools → Sources)
- [ ] **No secrets in network responses** (check Network tab)
- [ ] **Cannot directly query Supabase** (test with anon key)
- [ ] **Cannot call Resend from browser** (CORS error expected)
- [ ] **Honeypot catches bots** (fill hidden field)
- [ ] **Payload size limit enforced** (send huge request)

### Accessibility Testing

- [ ] **Keyboard-only navigation** works
- [ ] **Screen reader** announces errors
- [ ] **Focus states visible** on all inputs
- [ ] **Error messages** associated with fields
- [ ] **Labels** properly connected to inputs
- [ ] **Required fields** clearly indicated

### Responsive Testing

- [ ] **Desktop** (1440px+) - Form fits
- [ ] **Laptop** (1024px-1440px) - No overflow
- [ ] **Tablet** (768px-1024px) - Touch-friendly
- [ ] **Mobile** (< 768px) - Vertical stack, proper keyboards

---

## PART 6: SECURITY BEST PRACTICES

### ✅ DO

- ✅ Use `SUPABASE_SERVICE_ROLE_KEY` only in serverless function
- ✅ Use `RESEND_API_KEY` only in serverless function
- ✅ Validate all input server-side
- ✅ Sanitize user input before email
- ✅ Enable Row Level Security on Supabase
- ✅ Keep `.env` in `.gitignore`
- ✅ Use environment variables in Vercel dashboard
- ✅ Implement honeypot spam protection
- ✅ Add submission cooldown

### ❌ DON'T

- ❌ Never prefix server secrets with `VITE_`
- ❌ Never expose secrets in browser code
- ❌ Never commit `.env` to Git
- ❌ Never trust frontend validation alone
- ❌ Never log secrets to console
- ❌ Never return internal errors to users
- ❌ Never allow direct database access from browser
- ❌ Never call Resend API from React

---

## PART 7: MONITORING & MAINTENANCE

### View Leads in Supabase

1. Go to Supabase dashboard
2. Click **Table Editor**
3. Select `contact_leads` table
4. View all submissions with filters

### Check Email Delivery

1. Go to Resend dashboard
2. Click **Logs**
3. View all sent emails
4. Check delivery status
5. View email content

### Monitor Errors

In Vercel dashboard:
1. Go to **Logs**
2. Filter by errors
3. Check API function logs
4. Debug issues

---

## PART 8: TROUBLESHOOTING

### "Submission failed" Error

**Possible causes:**
1. Missing environment variables
2. Incorrect Supabase credentials
3. Database table not created
4. Row Level Security blocking insert

**Solution:**
- Check Vercel environment variables
- Verify Supabase credentials
- Re-run SQL migration
- Confirm using service-role key (not anon key)

### Email Not Received

**Possible causes:**
1. Incorrect Resend API key
2. Domain not verified
3. Email in spam folder
4. Wrong CLIENT_NOTIFICATION_EMAIL

**Solution:**
- Check Resend dashboard for logs
- Verify domain in Resend
- Check spam/junk folder
- Confirm EMAIL variables in Vercel

### "CORS Error" When Testing Locally

**Cause:** API not running on same origin

**Solution:**
- Use `vercel dev` instead of just `npm run dev`
- Or use relative URL `/api/contact` (not absolute)

### Honeypot Not Working

**Cause:** Field name mismatch

**Solution:**
- Confirm `HONEYPOT_FIELD_NAME` matches in:
  - `src/utils/contactConstants.js`
  - `api/contact.js`

### Duplicate Leads Created

**Cause:** Rapid re-submission

**Already protected by:**
- Frontend cooldown (3 seconds)
- Server-side duplicate check (5 minutes)

**Additional solution:**
- Increase `SUBMISSION_COOLDOWN` in constants
- Add stricter server-side deduplication

---

## PART 9: FUTURE ENHANCEMENTS

### Immediate Next Steps

- [ ] Add real business email to `CLIENT_NOTIFICATION_EMAIL`
- [ ] Configure custom domain in Resend
- [ ] Set up email templates in Resend dashboard
- [ ] Add Slack/Discord webhook for lead notifications
- [ ] Create admin dashboard for lead management

### Optional Improvements

- [ ] Add reCAPTCHA v3 for advanced spam protection
- [ ] Implement rate limiting at API level
- [ ] Add Telegram/WhatsApp instant notifications
- [ ] Create automated email responses to leads
- [ ] Build lead scoring system
- [ ] Connect to CRM (HubSpot, Pipedrive, etc.)

---

## SUPPORT CONTACTS

### Supabase

- Documentation: https://supabase.com/docs
- Support: https://supabase.com/dashboard/support

### Resend

- Documentation: https://resend.com/docs
- Support: support@resend.com

### Vercel

- Documentation: https://vercel.com/docs
- Support: https://vercel.com/support

---

## ✅ SETUP COMPLETE CHECKLIST

Before going live:

- [ ] Supabase project created
- [ ] Database table created and verified
- [ ] Supabase RLS enabled
- [ ] Resend account created
- [ ] Domain verified in Resend (or using test domain)
- [ ] Resend API key generated
- [ ] Environment variables configured in Vercel
- [ ] Code deployed to Vercel
- [ ] Contact form tested (valid submission)
- [ ] Lead appears in Supabase
- [ ] Email notification received
- [ ] Error handling tested
- [ ] Mobile responsive tested
- [ ] Accessibility tested
- [ ] Security tested (no exposed secrets)
- [ ] Previous modules (1-8) still working

---

**Status**: Ready for production after completing setup steps above

**Questions?** Check MODULE_9_COMPLETE.md for full implementation details
