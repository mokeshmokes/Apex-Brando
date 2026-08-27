import { useState } from 'react';
import './FAQSection.css';

const FAQSection = () => {
    const [activeFaq, setActiveFaq] = useState('faq-1');

    const toggleFAQ = (id) => {
        setActiveFaq((prev) => (prev === id ? null : id));
    };

    const leftColumnFAQs = [
        {
            id: 'faq-1',
            question: 'How does video marketing work?',
            answer: 'Video marketing uses short, engaging videos to attract attention, educate viewers, and guide them toward taking action. It combines storytelling, visuals, and clear messaging to build trust and drive results.'
        },
        {
            id: 'faq-2',
            question: 'Is video marketing effective?',
            answer: 'Yes, video is highly effective. It captures attention faster, keeps users engaged longer, and drives higher conversions compared to static text or images.'
        },
        {
            id: 'faq-3',
            question: 'What are the benefits?',
            answer: 'Main benefits include improved brand awareness, higher engagement on social channels, better search engine visibility, and increased lead generation and conversions.'
        },
        {
            id: 'faq-4',
            question: 'Can video ads boost sales?',
            answer: 'Yes, video ads demonstrate products in action, building confidence in buyers. By leveraging hooks and clear call-to-actions, they significantly improve ad ROI and conversions.'
        }
    ];

    const rightColumnFAQs = [
        {
            id: 'faq-5',
            question: 'How to target audience with reels?',
            answer: 'Targeting with reels works by aligning content with audience interests, trends, and behaviors. Consistent posting, relevant hashtags, and platform insights help reach the right viewers.'
        },
        {
            id: 'faq-6',
            question: 'Can reels generate more leads?',
            answer: 'Absolutely. Reels are boosted by algorithms for viral reach. By integrating instant keyword triggers and lead-magnet links, they convert high organic reach into structured leads.'
        },
        {
            id: 'faq-7',
            question: 'How to measure performance?',
            answer: 'Performance is tracked via engagement rates, view-through rates, watch duration, and conversion metrics (such as DM automation triggers and landing page click rates).'
        },
        {
            id: 'faq-8',
            question: 'Why invest in campaigns?',
            answer: 'Campaigns allow you to scale your business growth predictably. Combining creative content with targeted advertising helps reach high-intent prospects and maximize sales.'
        }
    ];

    return (
        <section className="faq-section" id="faq">
            <div className="faq-section__background">
                <div className="faq-section__glow faq-section__glow--1" />
                <div className="faq-section__glow faq-section__glow--2" />
            </div>

            <div className="faq-section__container">
                {/* Section Header */}
                <div className="faq-section__header">
                    <div className="faq-section__badge">
                        <span className="faq-section__badge-dot" />
                        <span className="faq-section__badge-text">Questions & Answers</span>
                    </div>
                    <h2 className="faq-section__title">
                        Helpful answers for<br />
                        influencers and creators
                    </h2>
                </div>

                {/* Two Column FAQ Grid */}
                <div className="faq-section__grid">
                    {/* Left Column */}
                    <div className="faq-section__column">
                        {leftColumnFAQs.map((faq) => {
                            const isOpen = activeFaq === faq.id;
                            return (
                                <div 
                                    key={faq.id} 
                                    className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                                >
                                    <button 
                                        type="button" 
                                        className="faq-item__trigger"
                                        onClick={() => toggleFAQ(faq.id)}
                                        aria-expanded={isOpen}
                                    >
                                        <span className="faq-item__question">{faq.question}</span>
                                        <span className="faq-item__control">
                                            {isOpen ? '−' : '+'}
                                        </span>
                                    </button>
                                    <div className="faq-item__content">
                                        <div className="faq-item__content-inner">
                                            <p className="faq-item__answer">{faq.answer}</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Right Column */}
                    <div className="faq-section__column">
                        {rightColumnFAQs.map((faq) => {
                            const isOpen = activeFaq === faq.id;
                            return (
                                <div 
                                    key={faq.id} 
                                    className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                                >
                                    <button 
                                        type="button" 
                                        className="faq-item__trigger"
                                        onClick={() => toggleFAQ(faq.id)}
                                        aria-expanded={isOpen}
                                    >
                                        <span className="faq-item__question">{faq.question}</span>
                                        <span className="faq-item__control">
                                            {isOpen ? '−' : '+'}
                                        </span>
                                    </button>
                                    <div className="faq-item__content">
                                        <div className="faq-item__content-inner">
                                            <p className="faq-item__answer">{faq.answer}</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
