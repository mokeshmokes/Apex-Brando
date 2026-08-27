/**
 * Problem Component - MODULE 4
 * 
 * The Problem section with simple text cards and solution
 */

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { problemContent } from '../../data/problem';
import './Problem.css';

const Problem = () => {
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
        <section className="problem" id="problem" ref={sectionRef}>
            {/* Background Effects */}
            <div className="problem__background">
                <div className="problem__glow problem__glow--1"></div>
                <div className="problem__glow problem__glow--2"></div>
            </div>

            <div className="problem__container">
                {/* Solution Section */}
                <div className="problem__solution">
                    {/* Section Label */}
                    <div className={`problem__label ${isVisible ? 'problem__label--visible' : ''}`}>
                        <span className="problem__label-dash">—</span>
                        {problemContent.solution.label}
                        <span className="problem__label-dash">—</span>
                    </div>

                    {/* Main Content */}
                    <div className="problem__solution-content">
                        <div className="problem__solution-left">
                            <h2 className={`problem__heading ${isVisible ? 'problem__heading--visible' : ''}`}>
                                {problemContent.solution.title.line1}
                                <br />
                                {problemContent.solution.title.line2}
                            </h2>

                            <p className={`problem__description ${isVisible ? 'problem__description--visible' : ''}`}>
                                {problemContent.solution.description}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="problem__stats-grid">
                    {problemContent.stats.map((stat, index) => (
                        <div
                            key={stat.id}
                            className={`problem__stat-card ${isVisible ? 'problem__stat-card--visible' : ''}`}
                            style={{ '--stat-index': index }}
                        >
                            <div className="problem__stat-label">{stat.label}</div>
                            <div className="problem__stat-value">{stat.value}</div>
                            <div className="problem__stat-description">{stat.description}</div>
                        </div>
                    ))}
                </div>

                {/* What We Do Section */}
                <div className="problem__what-we-do">
                    {/* Section Label */}
                    <div className={`problem__label ${isVisible ? 'problem__label--visible' : ''}`}>
                        <span className="problem__label-dash">—</span>
                        {problemContent.whatWeDo.label}
                        <span className="problem__label-dash">—</span>
                    </div>

                    {/* Heading */}
                    <h2 className={`problem__heading ${isVisible ? 'problem__heading--visible' : ''}`}>
                        {problemContent.whatWeDo.title}
                    </h2>

                    {/* Description */}
                    <p className={`problem__description ${isVisible ? 'problem__description--visible' : ''}`}>
                        {problemContent.whatWeDo.description}
                    </p>

                    {/* Platform Cards */}
                    <div className="problem__platforms">
                        {problemContent.whatWeDo.platforms.map((platform, index) => (
                            <div
                                key={platform.id}
                                className={`problem__platform-card ${isVisible ? 'problem__platform-card--visible' : ''}`}
                                style={{ '--platform-index': index }}
                            >
                                <h3 className="problem__platform-title">
                                    {platform.name}<span className="problem__platform-accent">{platform.accent}</span>
                                </h3>
                                <div className="problem__platform-image">
                                    <img src={platform.image} alt={`${platform.name} ${platform.accent}`} />
                                </div>
                                <p className="problem__platform-description">
                                    {platform.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Problem;
