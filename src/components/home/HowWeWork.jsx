import { useState, useEffect } from 'react';
import { 
    PhoneCall, Target, FileText, Video, Scissors, 
    UserCheck, Cpu, BarChart4, ArrowUpRight 
} from 'lucide-react';
import './HowWeWork.css';

const iconMap = {
    '01': PhoneCall,
    '02': Target,
    '03': FileText,
    '04': Video,
    '05': Scissors,
    '06': UserCheck,
    '07': Cpu,
    '08': BarChart4
};

const stages = [
    {
        number: '01',
        title: 'The Onboarding Call',
        description: 'We sync up, understand your exact product or service inside out, and lay down the foundational goals.'
    },
    {
        number: '02',
        title: 'Planning & Setting KPIs',
        description: 'We map out clear, measurable Key Performance Indicators (KPIs) so you know exactly how success is tracked.'
    },
    {
        number: '03',
        title: 'Content Plan & Scripting',
        description: 'No generic ideas. We write high-retention scripts that hook your audience and position the founder as an industry leader.'
    },
    {
        number: '04',
        title: 'The Shoot',
        description: 'We direct and guide the shooting process to ensure premium visual quality and high-energy delivery.'
    },
    {
        number: '05',
        title: 'High-Impact Editing',
        description: 'We craft sharp, fast-paced, engaging edits that keep viewers watching until the very last second.'
    },
    {
        number: '06',
        title: 'Total Account Management & Daily Stories',
        description: 'We handle your page completely. This includes posting daily stories to keep your audience warmed up and engaged every single day.'
    },
    {
        number: '07',
        title: 'Comment & DM Automation',
        description: 'We set up instant keyword automation so every time someone comments, they instantly get your link or offer in their DMs. Zero leaked leads.'
    },
    {
        number: '08',
        title: 'Performance Marketing',
        description: 'We back our organic content with aggressive performance marketing to run conversion campaigns, target buyers, and scale your sales.'
    }
];

const HowWeWork = () => {
    const [activeStep, setActiveStep] = useState(0);

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-30% 0px -30% 0px', // Center viewport focus
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const stepIndex = parseInt(entry.target.getAttribute('data-step-index'), 10);
                    setActiveStep((prev) => Math.max(prev, stepIndex));
                }
            });
        }, observerOptions);

        const triggers = document.querySelectorAll('.pipeline__step-trigger');
        triggers.forEach((trigger) => observer.observe(trigger));

        return () => {
            triggers.forEach((trigger) => observer.unobserve(trigger));
        };
    }, []);

    return (
        <section className="pipeline" id="how-we-work">
            <div className="pipeline__background">
                <div className="pipeline__glow pipeline__glow--1" />
                <div className="pipeline__glow pipeline__glow--2" />
            </div>

            <div className="pipeline__container">
                {/* Section Header */}
                <div className="pipeline__header">
                    <span className="pipeline__eyebrow">HOW WE WORK</span>
                    <h2 className="pipeline__title">From strategy to<br />scalable growth</h2>
                    <p className="pipeline__subtitle">
                        Our proven process takes you from the first conversation to consistent content, automated lead generation, and scalable growth.
                    </p>
                </div>

                {/* Vertical Process Timeline */}
                <div className="pipeline__flow-wrapper">
                    {/* Continuous Process Line behind steps */}
                    <div className="pipeline__line-bg">
                        <div 
                            className="pipeline__line-fill" 
                            style={{ 
                                height: `${(activeStep / (stages.length - 1)) * 100}%` 
                            }} 
                        />
                    </div>

                    <div className="pipeline__stages">
                        {stages.map((stage, index) => {
                            const IconComponent = iconMap[stage.number];
                            const isLft = index % 2 === 0;
                            const isCompleted = index <= activeStep;
                            const isActive = index === activeStep;
                            const isFinal = index === stages.length - 1;

                            return (
                                <div
                                    key={stage.number}
                                    className={`pipeline__step-row ${isLft ? 'pipeline__step-row--left' : 'pipeline__step-row--right'} pipeline__step-trigger`}
                                    data-step-index={index}
                                >
                                    {/* Timeline Node in Center */}
                                    <div className="pipeline__timeline-node-container">
                                        <div className={`pipeline__node ${isCompleted ? 'pipeline__node--completed' : ''} ${isActive ? 'pipeline__node--active' : ''}`}>
                                            <span className="pipeline__node-pulse" />
                                        </div>
                                        {/* Horizontal branch line connecting node to card */}
                                        <div className={`pipeline__branch ${isCompleted ? 'pipeline__branch--completed' : ''}`} />
                                    </div>

                                    {/* Service Step Card */}
                                    <div className={`pipeline__card ${isCompleted ? 'pipeline__card--active' : ''} ${isFinal ? 'pipeline__card--final' : ''}`}>
                                        {/* Huge Translucent Number behind card text */}
                                        <span className="pipeline__card-bg-number">{stage.number}</span>

                                        <div className="pipeline__card-inner">
                                            <div className="pipeline__card-header">
                                                <div className="pipeline__card-icon-box">
                                                    <IconComponent className="pipeline__card-icon" size={20} />
                                                </div>
                                                <span className="pipeline__card-small-number">{stage.number}</span>
                                            </div>

                                            <div className="pipeline__card-body">
                                                <h3 className="pipeline__card-title">{stage.title}</h3>
                                                <p className="pipeline__card-desc">{stage.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Empty Spacer Column for balance on desktop */}
                                    <div className="pipeline__spacer" />
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Final CTA below the timeline */}
                <div className="pipeline__final-cta">
                    <h3 className="pipeline__final-text">Ready to turn content into growth?</h3>
                    <a href="#contact" className="module5-btn-primary pipeline__final-btn">
                        <span>Start a Project</span>
                        <span className="module5-btn-arrow"><ArrowUpRight size={16} /></span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default HowWeWork;
