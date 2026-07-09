import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { client } from '../../lib/sanity/client';
import { featuredCaseStudyQuery } from '../../lib/sanity/queries';
import Button from '../ui/Button';
import MetricDisplay from './MetricDisplay';
import './FeaturedCaseStudy.css';

const FeaturedCaseStudy = () => {
    const [featured, setFeatured] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                setLoading(true);
                const data = await client.fetch(featuredCaseStudyQuery);
                setFeatured(data);
            } catch (err) {
                console.error('Error fetching featured case study:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchFeatured();
    }, []);

    if (loading || !featured) {
        return null;
    }

    return (
        <section className="featured-case-study section-lg">
            <div className="container">
                <motion.div
                    className="featured-case-study__container"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    {featured.coverImageUrl && (
                        <div className="featured-case-study__image">
                            <img
                                src={featured.coverImageUrl}
                                alt={featured.coverImageAlt || featured.title}
                            />
                        </div>
                    )}

                    <div className="featured-case-study__content">
                        <span className="featured-case-study__badge">Featured Case Study</span>

                        <div className="featured-case-study__meta">
                            {featured.clientName && (
                                <span className="featured-case-study__client">
                                    {featured.clientName}
                                </span>
                            )}
                            {featured.industry && (
                                <span className="featured-case-study__industry">
                                    • {featured.industry}
                                </span>
                            )}
                        </div>

                        <h2 className="featured-case-study__title">{featured.title}</h2>
                        <p className="featured-case-study__description">
                            {featured.shortDescription}
                        </p>

                        {featured.metrics && featured.metrics.length > 0 && (
                            <div className="featured-case-study__metrics">
                                <MetricDisplay metrics={featured.metrics} />
                            </div>
                        )}

                        <div className="featured-case-study__cta">
                            <Button to={`/results/${featured.slug}`} variant="primary" size="large">
                                View Full Case Study
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FeaturedCaseStudy;
