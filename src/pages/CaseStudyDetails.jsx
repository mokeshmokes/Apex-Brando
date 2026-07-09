import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { getCaseStudyBySlug } from '../data/caseStudies';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import MetricDisplay from '../components/results/MetricDisplay';
import Button from '../components/ui/Button';
import './CaseStudyDetails.css';

const CaseStudyDetails = () => {
    const { slug } = useParams();
    const caseStudy = getCaseStudyBySlug(slug);

    useEffect(() => {
        window.scrollTo(0, 0);

        if (caseStudy) {
            const title = caseStudy.seoTitle || `${caseStudy.title} | Apex Brando`;
            const description = caseStudy.seoDescription || caseStudy.shortDescription;
            updatePageMeta({ title, description });
        }
    }, [slug, caseStudy]);

    if (!caseStudy) {
        return (
            <PageTransition>
                <div className="container section" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ maxWidth: '500px' }}>
                        <AlertCircle size={48} color="var(--error)" style={{ marginBottom: '1rem' }} />
                        <h2>Case Study Not Found</h2>
                        <p style={{ marginBottom: '2rem', color: 'var(--text-light)' }}>
                            This case study doesn't exist or has been removed.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Button to="/results" variant="primary" size="large">
                                View All Case Studies
                            </Button>
                            <Button to="/services" variant="outline" size="large">
                                Explore Our Services
                            </Button>
                        </div>
                    </div>
                </div>
            </PageTransition>
        );
    }

    return (
        <PageTransition>
            {/* Hero */}
            <section className="case-study-hero section-lg">
                <div className="container">
                    <Link to="/results" className="case-study-hero__back">
                        <ArrowLeft size={20} />
                        Back to Results
                    </Link>

                    <motion.div
                        className="case-study-hero__content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="case-study-hero__label">Case Study</span>

                        <div className="case-study-hero__meta">
                            {caseStudy.client && (
                                <span className="case-study-hero__client">{caseStudy.client}</span>
                            )}
                            {caseStudy.industry && (
                                <span className="case-study-hero__industry">• {caseStudy.industry}</span>
                            )}
                        </div>

                        <h1 className="case-study-hero__title">{caseStudy.title}</h1>
                        <p className="case-study-hero__description">{caseStudy.shortDescription}</p>

                        {caseStudy.metrics && caseStudy.metrics.length > 0 && (
                            <div className="case-study-hero__metrics">
                                <MetricDisplay metrics={caseStudy.metrics.slice(0, 4)} />
                            </div>
                        )}
                    </motion.div>

                    {caseStudy.imageUrl && (
                        <motion.div
                            className="case-study-hero__image"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <img
                                src={caseStudy.imageUrl}
                                alt={caseStudy.title}
                            />
                        </motion.div>
                    )}
                </div>
            </section>

            {/* Challenge */}
            {caseStudy.challenge && (
                <section className="case-study-section section-lg">
                    <div className="container">
                        <motion.div
                            className="case-study-section__content"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="case-study-section__title">The Challenge</h2>
                            <div className="case-study-section__text">
                                <p>{caseStudy.challenge}</p>
                            </div>
                        </motion.div>
                    </div>
                </section>
            )}

            {/* Solution */}
            {caseStudy.solution && (
                <section className="case-study-section case-study-section--alt section-lg">
                    <div className="container">
                        <motion.div
                            className="case-study-section__content"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="case-study-section__title">The Solution</h2>
                            <div className="case-study-section__text">
                                <p>{caseStudy.solution}</p>
                            </div>

                            {caseStudy.services && caseStudy.services.length > 0 && (
                                <div className="case-study-services">
                                    <h3>Services Used:</h3>
                                    <div className="case-study-services__list">
                                        {caseStudy.services.map((service, index) => (
                                            <span key={index} className="case-study-services__item">
                                                {service}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </section>
            )}

            {/* Results */}
            {caseStudy.results && (
                <section className="case-study-results section-lg">
                    <div className="container">
                        <motion.div
                            className="case-study-section__content"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="case-study-section__title">The Results</h2>
                            <div className="case-study-section__text">
                                <p>{caseStudy.results}</p>
                            </div>

                            {caseStudy.metrics && caseStudy.metrics.length > 0 && (
                                <div className="case-study-results__metrics">
                                    <MetricDisplay metrics={caseStudy.metrics} />
                                </div>
                            )}
                        </motion.div>
                    </div>
                </section>
            )}

            {/* Final CTA */}
            <section className="case-study-cta section-lg">
                <div className="container">
                    <motion.div
                        className="case-study-cta__content"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>Ready to Achieve Similar Results?</h2>
                        <p>Let's discuss how we can help grow your business.</p>
                        <div className="case-study-cta__buttons">
                            <Button to="/contact" size="large">
                                Get Started
                            </Button>
                            <Button to="/services" variant="outline" size="large">
                                Explore Our Services
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </PageTransition>
    );
};

export default CaseStudyDetails;
