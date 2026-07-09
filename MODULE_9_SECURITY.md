# MODULE 9 SECURITY DOCUMENTATION

## 🔐 SECURITY OVERVIEW

This document explains the security measures implemented in the Contact & Lead System.

---

## THREAT MODEL

### What We're Protecting
1. **API Keys** - Supabase service-role key, Resend API key
2. **Lead Data** - Personal information, business details
3. **Email Access** - Client notification system
4. **Database** - Prevent unauthorized access
5. **Form** - Prevent spam and abuse

### Potential Threats
1. **Secret Exposure** - Keys visible in browser code
2. **Data Breach** - Unauthorized database access
3. **Spam Attacks** - Bot submissions
4. **XSS Attacks** - Malicious scripts in form fields
5. **SQL Injection** - Database manipulation
6. **Email Spoofing** - Fake lead notifications
7. **DoS Attacks** - Form submission flooding

---

## SECURITY LAYERS

### Layer 1: Frontend Security

#### Environment Variable Protection
**Problem**: Secrets exposed in browser code
**Solution**: Never prefix server secrets with `VITE_`

**✅ Safe (Frontend)**:
```env
VITE_SANITY_PROJECT_ID=xyz
VITE_SANITY_DATASET=production
```

**❌ Dangerous (Server-only)**:
```env
# NEVER do this:
VITE_SUPABASE_SERVICE_ROLE_KEY=xyz  # ❌ EXPOSED!
VITE_RESEND_API_KEY=xyz             # ❌ EXPOSED!
```

**✅ Correct (Server-only)**:
```env
SUPABASE_SERVICE_ROLE_KEY=xyz  # ✅ Safe
RESEND_API_KEY=xyz             # ✅ Safe
```

#### Input Validation
**File**: `src/utils/contactValidation.js`

**Protections**:
- Length limits on all fields
- Email format validation
- Phone format validation
- Required field enforcement
- XSS prevention (no HTML allowed)

**Example**:
```javascript
// Email validation
if (!pattern.test(email)) {
  return 'Invalid email format';
}

// Length validation
if (value.length > maxLength) {
  return `Maximum ${maxLength} characters`;
}
```

#### Honeypot Spam Protection
**File**: `src/components/contact/LeadForm.jsx`

**Implementation**:
```javascript
// Hidden field that bots typically fill
<input
  type="text"
  name="website_url"
  style={{ position: 'absolute', left: '-9999px' }}
  aria-hidden="true"
  tabIndex="-1"
/>
```

**How it works**:
- Real users never see this field
- Screen readers ignore it (`aria-hidden`)
- Bots fill it automatically
- Server rejects if filled

#### Submission Cooldown
**File**: `src/components/contact/LeadForm.jsx`

**Implementation**:
```javascript
const SUBMISSION_COOLDOWN = 3000; // 3 seconds

if (now - lastSubmitTime < SUBMISSION_COOLDOWN) {
  setSubmitError('Please wait a moment');
  return;
}
```

**Purpose**: Prevent rapid resubmission

---

### Layer 2: Network Security

#### HTTPS Only
**Requirement**: All production traffic over HTTPS
**Enforced By**: Vercel (automatic)

#### CORS Configuration
**File**: `api/contact.js`

**Headers**:
```javascript
res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
```

**Why `*`**: API is stateless, no cookies used
**Alternative**: Restrict to your domain only

#### Method Validation
```javascript
if (req.method !== 'POST') {
  return res.status(405).json({
    success: false,
    message: 'Method not allowed',
  });
}
```

**Blocks**: GET, PUT, DELETE, PATCH requests

---

### Layer 3: Server-Side Security

#### Request Size Limit
**File**: `api/contact.js`

**Implementation**:
```javascript
const bodySize = JSON.stringify(body).length;
if (bodySize > 50000) { // 50KB
  return res.status(413).json({
    success: false,
    message: 'Request payload too large',
  });
}
```

**Purpose**: Prevent abuse via large payloads

#### Server-Side Validation
**Never trust frontend**

**Re-validation**:
```javascript
// Required field check
if (!data.fullName || data.fullName.trim().length < 2) {
  errors.fullName = 'Full name is required';
}

// Email validation
if (!validateEmail(data.email)) {
  errors.email = 'Valid email required';
}

// Phone validation
if (!validatePhone(data.phone)) {
  errors.phone = 'Valid phone required';
}
```

**Why**: Frontend validation can be bypassed

#### Input Sanitization
**File**: `api/contact.js`

