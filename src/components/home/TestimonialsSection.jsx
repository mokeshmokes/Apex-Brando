import { useState } from 'react';
import { testimonials } from '../../data/testimonials';
import './TestimonialsSection.css';

const TestimonialsSection = () => {
    const [isPaused, setIsPaused] = useState(false);

    return (
        <section className="testimonials-section" id="testimonials">
            <div className="testimonials-section__background">
                <div className="testimonials-section__glow testimonials-section__glow--1" />
                <div className="testimonials-section__glow testimonials-section__glow--2" />
            </div>

            <div className="testimonials-section__container">
                {/* Section Header */}
                <div className="testimonials-section__header">
                    <span className="testimonials-section__eyebrow">STORIES FROM CUSTOMERS</span>
                    <h2 className="testimonials-section__title">
                        Experiences shared by<br />
                        our happy clients
                    </h2>
                </div>

                {/* Marquee Track Container */}
                <div 
                    className="testimonials-section__marquee-container"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div 
                        className="testimonials-section__marquee-track"
                        style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                    >
                        {/* First set of testimonials */}
                        {testimonials.map((item) => (
                            <div key={`set1-${item.id}`} className="testimonial-card">
                                <div className="testimonial-card__stars">★★★★★</div>
                                <p className="testimonial-card__description">
                                    "{item.description}"
                                </p>
                                <h4 className="testimonial-card__name">{item.name}</h4>
                                <div className="testimonial-card__metrics">
                                    <div className="testimonial-card__metric">
                                        <span className="testimonial-card__metric-label">Daily growth</span>
                                        <span className="testimonial-card__metric-value">{item.dailyGrowth}</span>
                                    </div>
                                    <div className="testimonial-card__metric">
                                        <span className="testimonial-card__metric-label">Impressions</span>
                                        <span className="testimonial-card__metric-value">{item.impressions}</span>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Second duplicate set of testimonials for seamless loop */}
                        {testimonials.map((item) => (
                            <div key={`set2-${item.id}`} className="testimonial-card">
                                <div className="testimonial-card__stars">★★★★★</div>
                                <p className="testimonial-card__description">
                                    "{item.description}"
                                </p>
                                <h4 className="testimonial-card__name">{item.name}</h4>
                                <div className="testimonial-card__metrics">
                                    <div className="testimonial-card__metric">
                                        <span className="testimonial-card__metric-label">Daily growth</span>
                                        <span className="testimonial-card__metric-value">{item.dailyGrowth}</span>
                                    </div>
                                    <div className="testimonial-card__metric">
                                        <span className="testimonial-card__metric-label">Impressions</span>
                                        <span className="testimonial-card__metric-value">{item.impressions}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
