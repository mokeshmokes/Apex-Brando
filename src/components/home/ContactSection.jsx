import { useState } from 'react';
import './ContactSection.css';

const ContactSection = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        
        if (!formData.email.trim()) {
            newErrors.email = 'Work email is required';
        } else {
            // Simple email validation regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                newErrors.email = 'Please enter a valid work email';
            }
        }
        
        if (!formData.company.trim()) {
            newErrors.company = 'Company name is required';
        }
        
        if (!formData.subject.trim()) {
            newErrors.subject = 'Subject of message is required';
        }
        
        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            // Log form data as simulate submission
            console.log('Contact form submitted:', formData);
            setIsSubmitted(true);
            
            // Reset form data after submission
            setFormData({
                name: '',
                email: '',
                company: '',
                subject: '',
                message: ''
            });
            setErrors({});
        }
    };

    return (
        <section className="contact-section" id="contact">
            <div className="contact-section__background">
                <div className="contact-section__glow contact-section__glow--1" />
                <div className="contact-section__glow contact-section__glow--2" />
            </div>

            <div className="contact-section__container">
                <div className="contact-section__grid">
                    
                    {/* Left Panel */}
                    <div className="contact-section__panel-left">
                        <div className="contact-section__header-block">
                            <h2 className="contact-section__heading">
                                Tell us about your goals and<br />
                                content needs.
                            </h2>
                            <div className="contact-section__buttons">
                                <button type="button" className="contact-section__btn-talk">
                                    <span className="contact-section__dots">
                                        <span className="contact-section__dot" />
                                        <span className="contact-section__dot" />
                                        <span className="contact-section__dot" />
                                    </span>
                                    Let's talk
                                </button>
                                <button type="button" className="contact-section__btn-goal">
                                    Tell us your goal
                                </button>
                            </div>
                        </div>

                        {/* Benefits List */}
                        <div className="contact-section__benefits">
                            <div className="contact-section__benefit-item">
                                <svg className="contact-section__benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                    <circle cx="12" cy="12" r="10" fill="#FF6B35" stroke="none" />
                                    <path d="M8 12l3 3 5-5" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span className="contact-section__benefit-text">Get a custom content strategy</span>
                            </div>
                            <div className="contact-section__benefit-item">
                                <svg className="contact-section__benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                    <circle cx="12" cy="12" r="10" fill="#FF6B35" stroke="none" />
                                    <path d="M8 12l3 3 5-5" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span className="contact-section__benefit-text">Improve retention & engagement</span>
                            </div>
                            <div className="contact-section__benefit-item">
                                <svg className="contact-section__benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                    <circle cx="12" cy="12" r="10" fill="#FF6B35" stroke="none" />
                                    <path d="M8 12l3 3 5-5" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span className="contact-section__benefit-text">Turn views into real business results</span>
                            </div>
                        </div>

                        {/* Contact Details at bottom */}
                        <div className="contact-section__info">
                            <div className="contact-section__info-item">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="contact-section__info-icon" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                                <a href="mailto:hello@clipcut.info" className="contact-section__info-link">hello@clipcut.info</a>
                            </div>
                            <div className="contact-section__info-item">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="contact-section__info-icon" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                                <a href="tel:+12125550198" className="contact-section__info-link">+ (212) 555-0198</a>
                            </div>
                        </div>
                    </div>

                    {/* Right Panel - Form */}
                    <div className="contact-section__panel-right">
                        {isSubmitted ? (
                            <div className="contact-section__success">
                                <svg className="contact-section__success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" fill="#FF6B35" stroke="none" />
                                    <path d="M9 12l2 2 4-4" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                                </svg>
                                <h3 className="contact-section__success-title">Message Sent Successfully!</h3>
                                <p className="contact-section__success-desc">
                                    Thank you for reaching out. We will get back to you within 24 hours.
                                </p>
                                <button 
                                    type="button" 
                                    className="contact-section__btn-reset" 
                                    onClick={() => setIsSubmitted(false)}
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form className="contact-form" onSubmit={handleSubmit} noValidate>
                                <div className="contact-form__row">
                                    <div className="contact-form__group">
                                        <label htmlFor="name" className="contact-form__label">Your Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            placeholder="Your Name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className={`contact-form__input ${errors.name ? 'contact-form__input--error' : ''}`}
                                        />
                                        {errors.name && <span className="contact-form__error-msg">{errors.name}</span>}
                                    </div>
                                    <div className="contact-form__group">
                                        <label htmlFor="email" className="contact-form__label">Your Work Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            placeholder="Your Work Email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className={`contact-form__input ${errors.email ? 'contact-form__input--error' : ''}`}
                                        />
                                        {errors.email && <span className="contact-form__error-msg">{errors.email}</span>}
                                    </div>
                                </div>

                                <div className="contact-form__row">
                                    <div className="contact-form__group">
                                        <label htmlFor="company" className="contact-form__label">Company Name</label>
                                        <input
                                            type="text"
                                            id="company"
                                            name="company"
                                            placeholder="Company Name"
                                            value={formData.company}
                                            onChange={handleChange}
                                            className={`contact-form__input ${errors.company ? 'contact-form__input--error' : ''}`}
                                        />
                                        {errors.company && <span className="contact-form__error-msg">{errors.company}</span>}
                                    </div>
                                    <div className="contact-form__group">
                                        <label htmlFor="subject" className="contact-form__label">Subject of Message</label>
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                            placeholder="Subject of Message"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            className={`contact-form__input ${errors.subject ? 'contact-form__input--error' : ''}`}
                                        />
                                        {errors.subject && <span className="contact-form__error-msg">{errors.subject}</span>}
                                    </div>
                                </div>

                                <div className="contact-form__group contact-form__group--full">
                                    <label htmlFor="message" className="contact-form__label">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        placeholder="Anything else you'd like to share with us..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        className={`contact-form__textarea ${errors.message ? 'contact-form__textarea--error' : ''}`}
                                    />
                                    {errors.message && <span className="contact-form__error-msg">{errors.message}</span>}
                                </div>

                                <button type="submit" className="contact-form__submit-btn">
                                    Submit Message <span className="contact-form__arrow">↗</span>
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
