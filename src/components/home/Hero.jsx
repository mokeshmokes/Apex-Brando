/**
 * Hero Component - MODULE 2
 * 
 * Premium hero section with typing animation and hero image
 */

import { useState, useEffect } from 'react';
import { heroContent } from '../../data/hero';
import './Hero.css';

const Hero = () => {
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(150);

    // Character-by-character typing animation
    useEffect(() => {
        const currentWord = heroContent.animatedWords[currentWordIndex];

        const handleTyping = () => {
            if (!isDeleting) {
                // Typing forward
                if (displayedText.length < currentWord.length) {
                    setDisplayedText(currentWord.substring(0, displayedText.length + 1));
                    setTypingSpeed(150);
                } else {
                    // Pause at end before deleting
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                // Deleting backward
                if (displayedText.length > 0) {
                    setDisplayedText(currentWord.substring(0, displayedText.length - 1));
                    setTypingSpeed(100);
                } else {
                    // Move to next word
                    setIsDeleting(false);
                    setCurrentWordIndex((prevIndex) =>
                        (prevIndex + 1) % heroContent.animatedWords.length
                    );
                }
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(timer);
    }, [displayedText, isDeleting, currentWordIndex, typingSpeed]);

    const handleCTAClick = (e) => {
        e.preventDefault();
        const element = document.querySelector(heroContent.cta.href);
        if (element) {
            const headerHeight = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="hero">
            {/* Background effects */}
            <div className="hero__background">
                <div className="hero__glow hero__glow--1"></div>
                <div className="hero__glow hero__glow--2"></div>
            </div>

            {/* Two Column Layout */}
            <div className="hero__container">
                {/* Left Side - Content */}
                <div className="hero__content">
                    {/* Main Headline */}
                    <h1 className="hero__headline">
                        <span className="hero__headline-before">
                            {heroContent.headlineBefore}
                        </span>
                        {' '}
                        <span className="hero__headline-animated">
                            {displayedText}
                            <span className="hero__headline-cursor">|</span>
                        </span>
                        <br />
                        <span className="hero__headline-after">
                            {heroContent.headlineAfter}
                        </span>
                    </h1>

                    {/* Secondary Headline */}
                    <h2 className="hero__subheadline">
                        {heroContent.subheadline}
                    </h2>

                    {/* Description */}
                    <p className="hero__description">
                        {heroContent.description}
                    </p>

                    {/* CTA Button */}
                    <div className="hero__cta">
                        <a
                            href={heroContent.cta.href}
                            className="hero__cta-button"
                            onClick={handleCTAClick}
                        >
                            {heroContent.cta.label}
                        </a>
                    </div>
                </div>

                {/* Right Side - Hero Image */}
                <div className="hero__image-container">
                    <div className="hero__image-wrapper">
                        <img
                            src={heroContent.heroImage || '/src/assets/hero.png'}
                            alt="Apex Brando Marketing"
                            className="hero__image"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
