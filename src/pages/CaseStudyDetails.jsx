import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, AlertCircle, Loader2 } from 'lucide-react';
import { client } from '../lib/sanity/client';
import { caseStudyBySlugQuery } from '../lib/sanity/queries';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import PortableText from '../components/common/PortableText';
import MetricDisplay from '../components/results/MetricDisplay';
import Button from '../components/ui/Button';
import './CaseStudyDetails.css';

const CaseStudyDetails = () => {
    const { slug } = useParams();
    const [caseStudy, setCaseStudy] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchCaseStudy = async () => {
            try {
                setLoading(true);
                setError(false);
                const data = await client.fetch(caseStudyBySlugQuery, { slug });

                if (data) {
                    setCaseStudy(data);
                    // Update SEO
                    const title = data.seoTitle || `${data.title} | Apex Brando`;
                    const description = data.seoDescription || data.shortDescription;
                    updatePageMeta({ title, description });
                } else {
                    setError(true);
                }
            } catch (err) {
                console.error('Error fetching case study:', err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchCaseStudy();
        window.scrollTo(0, 0);
    }, [slug]);

    if (loading) {
        return (
            <PageTransition>
                <div className="case-study-loading">
                    <Loader2 size={64} className="case-study-loading__spinner" />
                    <p>Loading case study...</p>
                </div>
            </PageTransition>
        );
    }

    if (error || !caseStudy) {
        return (
            <PageTransition>
                <div className="case-study-not-found">
                    <div className="container">
                        <div className="case-study-not-found__content">
                            <AlertCircle size={80} />
                            <h1>Case Study Not Found</h1>
                            <p>The case study you're looking for doesn't exist or is no longer available.</p>
                            <div className="case-study-not-found__ctas">
                                <Button to="/results" variant="primary" size="large">
                                    View All Case Studies
                                </Button>
                                <Button to="/services" variant="outline" size="large">
                                    Explore Our Services
                                </Button>
                            </div>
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
                            {caseStudy.clientName && (
                                <span className="case-study-hero__client">{caseStudy.clientName}</span>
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

                    {caseStudy.coverImageUrl && (
                        <motion.div
                            className="case-study-hero__image"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <img
                                src={caseStudy.coverImageUrl}
                                alt={caseStudy.coverImageAlt || caseStudy.title}
                            />
                        </motion.div>
                    )}
                </div>
            </section>

            {/* Challenge */}
            {caseStudy.challenge && caseStudy.challenge.length > 0 && (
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
                                <PortableText value={caseStudy.challenge} />
                            </div>
                        </motion.div>
                    </div>
                </section>
            )}

            {/* Strategy */}
            {caseStudy.strategy && caseStudy.strategy.length > 0 && (
                <section className="case-study-section case-study-section--alt section-lg">
                    <div className="container">
                        <motion.div
                            className="case-study-section__content"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="case-study-section__title">The Strategy</h2>
                            <div className="case-study-section__text">
                                <PortableText value={caseStudy.strategy} />
                            </div>
                        </motion.div>
                    </div>
                </section>
            )}

            {/* Solution */}
            {caseStudy.solution && caseStudy.solution.length > 0 && (
                <section className="case-study-section section-lg">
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
                                <PortableText value={caseStudy.solution} />
                            </div>

                            {caseStudy.servicesUsed && caseStudy.servicesUsed.length > 0 && (
                                <div className="case-study-services">
                                    <h3>Services Used:</h3>
                                    <div className="case-study-services__list">
                                        {caseStudy.servicesUsed.map((service) => (
                                            <Link
                                                key={service._id}
                                                to={`/services/${service.slug}`}
                                                className="case-study-services__item"
                                            >
                                                {service.title}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </section>
            )}

            {/* Results */}
            {caseStudy.resultsSummary && caseStudy.resultsSummary.length > 0 && (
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
                                <PortableText value={caseStudy.resultsSummary} />
                            </div>

                            {caseStudy.beforeAfterMetrics && caseStudy.beforeAfterMetrics.length > 0 && (
                                <div className="before-after">
                                    {caseStudy.beforeAfterMetrics.map((metric, index) => (
                                        <div key={index} className="before-after__item">
                                            <div className="before-after__label">{metric.label}</div>
                                            <div className="before-after__comparison">
                                                <div className="before-after__value before-after__value--before">
                                                    <span>Before</span>
                                                    <strong>{metric.beforeValue}</strong>
                                                </div>
                                                <div className="before-after__arrow">→</div>
                                                <div className="before-after__value before-after__value--after">
                                                    <span>After</span>
                                                    <strong>{metric.afterValue}</strong>
                                                </div>
                                            </div>
                                            {metric.context && (
                                                <div className="before-after__context">{metric.context}</div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    </div>
                </section>
            )}

            {/* Testimonial */}
            {caseStudy.testimonial && caseStudy.testimonial.quote && (
                <section className="case-study-testimonial section-lg">
                    <div className="container">
                        <motion.div
                            className="case-study-testimonial__content"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <blockquote className="case-study-testimonial__quote">
                                "{caseStudy.testimonial.quote}"
                            </blockquote>
                            {(caseStudy.testimonial.personName || caseStudy.testimonial.role) && (
                                <div className="case-study-testimonial__author">
                                    {caseStudy.testimonial.personName && (
                                        <div className="case-study-testimonial__name">
                                            {caseStudy.testimonial.personName}
                                        </div>
                                    )}
                                    {caseStudy.testimonial.role && (
                                        <div className="case-study-testimonial__role">
                                            {caseStudy.testimonial.role}
                                            {caseStudy.testimonial.company &&
                                                ` at ${caseStudy.testimonial.company}`}
                                        </div>
                                    )}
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
                        <h2>Ready to Build Your Own Growth System?</h2>
                        <p>Every business is different. Start with a strategy conversation focused on your goals.</p>
                        <div className="case-study-cta__buttons">
                            <Button to="/contact" size="large">
                                Book a Strategy Call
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
