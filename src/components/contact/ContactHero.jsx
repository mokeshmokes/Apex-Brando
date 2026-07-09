import { motion } from 'framer-motion';
import './ContactHero.css';

const ContactHero = () => {
    return (
        <section className="contact-hero">
            <div className="container">
                <motion.div
                    className="contact-hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">LET'S TALK GROWTH</span>
                    <h1>Ready to Build a System That Scales Your Business?</h1>
                    <p className="contact-hero-description">
                        Tell us about your business, your current marketing challenges, and where you want to grow.
                        This information helps us understand your needs before our strategy conversation.
                    </p>
                    <p className="contact-hero-note">
                        Complete the form below and we'll review your enquiry.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactHero;
