import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import FormField from './FormField';
import FormSuccess from './FormSuccess';
import FormError from './FormError';
import { validateField, validateForm, normalizeFormData } from '../../utils/contactValidation';
import { REVENUE_RANGES, CONTACT_METHODS, HONEYPOT_FIELD_NAME, SUBMISSION_COOLDOWN } from '../../utils/contactConstants';
import './LeadForm.css';

const LeadForm = () => {
    // Form state
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        businessName: '',
        websiteOrSocial: '',
        revenueRange: '',
        marketingChallenge: '',
        growthGoal: '',
        preferredContactMethod: '',
        message: '',
        [HONEYPOT_FIELD_NAME]: '', // Honeypot field
    });

    // Validation errors
    const [errors, setErrors] = useState({});

    // Touched fields (for showing errors only after blur)
    const [touched, setTouched] = useState({});

    // Submission state
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState(null);

    // Cooldown state (prevent rapid resubmission)
    const [lastSubmitTime, setLastSubmitTime] = useState(0);

    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        }

        // Clear submit error
        if (submitError) {
            setSubmitError(null);
        }
    };

    // Handle field blur (validate on blur)
    const handleBlur = (e) => {
        const { name, value } = e.target;

        // Mark field as touched
        setTouched((prev) => ({
            ...prev,
            [name]: true,
        }));

        // Validate field
        const error = validateField(name, value);
        if (error) {
            setErrors((prev) => ({
                ...prev,
                [name]: error,
            }));
        }
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Check cooldown
        const now = Date.now();
        if (now - lastSubmitTime < SUBMISSION_COOLDOWN) {
            setSubmitError('Please wait a moment before submitting again.');
            return;
        }

        // Validate entire form
        const validationErrors = validateForm(formData);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            // Mark all fields as touched to show errors
            const allTouched = Object.keys(formData).reduce((acc, key) => {
                acc[key] = true;
                return acc;
            }, {});
            setTouched(allTouched);
            return;
        }

        // Check honeypot
        if (formData[HONEYPOT_FIELD_NAME]) {
            // Silently fail (potential spam)
            console.log('Honeypot triggered');
            setSubmitSuccess(true);
            return;
        }

        // Normalize data
        const normalizedData = normalizeFormData(formData);

        // Submit form
        setIsSubmitting(true);
        setSubmitError(null);

        try {
            // Simulate API call for static site
            // In production, this would connect to a form service like Formspree, Getform, etc.
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Log form data (for development)
            console.log('Form submitted:', normalizedData);

            // Success
            setSubmitSuccess(true);
            setLastSubmitTime(now);

            // Reset form
            setFormData({
                fullName: '',
                email: '',
                phone: '',
                businessName: '',
                websiteOrSocial: '',
                revenueRange: '',
                marketingChallenge: '',
                growthGoal: '',
                preferredContactMethod: '',
                message: '',
                [HONEYPOT_FIELD_NAME]: '',
            });
            setErrors({});
            setTouched({});

            // Scroll to success message
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (error) {
            console.error('Form submission error:', error);
            setSubmitError(error.message || 'We couldn\'t submit your enquiry. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Show success state
    if (submitSuccess) {
        return <FormSuccess onReset={() => setSubmitSuccess(false)} />;
    }

    return (
        <section className="lead-form-section section">
            <div className="container">
                <motion.div
                    className="lead-form-container"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="form-header">
                        <h2>Tell Us About Your Business</h2>
                        <p>Complete the form below to help us understand your needs</p>
                    </div>

                    {/* Error banner */}
                    {submitError && <FormError message={submitError} onDismiss={() => setSubmitError(null)} />}

                    <form onSubmit={handleSubmit} noValidate>
                        {/* Contact Information */}
                        <div className="form-section">
                            <h3 className="form-section-title">Contact Information</h3>

                            <FormField
                                label="Full Name"
                                name="fullName"
                                type="text"
                                value={formData.fullName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={touched.fullName ? errors.fullName : ''}
                                required
                                placeholder="John Doe"
                                maxLength={100}
                            />

                            <FormField
                                label="Email Address"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={touched.email ? errors.email : ''}
                                required
                                placeholder="john@example.com"
                                maxLength={255}
                            />

                            <FormField
                                label="Phone Number"
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={touched.phone ? errors.phone : ''}
                                required
                                placeholder="+91 98765 43210"
                                maxLength={20}
                            />

                            <FormField
                                label="Preferred Contact Method"
                                name="preferredContactMethod"
                                type="radio"
                                value={formData.preferredContactMethod}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={touched.preferredContactMethod ? errors.preferredContactMethod : ''}
                                required
                                options={CONTACT_METHODS}
                            />
                        </div>

                        {/* Business Information */}
                        <div className="form-section">
                            <h3 className="form-section-title">Business Information</h3>

                            <FormField
                                label="Business Name"
                                name="businessName"
                                type="text"
                                value={formData.businessName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={touched.businessName ? errors.businessName : ''}
                                required
                                placeholder="Your Business Name"
                                maxLength={150}
                            />

                            <FormField
                                label="Website or Social Profile"
                                name="websiteOrSocial"
                                type="text"
                                value={formData.websiteOrSocial}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={touched.websiteOrSocial ? errors.websiteOrSocial : ''}
                                placeholder="https://yourwebsite.com or @instagram"
                                maxLength={200}
                            />

                            <FormField
                                label="Current Revenue Range"
                                name="revenueRange"
                                type="select"
                                value={formData.revenueRange}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={touched.revenueRange ? errors.revenueRange : ''}
                                required
                                options={REVENUE_RANGES}
                            />
                        </div>

                        {/* Growth Information */}
                        <div className="form-section">
                            <h3 className="form-section-title">Growth Information</h3>

                            <FormField
                                label="Main Marketing Challenge"
                                name="marketingChallenge"
                                type="textarea"
                                value={formData.marketingChallenge}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={touched.marketingChallenge ? errors.marketingChallenge : ''}
                                required
                                placeholder="Describe your biggest marketing challenge right now..."
                                rows={4}
                                maxLength={1000}
                            />

                            <FormField
                                label="Growth Goal"
                                name="growthGoal"
                                type="textarea"
                                value={formData.growthGoal}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={touched.growthGoal ? errors.growthGoal : ''}
                                required
                                placeholder="What do you want to achieve for your business?"
                                rows={4}
                                maxLength={1000}
                            />

                            <FormField
                                label="Additional Message"
                                name="message"
                                type="textarea"
                                value={formData.message}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={touched.message ? errors.message : ''}
                                placeholder="Any other information you'd like to share..."
                                rows={3}
                                maxLength={2000}
                            />
                        </div>

                        {/* Honeypot field (hidden) */}
                        <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
                            <input
                                type="text"
                                name={HONEYPOT_FIELD_NAME}
                                value={formData[HONEYPOT_FIELD_NAME]}
                                onChange={handleChange}
                                tabIndex="-1"
                                autoComplete="off"
                            />
                        </div>

                        {/* Privacy notice */}
                        <div className="privacy-notice">
                            <p>Your information will be used to review and respond to your enquiry.</p>
                        </div>

                        {/* Submit button */}
                        <button
                            type="submit"
                            className="btn btn-primary submit-btn"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 size={20} className="spinner" />
                                    Sending...
                                </>
                            ) : (
                                'Book My Strategy Call'
                            )}
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default LeadForm;
