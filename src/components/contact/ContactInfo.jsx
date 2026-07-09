import { motion } from 'framer-motion';
import { Mail, MapPin, Clock } from 'lucide-react';
import './ContactInfo.css';

const ContactInfo = () => {
    // Note: Replace these placeholders with real information when available
    // Or connect to Sanity CMS for editable contact information

    const contactDetails = [
        // Uncomment and update when real information is available
        // {
        //     icon: Mail,
        //     label: 'Email',
        //     value: 'hello@apexbrando.com',
        //     link: 'mailto:hello@apexbrando.com',
        // },
        // {
        //     icon: Phone,
        //     label: 'Phone',
        //     value: '+91 98765 43210',
        //     link: 'tel:+919876543210',
        // },
        // {
        //     icon: MapPin,
        //     label: 'Location',
        //     value: 'Mumbai, India',
        //     link: null,
        // },
    ];

    // Don't render if no contact details available
    if (contactDetails.length === 0) {
        return null;
    }

    return (
        <section className="contact-info-section section">
            <div className="container">
                <motion.div
                    className="contact-info-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Get in Touch</h2>
                    <p>Connect with us directly through the following channels</p>
                </motion.div>

                <div className="contact-info-grid">
                    {contactDetails.map((detail, index) => {
                        const Icon = detail.icon;
                        const content = (
                            <div className="contact-info-item">
                                <div className="contact-info-icon">
                                    <Icon size={24} />
                                </div>
                                <div className="contact-info-content">
                                    <span className="contact-info-label">{detail.label}</span>
                                    <span className="contact-info-value">{detail.value}</span>
                                </div>
                            </div>
                        );

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                {detail.link ? (
                                    <a
                                        href={detail.link}
                                        className="contact-info-link"
                                        target={detail.link.startsWith('http') ? '_blank' : undefined}
                                        rel={detail.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    >
                                        {content}
                                    </a>
                                ) : (
                                    content
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ContactInfo;
