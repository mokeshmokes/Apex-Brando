import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, TrendingUp } from 'lucide-react';
import './FormSuccess.css';

const FormSuccess = ({ onReset }) => {
    return (
        <section className="form-success-section section">
            <div className="container">
                <motion.div
                    className="form-success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="success-icon">
                        <CheckCircle size={64} />
                    </div>

                    <h2>Your Growth Enquiry Has Been Received</h2>

                    <p className="success-message">
                        Thank you for reaching out. Apex Brando now has the business information
                        needed to review your enquiry. We'll be in touch through your preferred
                        contact method.
                    </p>

                    <div className="success-actions">
                        <Link to="/" className="btn btn-primary">
                            <ArrowRight size={20} />
                            Back to Home
                        </Link>
                        <Link to="/process" className="btn btn-secondary">
                            <TrendingUp size={20} />
                            Explore Our Process
                        </Link>
                    </div>

                    <button
                        onClick={onReset}
                        className="reset-link"
                        type="button"
                    >
                        Submit another enquiry
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default FormSuccess;
