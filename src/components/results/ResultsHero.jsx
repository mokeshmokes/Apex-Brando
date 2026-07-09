import { motion } from 'framer-motion';
import Button from '../ui/Button';
import './ResultsHero.css';

const ResultsHero = () => {
    const scrollToCaseStudies = (e) => {
        e.preventDefault();
        const section = document.getElementById('case-studies');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section className="results-hero section-lg">
            <div className="container">
                <motion.div
                    className="results-hero__content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="results-hero__label">Results & Case Studies</span>
                    <h1 className="results-hero__title">Strategy Matters. Results Prove It.</h1>
                    <p className="results-hero__description">
                        Explore how connected content, positioning, management, automation, and
                        performance marketing can create measurable business progress.
                    </p>

                    <div className="results-hero__ctas">
                        <Button onClick={scrollToCaseStudies} variant="primary" size="large">
                            Explore Case Studies
                        </Button>
                        <Button to="/contact" variant="outline" size="large">
                            Book a Strategy Call
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ResultsHero;
