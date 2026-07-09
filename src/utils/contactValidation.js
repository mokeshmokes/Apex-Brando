// Contact form validation utilities

// Validation rules
export const VALIDATION_RULES = {
    fullName: {
        required: true,
        minLength: 2,
        maxLength: 100,
    },
    email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    phone: {
        required: true,
        minLength: 10,
        maxLength: 20,
    },
    businessName: {
        required: true,
        minLength: 2,
        maxLength: 150,
    },
    websiteOrSocial: {
        required: false,
        maxLength: 200,
    },
    revenueRange: {
        required: true,
    },
    marketingChallenge: {
        required: true,
        minLength: 20,
        maxLength: 1000,
    },
    growthGoal: {
        required: true,
        minLength: 20,
        maxLength: 1000,
    },
    preferredContactMethod: {
        required: true,
    },
    message: {
        required: false,
        maxLength: 2000,
    },
};

// Field error messages
const ERROR_MESSAGES = {
    required: 'This field is required',
    email: 'Please enter a valid email address',
    minLength: (min) => `Must be at least ${min} characters`,
    maxLength: (max) => `Must not exceed ${max} characters`,
    phone: 'Please enter a valid phone number',
};

// Validate single field
export const validateField = (name, value) => {
    const rules = VALIDATION_RULES[name];
    if (!rules) return '';

    const trimmedValue = typeof value === 'string' ? value.trim() : value;

    // Required check
    if (rules.required && !trimmedValue) {
        return ERROR_MESSAGES.required;
    }

    // Skip further validation if field is optional and empty
    if (!rules.required && !trimmedValue) {
        return '';
    }

    // Email pattern check
    if (name === 'email' && !rules.pattern.test(trimmedValue)) {
        return ERROR_MESSAGES.email;
    }

    // Phone validation (basic)
    if (name === 'phone') {
        // Remove common separators for length check
        const digitsOnly = trimmedValue.replace(/[\s\-\(\)\.]/g, '');
        if (digitsOnly.length < rules.minLength) {
            return ERROR_MESSAGES.phone;
        }
    }

    // Length checks
    if (rules.minLength && trimmedValue.length < rules.minLength) {
        return ERROR_MESSAGES.minLength(rules.minLength);
    }

    if (rules.maxLength && trimmedValue.length > rules.maxLength) {
        return ERROR_MESSAGES.maxLength(rules.maxLength);
    }

    return '';
};

// Validate entire form
export const validateForm = (formData) => {
    const errors = {};

    Object.keys(VALIDATION_RULES).forEach((fieldName) => {
        const error = validateField(fieldName, formData[fieldName]);
        if (error) {
            errors[fieldName] = error;
        }
    });

    return errors;
};

// Normalize form data before submission
export const normalizeFormData = (formData) => {
    return {
        fullName: formData.fullName?.trim() || '',
        email: formData.email?.trim().toLowerCase() || '',
        phone: formData.phone?.trim() || '',
        businessName: formData.businessName?.trim() || '',
        websiteOrSocial: formData.websiteOrSocial?.trim() || '',
        revenueRange: formData.revenueRange || '',
        marketingChallenge: formData.marketingChallenge?.trim() || '',
        growthGoal: formData.growthGoal?.trim() || '',
        preferredContactMethod: formData.preferredContactMethod || '',
        message: formData.message?.trim() || '',
    };
};
