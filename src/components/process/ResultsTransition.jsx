import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import './ResultsTransition.css';

const ResultsTransition = () => {
    return (
        <section className="results-transition section-lg">
            <div className="container">
                <motion.div
                    className="results-transition__content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <SectionTitle
                        subtitle="Proof of Results"
                        title="The Process Is Only Valuable When It Creates Measurable Progress"
                    />

                    <p className="results-transition__text">
                        Every step in this system is designed to deliver tangible business outcomes.
                        See how Apex Brando has helped businesses build authority, establish trust,
                        and drive real growth.
                    </p>

                    <div className="results-transition__cta">
                        <Button to="/results" variant="primary" size="large">
                            View Our Results
                            <ArrowRight size={20} />
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ResultsTransition;
