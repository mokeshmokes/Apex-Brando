import { motion } from 'framer-motion';
import { getAllCaseStudies } from '../../data/caseStudies';
import SectionTitle from '../ui/SectionTitle';
import CaseStudyCard from './CaseStudyCard';
import ResultsEmptyState from './ResultsEmptyState';
import './CaseStudyGrid.css';

const CaseStudyGrid = () => {
    const caseStudies = getAllCaseStudies();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    if (loading) {
        return (
            <section className="case-study-grid section-lg" id="case-studies">
                <div className="container">
                    <SectionTitle subtitle="Case Studies" title="Real Results from Real Work" />
                    <div className="case-study-grid__loading">
                        <Loader2 size={48} className="case-study-grid__spinner" />
                        <p>Loading case studies...</p>
                    </div>
                </div>
            </section>
        );
    }

    if (caseStudies.length === 0) {
        return (
            <section className="case-study-grid section-lg" id="case-studies">
                <div className="container">
                    <ResultsEmptyState />
                </div>
            </section>
        );
    }

    return (
        <section className="case-study-grid section-lg" id="case-studies">
            <div className="container">
                <SectionTitle
                    subtitle="Case Studies"
                    title="Real Results from Real Work"
                    description="Explore how strategic content systems and connected marketing create measurable business outcomes."
                />

                <motion.div
                    className="case-study-grid__container"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {caseStudies.map((caseStudy) => (
                        <CaseStudyCard
                            key={caseStudy._id}
                            caseStudy={caseStudy}
                            variants={itemVariants}
                        />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default CaseStudyGrid;
