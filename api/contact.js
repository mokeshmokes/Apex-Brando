// Serverless API function for contact form submission
// Deployed to Vercel as /api/contact

import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

// ============================================
// ENVIRONMENT VARIABLES
// ============================================
// These must be configured in Vercel dashboard
// NEVER prefix these with VITE_
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const CLIENT_NOTIFICATION_EMAIL = process.env.CLIENT_NOTIFICATION_EMAIL;
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'noreply@apexbrando.com';

// Honeypot field name (must match frontend)
const HONEYPOT_FIELD = 'website_url';

// ============================================
// VALIDATION
// ============================================

const validateEmail = (email) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
};

const validatePhone = (phone) => {
    // Remove common separators
    const digitsOnly = phone.replace(/[\s\-\(\)\.]/g, '');
    return digitsOnly.length >= 10 && digitsOnly.length <= 20;
};

const sanitizeString = (str, maxLength = 1000) => {
    if (typeof str !== 'string') return '';
    return str.trim().slice(0, maxLength);
};

const validateFormData = (data) => {
    const errors = {};

    // Required fields
    if (!data.fullName || data.fullName.trim().length < 2) {
        errors.fullName = 'Full name is required (minimum 2 characters)';
    }

    if (!data.email || !validateEmail(data.email)) {
        errors.email = 'Valid email address is required';
    }

    if (!data.phone || !validatePhone(data.phone)) {
        errors.phone = 'Valid phone number is required';
    }

    if (!data.businessName || data.businessName.trim().length < 2) {
        errors.businessName = 'Business name is required';
    }

    if (!data.revenueRange) {
        errors.revenueRange = 'Revenue range is required';
    }

    if (!data.marketingChallenge || data.marketingChallenge.trim().length < 20) {
        errors.marketingChallenge = 'Marketing challenge is required (minimum 20 characters)';
    }

    if (!data.growthGoal || data.growthGoal.trim().length < 20) {
        errors.growthGoal = 'Growth goal is required (minimum 20 characters)';
    }

    if (!data.preferredContactMethod) {
        errors.preferredContactMethod = 'Preferred contact method is required';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};

// ============================================
// EMAIL TEMPLATE
// ============================================

const createEmailHTML = (lead) => {
    // Escape function to prevent XSS
    const escape = (str) => {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            dateStyle: 'full',
            timeStyle: 'short',
        });
    };

    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Apex Brando Lead</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                    <!-- Header -->
                    <tr>
                        <td style="background: linear-gradient(135deg, #818cf8 0%, #6366f1 100%); padding: 40px; text-align: center;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 700;">New Lead Received</h1>
                            <p style="margin: 10px 0 0; color: rgba(255,255,255,0.9); font-size: 16px;">Apex Brando Contact Form</p>
                        </td>
                    </tr>
                    
                    <!-- Content -->
                    <tr>
                        <td style="padding: 40px;">
                            <!-- Contact Information -->
                            <h2 style="margin: 0 0 20px; color: #0a0b0c; font-size: 20px; font-weight: 600; border-bottom: 2px solid #6366f1; padding-bottom: 10px;">Contact Information</h2>
                            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                                <tr>
                                    <td style="padding: 8px 0; color: #64748b; font-size: 14px; width: 180px;">Full Name:</td>
                                    <td style="padding: 8px 0; color: #0a0b0c; font-size: 15px; font-weight: 500;">${escape(lead.fullName)}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px 0; color: #64748b; font-size: 14px;">Email:</td>
                                    <td style="padding: 8px 0;"><a href="mailto:${escape(lead.email)}" style="color: #6366f1; text-decoration: none; font-size: 15px;">${escape(lead.email)}</a></td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px 0; color: #64748b; font-size: 14px;">Phone:</td>
                                    <td style="padding: 8px 0;"><a href="tel:${escape(lead.phone)}" style="color: #6366f1; text-decoration: none; font-size: 15px;">${escape(lead.phone)}</a></td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px 0; color: #64748b; font-size: 14px;">Preferred Contact:</td>
                                    <td style="padding: 8px 0; color: #0a0b0c; font-size: 15px; text-transform: capitalize;">${escape(lead.preferredContactMethod)}</td>
                                </tr>
                            </table>

                            <!-- Business Information -->
                            <h2 style="margin: 0 0 20px; color: #0a0b0c; font-size: 20px; font-weight: 600; border-bottom: 2px solid #6366f1; padding-bottom: 10px;">Business Information</h2>
                            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                                <tr>
                                    <td style="padding: 8px 0; color: #64748b; font-size: 14px; width: 180px;">Business Name:</td>
                                    <td style="padding: 8px 0; color: #0a0b0c; font-size: 15px; font-weight: 500;">${escape(lead.businessName)}</td>
                                </tr>
                                ${lead.websiteOrSocial ? `
                                <tr>
                                    <td style="padding: 8px 0; color: #64748b; font-size: 14px;">Website/Social:</td>
                                    <td style="padding: 8px 0;"><a href="${escape(lead.websiteOrSocial)}" target="_blank" style="color: #6366f1; text-decoration: none; font-size: 15px;">${escape(lead.websiteOrSocial)}</a></td>
                                </tr>
                                ` : ''}
                                <tr>
                                    <td style="padding: 8px 0; color: #64748b; font-size: 14px;">Revenue Range:</td>
                                    <td style="padding: 8px 0; color: #0a0b0c; font-size: 15px;">${escape(lead.revenueRange)}</td>
                                </tr>
                            </table>

                            <!-- Growth Information -->
                            <h2 style="margin: 0 0 20px; color: #0a0b0c; font-size: 20px; font-weight: 600; border-bottom: 2px solid #6366f1; padding-bottom: 10px;">Growth Information</h2>
                            <div style="margin-bottom: 20px;">
                                <p style="margin: 0 0 8px; color: #64748b; font-size: 14px; font-weight: 500;">Main Marketing Challenge:</p>
                                <p style="margin: 0; padding: 15px; background-color: #f8f9fa; border-radius: 6px; color: #0a0b0c; font-size: 15px; line-height: 1.6;">${escape(lead.marketingChallenge)}</p>
                            </div>
                            <div style="margin-bottom: 30px;">
                                <p style="margin: 0 0 8px; color: #64748b; font-size: 14px; font-weight: 500;">Growth Goal:</p>
                                <p style="margin: 0; padding: 15px; background-color: #f8f9fa; border-radius: 6px; color: #0a0b0c; font-size: 15px; line-height: 1.6;">${escape(lead.growthGoal)}</p>
                            </div>
                            ${lead.message ? `
                            <div style="margin-bottom: 30px;">
                                <p style="margin: 0 0 8px; color: #64748b; font-size: 14px; font-weight: 500;">Additional Message:</p>
                                <p style="margin: 0; padding: 15px; background-color: #f8f9fa; border-radius: 6px; color: #0a0b0c; font-size: 15px; line-height: 1.6;">${escape(lead.message)}</p>
                            </div>
                            ` : ''}

                            <!-- Submission Information -->
                            <h2 style="margin: 0 0 20px; color: #0a0b0c; font-size: 20px; font-weight: 600; border-bottom: 2px solid #6366f1; padding-bottom: 10px;">Submission Details</h2>
                            <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td style="padding: 8px 0; color: #64748b; font-size: 14px; width: 180px;">Submitted:</td>
                                    <td style="padding: 8px 0; color: #0a0b0c; font-size: 15px;">${formatDate(new Date())}</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px 0; color: #64748b; font-size: 14px;">Lead Status:</td>
                                    <td style="padding: 8px 0;"><span style="display: inline-block; padding: 4px 12px; background-color: #22c55e; color: #ffffff; font-size: 13px; font-weight: 600; border-radius: 4px;">New</span></td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #e2e8f0;">
                            <p style="margin: 0; color: #64748b; font-size: 14px;">This lead was submitted through the Apex Brando website contact form.</p>
                            <p style="margin: 10px 0 0; color: #94a3b8; font-size: 13px;">Manage leads in your Supabase dashboard.</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
    `.trim();
};

const createEmailText = (lead) => {
    return `
