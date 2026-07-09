import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import MetricDisplay from './MetricDisplay';
import './CaseStudyCard.css';

const CaseStudyCard = ({ caseStudy, variants }) => {
    return (
        <motion.div variants={variants}>
            <Link to={`/results/${caseStudy.slug}`} className="case-study-card">
                {caseStudy.coverImageUrl && (
                    <div className="case-study-card__image">
                        <img
                            src={caseStudy.coverImageUrl}
                            alt={caseStudy.coverImageAlt || caseStudy.title}
                            loading="lazy"
                        />
                    </div>
                )}

                <div className="case-study-card__content">
                    <div className="case-study-card__meta">
                        {caseStudy.clientName && (
                            <span className="case-study-card__client">{caseStudy.clientName}</span>
                        )}
                        {caseStudy.industry && (
                            <span className="case-study-card__industry">{caseStudy.industry}</span>
                        )}
                    </div>

                    <h3 className="case-study-card__title">{caseStudy.title}</h3>
                    <p className="case-study-card__description">{caseStudy.shortDescription}</p>

                    {caseStudy.metrics && caseStudy.metrics.length > 0 && (
                        <div className="case-study-card__metrics">
                            <MetricDisplay metrics={caseStudy.metrics} variant="inline" />
                        </div>
                    )}

                    <div className="case-study-card__cta">
                        View Case Study <ArrowRight size={18} />
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default CaseStudyCard;
