// Contact form configuration constants

// Revenue range options
export const REVENUE_RANGES = [
    { value: '', label: 'Select revenue range' },
    { value: 'startup', label: 'Starting out (Pre-revenue)' },
    { value: 'under-10l', label: 'Under ₹10L/year' },
    { value: '10l-25l', label: '₹10L - ₹25L/year' },
    { value: '25l-50l', label: '₹25L - ₹50L/year' },
    { value: '50l-1cr', label: '₹50L - ₹1Cr/year' },
    { value: '1cr-5cr', label: '₹1Cr - ₹5Cr/year' },
    { value: 'above-5cr', label: 'Above ₹5Cr/year' },
    { value: 'prefer-not-say', label: 'Prefer not to say' },
];

// Preferred contact method options
export const CONTACT_METHODS = [
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone' },
    { value: 'whatsapp', label: 'WhatsApp' },
];

// Form submission cooldown (milliseconds)
export const SUBMISSION_COOLDOWN = 3000; // 3 seconds

// Honeypot field name (hidden field for spam protection)
export const HONEYPOT_FIELD_NAME = 'website_url';