NEW APEX BRANDO LEAD RECEIVED

CONTACT INFORMATION
-------------------
Full Name: ${lead.fullName}
Email: ${lead.email}
Phone: ${lead.phone}
Preferred Contact Method: ${lead.preferredContactMethod}

BUSINESS INFORMATION
-------------------
Business Name: ${lead.businessName}
${lead.websiteOrSocial ? `Website/Social: ${lead.websiteOrSocial}` : ''}
Revenue Range: ${lead.revenueRange}

GROWTH INFORMATION
-------------------
Main Marketing Challenge:
${lead.marketingChallenge}

Growth Goal:
${lead.growthGoal}

${lead.message ? `Additional Message:\n${lead.message}\n` : ''}

SUBMISSION DETAILS
-------------------
Submitted: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
Lead Status: New

---
This lead was submitted through the Apex Brando website contact form.
Manage leads in your Supabase dashboard.
    `.trim();
};

// ============================================
// MAIN HANDLER
// ============================================

export default async function handler(req, res) {
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Handle preflight OPTIONS request
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    // Only allow POST method
    if (req.method !== 'POST') {
        return res.status(405).json({
            success: false,
            message: 'Method not allowed',
        });
    }

    try {
        // Check environment variables
        if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
            console.error('Missing Supabase configuration');
            return res.status(500).json({
                success: false,
                message: 'Server configuration error. Please contact support.',
            });
        }

        if (!RESEND_API_KEY || !CLIENT_NOTIFICATION_EMAIL) {
            console.error('Missing Resend configuration');
            return res.status(500).json({
                success: false,
                message: 'Server configuration error. Please contact support.',
            });
        }

        // Parse request body
        const body = req.body;

        // Check for payload size (prevent abuse)
        const bodySize = JSON.stringify(body).length;
        if (bodySize > 50000) {
            // 50KB limit
            return res.status(413).json({
                success: false,
                message: 'Request payload too large',
            });
        }

        // Honeypot check (spam protection)
        if (body[HONEYPOT_FIELD]) {
            // Silently reject spam
            console.log('Honeypot triggered - potential spam blocked');
            return res.status(200).json({
                success: true,
                message: 'Thank you for your submission.',
            });
        }

        // Validate form data
        const validation = validateFormData(body);
        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                message: 'Please check the form and try again.',
                errors: validation.errors,
            });
        }

        // Sanitize and normalize data
        const leadData = {
            fullName: sanitizeString(body.fullName, 100),
            email: sanitizeString(body.email, 255).toLowerCase(),
            phone: sanitizeString(body.phone, 20),
            businessName: sanitizeString(body.businessName, 150),
            websiteOrSocial: sanitizeString(body.websiteOrSocial, 200),
            revenueRange: sanitizeString(body.revenueRange, 50),
            marketingChallenge: sanitizeString(body.marketingChallenge, 1000),
            growthGoal: sanitizeString(body.growthGoal, 1000),
            preferredContactMethod: sanitizeString(body.preferredContactMethod, 20),
            message: sanitizeString(body.message, 2000),
            status: 'New', // Always set to 'New' server-side
        };

        // Initialize Supabase client
        const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
            auth: {
                autoRefreshToken: false,
                persistSession: false,
            },
        });

        // Check for potential duplicate (same email in last 5 minutes)
        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
        const { data: recentLead } = await supabase
            .from('contact_leads')
            .select('id, created_at')
            .eq('email', leadData.email)
            .gte('created_at', fiveMinutesAgo)
            .single();

        if (recentLead) {
            console.log('Duplicate submission detected within cooldown period');
            // Return success but don't create duplicate
            return res.status(200).json({
                success: true,
                message: 'Your enquiry has been received.',
            });
        }

        // Insert lead into Supabase
        const { data: insertedLead, error: insertError } = await supabase
            .from('contact_leads')
            .insert([leadData])
            .select()
            .single();

        if (insertError) {
            console.error('Supabase insert error:', insertError.message);
            return res.status(500).json({
                success: false,
                message: 'We couldn\'t save your enquiry. Please try again.',
            });
        }

        console.log('Lead saved successfully:', insertedLead.id);

        // Send email notification via Resend
        try {
            const resend = new Resend(RESEND_API_KEY);

            const emailResult = await resend.emails.send({
                from: RESEND_FROM_EMAIL,
                to: CLIENT_NOTIFICATION_EMAIL,
                subject: `New Apex Brando Lead — ${leadData.businessName}`,
                html: createEmailHTML(leadData),
                text: createEmailText(leadData),
            });

            console.log('Email sent successfully:', emailResult.id);
        } catch (emailError) {
            // Email failed but lead is saved
            console.error('Email send error:', emailError.message);
            // Don't fail the request - lead is already saved in database
            // The client will still get a success response
        }

        // Return success
        return res.status(200).json({
            success: true,
            message: 'Your enquiry has been received.',
        });
    } catch (error) {
        console.error('Unexpected error:', error);
        return res.status(500).json({
            success: false,
            message: 'An unexpected error occurred. Please try again.',
        });
    }
}
