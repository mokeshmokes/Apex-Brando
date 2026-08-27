/**
 * AboutProblem Component
 * 
 * The Problem section under About Us with analytics cards
 */

import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { aboutProblemContent } from '../../data/aboutProblem';
import './AboutProblem.css';

const AboutProblem = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !isVisible) {
                    setIsVisible(true);
                }
            },
            {
                threshold: 0.2,
                rootMargin: '0px'
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, [isVisible]);

    return (
        <section className="about-problem" ref={sectionRef}>
            {/* Background Effects */}
            <div className="about-problem__background">
                <div className="about-problem__glow about-problem__glow--1"></div>
                <div className="about-problem__glow about-problem__glow--2"></div>
            </div>

            <div className="about-problem__container">
                {/* Section Label */}
                <div className={`about-problem__label ${isVisible ? 'about-problem__label--visible' : ''}`}>
                    <span className="about-problem__label-dash">—</span>
                    {aboutProblemContent.label}
                    <span className="about-problem__label-dash">—</span>
                </div>

                {/* Main Heading */}
                <h2 className={`about-problem__heading ${isVisible ? 'about-problem__heading--visible' : ''}`}>
                    {aboutProblemContent.title.line1}
                    <br />
                    {aboutProblemContent.title.line2}
                </h2>

                {/* Description */}
                <p className={`about-problem__description ${isVisible ? 'about-problem__description--visible' : ''}`}>
                    {aboutProblemContent.description}
                </p>

                {/* Problem Cards */}
                <div className="about-problem__cards">
                    {aboutProblemContent.cards.map((card, index) => (
                        <div
                            key={card.id || index}
                            className={`about-problem__card ${isVisible ? 'about-problem__card--visible' : ''}`}
                            style={{ '--card-index': index }}
                        >
                            {card.type === 'retention' && (
                                <RetentionCard card={card} isVisible={isVisible} />
                            )}
                            {card.type === 'engagement' && (
                                <EngagementCard card={card} isVisible={isVisible} />
                            )}
                            {card.type === 'activity' && (
                                <ActivityCard card={card} isVisible={isVisible} />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Card 1: Retention Chart
const RetentionCard = ({ card, isVisible }) => {
    return (
        <div className="about-problem__card-content">
            {/* Chart Visual */}
            <div className="about-problem__chart about-problem__chart--retention">
                <div className="about-problem__chart-value">{card.value}</div>
                <svg viewBox="0 0 280 120" className="about-problem__retention-svg">
                    {/* Grid lines */}
                    <line x1="0" y1="30" x2="280" y2="30" className="about-problem__grid-line" />
                    <line x1="0" y1="60" x2="280" y2="60" className="about-problem__grid-line" />
                    <line x1="0" y1="90" x2="280" y2="90" className="about-problem__grid-line" />

                    {/* Retention area */}
                    <path
                        d="M 0 20 L 50 30 L 100 45 L 150 70 L 200 90 L 250 100 L 280 100 L 280 120 L 0 120 Z"
                        className={`about-problem__retention-area ${isVisible ? 'about-problem__retention-area--animate' : ''}`}
                    />

                    {/* Highlight badge */}
                    <foreignObject x="180" y="65" width="90" height="30">
                        <div className="about-problem__badge">
                            {card.highlight}
                        </div>
                    </foreignObject>

                    {/* Indicator dot */}
                    <circle
                        cx="150"
                        cy="70"
                        r="5"
                        className={`about-problem__retention-dot ${isVisible ? 'about-problem__retention-dot--pulse' : ''}`}
                    />
                </svg>
            </div>

            {/* Text Content */}
            <div className="about-problem__card-text">
                <h3 className="about-problem__card-title">{card.title}</h3>
                <p className="about-problem__card-description">{card.description}</p>
            </div>
        </div>
    );
};

// Card 2: Engagement Radial
const EngagementCard = ({ card, isVisible }) => {
    const percentage = card.percentage || 65;
    const circumference = 2 * Math.PI * 50;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className="about-problem__card-content">
            {/* Chart Visual */}
            <div className="about-problem__chart about-problem__chart--engagement">
                <div className="about-problem__chart-value">{card.value}</div>

                <div className="about-problem__radial-wrapper">
                    <svg viewBox="0 0 120 120" className="about-problem__radial-svg">
                        {/* Background circle */}
                        <circle
                            cx="60"
                            cy="60"
                            r="50"
                            className="about-problem__radial-bg"
                        />

                        {/* Progress circle */}
                        <circle
                            cx="60"
                            cy="60"
                            r="50"
                            className={`about-problem__radial-progress ${isVisible ? 'about-problem__radial-progress--animate' : ''}`}
                            strokeDasharray={circumference}
                            strokeDashoffset={isVisible ? offset : circumference}
                        />

                        {/* Inner circle */}
                        <circle
                            cx="60"
                            cy="60"
                            r="38"
                            className="about-problem__radial-inner"
                        />
                    </svg>

                    {/* Play icon */}
                    <div className="about-problem__radial-icon">
                        <Play size={24} fill="currentColor" />
                    </div>

                    {/* Badges */}
                    <div className="about-problem__radial-badges">
                        <div className="about-problem__badge about-problem__badge--top">Likes</div>
                        <div className="about-problem__badge about-problem__badge--bottom">
                            <span className="about-problem__badge-icon">↓</span> Growth
                        </div>
                    </div>
                </div>

                <div className="about-problem__growth-value">{card.growth}</div>
            </div>

            {/* Text Content */}
            <div className="about-problem__card-text">
                <h3 className="about-problem__card-title">{card.title}</h3>
                <p className="about-problem__card-description">{card.description}</p>
            </div>
        </div>
    );
};

// Card 3: Activity
const ActivityCard = ({ card, isVisible }) => {
    return (
        <div className="about-problem__card-content">
            {/* Chart Visual */}
            <div className="about-problem__chart about-problem__chart--activity">
                <div className="about-problem__activity-label">Posting Activity</div>

                <div className="about-problem__activity-days">
                    {card.days.map((day, index) => (
                        <div key={index} className="about-problem__activity-day">
                            <div
                                className={`about-problem__activity-indicator ${day.active ? 'about-problem__activity-indicator--active' : ''
                                    }`}
                            ></div>
                            <span className="about-problem__activity-day-label">{day.day}</span>
                        </div>
                    ))}
                </div>

                <div className="about-problem__activity-stats">
                    <div className="about-problem__activity-stat">
                        <div className="about-problem__activity-stat-label">CONTENT OUTPUT</div>
                        <div className="about-problem__activity-stat-value">
                            <span className="about-problem__activity-stat-number">{card.postsPerWeek}</span>
                            <span className="about-problem__activity-stat-text">posts this week</span>
                        </div>
                        <div className="about-problem__activity-progress">
                            <div
                                className="about-problem__activity-progress-fill"
                                style={{ width: card.percentage }}
                            ></div>
                        </div>
                        <div className="about-problem__activity-percentage">{card.percentage}</div>
                    </div>
                </div>
            </div>

            {/* Text Content */}
            <div className="about-problem__card-text">
                <h3 className="about-problem__card-title">{card.title}</h3>
                <p className="about-problem__card-description">{card.description}</p>
            </div>
        </div>
    );
};

export default AboutProblem;