**Implementation**:
```javascript
const sanitizeString = (str, maxLength = 1000) => {
  if (typeof str !== 'string') return '';
  return str.trim().slice(0, maxLength);
};

// Applied to all inputs
const leadData = {
  fullName: sanitizeString(body.fullName, 100),
  email: sanitizeString(body.email, 255).toLowerCase(),
  // ... etc
};
```

**Purpose**: Enforce limits, prevent injection

#### XSS Prevention in Email
**HTML Escaping**:
```javascript
const escape = (str) => {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

// Used in email template
<p>${escape(lead.fullName)}</p>
```

**Prevents**: Malicious scripts in email

#### Status Field Protection
**Server enforces status**:
```javascript
const leadData = {
  // ... user inputs
  status: 'New', // ALWAYS set server-side
};
```

**Why**: Visitor cannot set status to 'Converted'

#### Duplicate Prevention
**5-minute window check**:
```javascript
const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
const { data: recentLead } = await supabase
  .from('contact_leads')
  .select('id')
  .eq('email', leadData.email)
  .gte('created_at', fiveMinutesAgo)
  .single();

if (recentLead) {
  // Return success but don't create duplicate
  return res.status(200).json({ success: true });
}
```

**Purpose**: Prevent accidental duplicates

---

### Layer 4: Database Security

#### Row Level Security (RLS)
**File**: `supabase_migration_contact_leads.sql`

**Enabled**:
```sql
ALTER TABLE contact_leads ENABLE ROW LEVEL SECURITY;
```

**Policies**:

1. **Insert Policy**:
```sql
CREATE POLICY "Service role can insert leads"
  ON contact_leads
  FOR INSERT
  WITH CHECK (true);
```
- Only service-role can insert
- API uses service-role key

2. **Select Policy**:
```sql
CREATE POLICY "Service role can read leads"
  ON contact_leads
  FOR SELECT
  USING (false);
```
- Public cannot query table
- Even with anon key

3. **Update Policy**:
```sql
CREATE POLICY "Service role can update leads"
  ON contact_leads
  FOR UPDATE
  USING (false);
```
- Public cannot update
- Admin dashboard requires auth

4. **Delete Policy**:
```sql
CREATE POLICY "No public delete"
  ON contact_leads
  FOR DELETE
  USING (false);
```
- Nobody can delete via public API
- Prevents data loss

#### Service Role Key Usage
**Only in serverless function**:
```javascript
const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY, // ✅ Server-side
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);
```

**Never**:
- In frontend code
- In VITE_ environment variables
- In browser localStorage
- In Git repository

#### Indexes for Performance
**Not security, but important**:
```sql
CREATE INDEX idx_contact_leads_email ON contact_leads(email);
CREATE INDEX idx_contact_leads_created_at ON contact_leads(created_at DESC);
```

**Why**: Fast duplicate checking, efficient sorting

---

### Layer 5: Email Security

#### Resend API Key Protection
**Only in serverless function**:
```javascript
const resend = new Resend(RESEND_API_KEY);
```

**Never**:
- Called from browser
- Exposed in frontend
- Logged to console
- Committed to Git

#### Sender Authentication
**SPF/DKIM Setup**:
- Verify domain in Resend
- Add DNS records
- Prevents spoofing

**From Address**:
```javascript
from: RESEND_FROM_EMAIL,
to: CLIENT_NOTIFICATION_EMAIL,
```

**Why**: Legitimate sender, goes to right person

#### Content Security
**HTML Injection Prevention**:
```javascript
// User input escaped before email
const emailHTML = createEmailHTML(leadData);

// Inside template:
<p>${escape(lead.userInput)}</p>
```

**Prevents**: XSS in email client

---

## SECURITY BEST PRACTICES

### ✅ DO

1. **Environment Variables**
   - Use server-side for secrets
   - Never prefix secrets with `VITE_`
   - Keep `.env` in `.gitignore`
   - Use Vercel dashboard for production

2. **Validation**
   - Validate on frontend (UX)
   - Re-validate on backend (security)
   - Never trust client data
   - Enforce strict limits

3. **Database**
   - Enable Row Level Security
   - Use service-role key only server-side
   - Create proper indexes
   - Never expose credentials

4. **API**
   - Validate request method
   - Limit request size
   - Sanitize all inputs
   - Return generic errors to users

5. **Email**
   - Escape all user content
   - Use verified sender domain
   - Include plain text fallback
   - Never expose API key

### ❌ DON'T

1. **Never**:
   - Commit `.env` files
   - Prefix secrets with `VITE_`
   - Trust frontend validation alone
   - Expose internal errors
   - Log secrets to console

