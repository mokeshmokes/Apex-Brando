import { useState, useRef } from 'react';
import { 
    MessageSquare, FileText, Search, Target, Mail, 
    Code, Video, TrendingUp, BarChart, Users, ChevronDown, ChevronUp 
} from 'lucide-react';
import { services } from '../../data/services';
import './OurExpertise.css';

const iconMap = {
    MessageSquare,
    FileText,
    Search,
    Target,
    Mail,
    Code,
    Video,
    TrendingUp,
    BarChart,
    Users
};

const OurExpertise = () => {
    const [showAll, setShowAll] = useState(false);
    const gridRef = useRef(null);

    const visibleServices = showAll ? services : services.slice(0, 5);

    // Helpers to return layout span classes
    const getCardSpanClass = (index) => {
        // Desktop Grid (6 columns):
        // 0 (service 1): span 4 (featured)
        // 1 (service 2): span 2
        // 2 (service 3): span 2
        // 3 (service 4): span 2
        // 4 (service 5): span 2
        // 5 (service 6): span 2
        // 6 (service 7): span 4 (featured)
        // 7 (service 8): span 2
        // 8 (service 9): span 2
        // 9 (service 10): span 2
        if (index === 0 || index === 6) {
            return 'expertise__card--featured';
        }
        return 'expertise__card--standard';
    };

    return (
        <section className="expertise" id="services">
            <div className="expertise__background">
                <div className="expertise__glow expertise__glow--1" />
                <div className="expertise__glow expertise__glow--2" />
            </div>

            <div className="expertise__container">
                {/* Heading Block */}
                <div className="expertise__heading-block">
                    <div className="expertise__badge">
                        <span>Our Expertise</span>
                    </div>
                    <h2 className="expertise__title">
                        Our video marketing services<br />
                        that drive growth
                    </h2>
                </div>

                {/* Grid Container */}
                <div 
                    ref={gridRef}
                    className="expertise__grid"
                >
                    {visibleServices.map((service, index) => {
                        const IconComponent = iconMap[service.iconName] || Code;
                        const isFeatured = index === 0 || index === 6;
                        
                        return (
                            <div
                                key={service._id}
                                className={`expertise__card ${getCardSpanClass(index)}`}
                                style={{ animationDelay: `${(index % 5) * 0.1}s` }}
                            >
                                <div className="expertise__card-header">
                                    <div className="expertise__icon-wrapper">
                                        <IconComponent className="expertise__icon" size={24} />
                                    </div>
                                    <span className="expertise__card-number">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                </div>

                                <div className="expertise__card-body">
                                    <h3 className="expertise__card-title">{service.title}</h3>
                                    <p className="expertise__card-desc">{service.shortDescription}</p>
                                </div>

                                {/* Abstract Illustration Area based on service type */}
                                <div className="expertise__illustration">
                                    {isFeatured ? (
                                        <div className="expertise__graphic expertise__graphic--featured">
                                            <div className="expertise__bar-chart">
                                                <div className="expertise__bar" style={{ height: '30%' }} />
                                                <div className="expertise__bar" style={{ height: '55%' }} />
                                                <div className="expertise__bar" style={{ height: '45%' }} />
                                                <div className="expertise__bar" style={{ height: '80%' }} />
                                                <div className="expertise__bar" style={{ height: '65%' }} />
                                                <div className="expertise__bar" style={{ height: '95%' }} />
                                            </div>
                                            <div className="expertise__stats-bubble">
                                                <span>+142% ROI</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="expertise__graphic expertise__graphic--standard">
                                            <div className="expertise__circle-glow" />
                                            <div className="expertise__line-pattern" />
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Toggle Button */}
                <div className="expertise__actions">
                    <button
                        className="expertise__btn-toggle"
                        onClick={() => {
                            setShowAll(!showAll);
                            if (showAll && gridRef.current) {
                                gridRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                        }}
                    >
                        <span>{showAll ? 'Show Less' : 'Show More'}</span>
                        {showAll ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default OurExpertise;
