/**
 * About Component - MODULE 3
 * 
 * About Us section with vision, mission, and services
 */

import { Check } from 'lucide-react';
import { aboutContent } from '../../data/about';
import AboutProblem from './AboutProblem';
import './About.css';

const About = () => {
    return (
        <>
            <section className="about" id="about">
                <div className="about__container">
                    {/* Top Area - 3 Column Layout */}
                    <div className="about__top">
                        {/* Left - Label */}
                        <div className="about__label">
                            {aboutContent.label}
                        </div>

                        {/* Center - Description */}
                        <div className="about__description">
                            <p>{aboutContent.description}</p>
                        </div>

                        {/* Right - Main Headline */}
                        <div className="about__headline">
                            <h2>
                                <span className="about__headline-accent">
                                    {aboutContent.title.accent}
                                </span>{' '}
                                {aboutContent.title.rest}
                            </h2>
                        </div>
                    </div>

                    {/* Service Pills */}
                    <div className="about__services">
                        {aboutContent.services.map((service, index) => (
                            <div key={index} className="about__service-pill">
                                <div className="about__service-check">
                                    <Check size={16} />
                                </div>
                                <span>{service}</span>
                            </div>
                        ))}
                    </div>

                    {/* Main Content Grid */}
                    <div className="about__content-grid">
                        {/* Left - Main Image */}
                        <div className="about__image-container">
                            <div className="about__image-wrapper">
                                <img
                                    src={aboutContent.mainImage.src}
                                    alt={aboutContent.mainImage.alt}
                                    className="about__main-image"
                                />
                            </div>
                        </div>

                        {/* Right - Vision & Mission Cards */}
                        <div className="about__cards">
                            {/* Vision Card */}
                            <div className="about__card about__card--vision">
                                <div className="about__card-content">
                                    <div className="about__card-header">
                                        <h3 className="about__card-title">
                                            {aboutContent.vision.title}
                                        </h3>
                                        <div className="about__card-icon" aria-label="Vision icon">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.2" />
                                                <circle cx="12" cy="12" r="3" fill="currentColor" />
                                            </svg>
                                        </div>
                                    </div>
                                    <div className="about__card-text">
                                        <p className="about__card-description">
                                            {aboutContent.vision.description}
                                        </p>
                                    </div>
                                    <div className="about__card-visual">
                                        <img
                                            src={aboutContent.vision.image}
                                            alt="Vision visualization"
                                            className="about__card-image"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Mission Card */}
                            <div className="about__card about__card--mission">
                                <div className="about__card-content">
                                    <div className="about__card-header">
                                        <h3 className="about__card-title">
                                            {aboutContent.mission.title}
                                        </h3>
                                        <div className="about__card-icon" aria-label="Mission icon">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" fill="currentColor" />
                                            </svg>
                                        </div>
                                    </div>
                                    <div className="about__card-text">
                                        <p className="about__card-description">
                                            {aboutContent.mission.description}
                                        </p>
                                    </div>
                                    <div className="about__card-visual">
                                        <img
                                            src={aboutContent.mission.image}
                                            alt="Mission visualization"
                                            className="about__card-image"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Problem Section under About Us */}
            <AboutProblem />
        </>
    );
};

export default About;
