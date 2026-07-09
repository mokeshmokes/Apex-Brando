import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import './ResultsEmptyState.css';

const ResultsEmptyState = () => {
    return (
        <motion.div
            className="results-empty-state"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <SectionTitle subtitle="Case Studies" title="Real Results from Real Work" />

            <div className="results-empty-state__content">
                <FileText className="results-empty-state__icon" size={80} />
                <h3 className="results-empty-state__title">
                    Detailed Case Studies Are Being Prepared
                </h3>
                <p className="results-empty-state__text">
                    Real client work and verified results will appear here. We only showcase
                    authentic outcomes from actual projects.
                </p>

                <div className="results-empty-state__ctas">
                    <Button to="/process" variant="primary" size="large">
                        Explore Our Process
                    </Button>
                    <Button to="/contact" variant="outline" size="large">
                        Book a Strategy Call
                    </Button>
                </div>
            </div>
        </motion.div>
    );
};

export default ResultsEmptyState;
