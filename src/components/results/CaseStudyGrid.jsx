import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { client } from '../../lib/sanity/client';
import { caseStudiesQuery } from '../../lib/sanity/queries';
import SectionTitle from '../ui/SectionTitle';
import CaseStudyCard from './CaseStudyCard';
import ResultsEmptyState from './ResultsEmptyState';
import './CaseStudyGrid.css';

const CaseStudyGrid = () => {
    const [caseStudies, setCaseStudies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCaseStudies = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await client.fetch(caseStudiesQuery);
                setCaseStudies(data || []);
            } catch (err) {
                console.error('Error fetching case studies:', err);
                setError('Unable to load case studies');
            } finally {
                setLoading(false);
            }
        };

        fetchCaseStudies();
    }, []);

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

    if (error || caseStudies.length === 0) {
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