2. **Never Expose**:
   - Service-role keys
   - API keys
   - Database credentials
   - Admin tokens
   - User passwords (we don't collect any)

3. **Never Trust**:
   - User input
   - Frontend validation
   - Client-side timestamps
   - Client-sent status
   - Browser environment

---

## SECURITY CHECKLIST

### Pre-Deployment

- [ ] `.env` in `.gitignore`
- [ ] No secrets committed to Git
- [ ] No `VITE_` prefix on server secrets
- [ ] Server-side validation implemented
- [ ] Honeypot field added
- [ ] Cooldown enforced
- [ ] Input sanitization working
- [ ] XSS prevention in email
- [ ] RLS enabled on Supabase
- [ ] Resend domain verified

### Post-Deployment

- [ ] Secrets in Vercel dashboard only
- [ ] No secrets in browser DevTools
- [ ] No secrets in network responses
- [ ] Cannot query Supabase directly
- [ ] Cannot call Resend from browser
- [ ] Honeypot catches spam
- [ ] Duplicate prevention working
- [ ] Email arrives safely
- [ ] Error messages generic

---

## INCIDENT RESPONSE

### If API Key Exposed

1. **Immediate**:
   - Revoke exposed key immediately
   - Generate new key
   - Update Vercel environment variables
   - Redeploy application

2. **Investigate**:
   - Check Resend logs for unusual activity
   - Check Supabase logs for unusual queries
   - Review Git history
   - Scan codebase for other exposures

3. **Prevent**:
   - Audit all environment variables
   - Review `.gitignore`
   - Train team on security
   - Implement secret scanning

### If Database Compromised

1. **Immediate**:
   - Revoke service-role key
   - Review RLS policies
   - Check for unauthorized access
   - Backup data

2. **Investigate**:
   - Review Supabase audit logs
   - Identify breach source
   - Assess data exposure
   - Document incident

3. **Notify**:
   - Affected users (if applicable)
   - Legal team
   - Data protection authority (if required)

### If Spam Attack

1. **Immediate**:
   - Check honeypot effectiveness
   - Review submission patterns
   - Implement stricter rate limiting
   - Consider adding reCAPTCHA

2. **Investigate**:
   - Identify attack source
   - Check for data quality issues
   - Review spam submissions

3. **Improve**:
   - Add reCAPTCHA v3
   - Implement IP-based rate limiting
   - Strengthen server validation
   - Add blocklist if needed

---

## SECURITY TOOLS

### Development

**Environment Variables**:
- Use `dotenv` for local dev
- Never commit `.env`
- Use `.env.example` for templates

**Linting**:
- ESLint security rules
- No hardcoded secrets detection
- HTTPS enforcement

### Production

**Vercel**:
- Automatic HTTPS
- Environment variable encryption
- Secure serverless functions
- DDoS protection

**Supabase**:
- Row Level Security
- Connection pooling
- Automatic backups
- Audit logs

**Resend**:
- API key scoping
- Domain verification
- SPF/DKIM/DMARC
- Delivery logs

---

## COMPLIANCE

### Data Protection

**GDPR Considerations**:
- Collect only necessary data
- Clear purpose stated
- Privacy notice displayed
- Data stored securely (RLS)
- Can be deleted (manual process)

**Not Implemented** (future):
- Automated data deletion
- Data export feature
- Consent management
- Cookie consent

### Email Compliance

**CAN-SPAM** (if sending to leads):
- Include physical address
- Clear unsubscribe option
- Honor opt-outs promptly

**Note**: Currently only sending to client (internal notification), not to leads.

---

## MONITORING

### What to Monitor

1. **Failed Submissions**
   - High failure rate = validation issue
   - Check Vercel logs

2. **Honeypot Triggers**
   - Track spam attempts
   - Assess protection effectiveness

3. **Database Growth**
   - Unusual spike = potential attack
   - Review lead quality

4. **Email Delivery**
   - Failed emails = configuration issue
   - Check Resend dashboard

5. **API Errors**
   - 500 errors = server issue
   - 400 errors = validation issue

### Where to Monitor

- **Vercel Dashboard**: API logs, errors
- **Supabase Dashboard**: Database queries, RLS violations
- **Resend Dashboard**: Email delivery, bounces
- **Browser Console**: Frontend errors (dev only)

---

## SECURITY CONTACT

For security issues:

1. **Do NOT** open public GitHub issue
2. **Email**: security@apexbrando.com (when available)
3. **Include**:
   - Description of issue
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

**We take security seriously and will respond promptly.**

---

**Last Updated**: July 9, 2026  
**Version**: 1.0  
**Status**: Active

**Review Schedule**: Every 6 months or after incidents
