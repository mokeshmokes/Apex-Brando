import { motion } from 'framer-motion';
import Button from '../ui/Button';
import './ProcessHero.css';

const ProcessHero = () => {
    const scrollToProcess = (e) => {
        e.preventDefault();
        const processSection = document.getElementById('process-timeline');
        if (processSection) {
            processSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section className="process-hero section-lg">
            <div className="container">
                <motion.div
                    className="process-hero__content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="process-hero__label">Our Process</span>
                    <h1 className="process-hero__title">
                        From Understanding Your Business to Scaling Your Sales
                    </h1>
                    <p className="process-hero__description">
                        Apex Brando follows a connected eight-step growth system designed to turn
                        business value into authority, trust, customers, and scalable growth.
                    </p>

                    <div className="process-hero__ctas">
                        <Button to="/contact" variant="primary" size="large">
                            Book a Strategy Call
                        </Button>
                        <Button onClick={scrollToProcess} variant="outline" size="large">
                            Explore the Process
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProcessHero;
