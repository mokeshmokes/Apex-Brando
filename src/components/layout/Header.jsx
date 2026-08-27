/**
 * Header Component - MODULE 1
 * 
 * Premium header/navbar for Apex Brando website
 * Dark background with green accent, clean and professional
 */

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { headerContent } from '../../data/header';
import './Header.css';

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Handle scroll behavior for header styling
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    // Close mobile menu on window resize to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768 && isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isMobileMenuOpen]);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const handleNavClick = (e, href) => {
        // Close mobile menu
        setIsMobileMenuOpen(false);

        // Smooth scroll to section
        if (href.startsWith('#') && href !== '#') {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                const headerHeight = 80; // Fixed header height
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    };

    return (
        <header className={`apex-header ${isScrolled ? 'apex-header--scrolled' : ''}`}>
            <div className="apex-header__container">
                {/* Logo */}
                <a
                    href="#"
                    className="apex-header__logo"
                    onClick={(e) => handleNavClick(e, '#')}
                    aria-label="Apex Brando Home"
                >
                    {headerContent.logo.type === 'image' ? (
                        <img
                            src={headerContent.logo.imagePath}
                            alt={headerContent.logo.imageAlt}
                            className="apex-header__logo-image"
                            width={headerContent.logo.width}
                            height={headerContent.logo.height}
                        />
                    ) : (
                        <span className="apex-header__logo-text">{headerContent.logo.text}</span>
                    )}
                </a>

                {/* Desktop Navigation */}
                <nav className="apex-header__nav" aria-label="Main navigation">
                    <ul className="apex-header__nav-list">
                        {headerContent.navigation.map((item, index) => (
                            <li key={index} className="apex-header__nav-item">
                                <a
                                    href={item.href}
                                    className="apex-header__nav-link"
                                    onClick={(e) => handleNavClick(e, item.href)}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* CTA Button */}
                <div className="apex-header__cta">
                    <a
                        href={headerContent.cta.href}
                        className="apex-header__cta-button"
                        onClick={(e) => handleNavClick(e, headerContent.cta.href)}
                    >
                        {headerContent.cta.label}
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="apex-header__mobile-toggle"
                    onClick={toggleMobileMenu}
                    aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMobileMenuOpen}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`apex-header__mobile-menu ${isMobileMenuOpen ? 'apex-header__mobile-menu--open' : ''}`}>
                <nav className="apex-header__mobile-nav" aria-label="Mobile navigation">
                    <ul className="apex-header__mobile-list">
                        {headerContent.navigation.map((item, index) => (
                            <li key={index} className="apex-header__mobile-item">
                                <a
                                    href={item.href}
                                    className="apex-header__mobile-link"
                                    onClick={(e) => handleNavClick(e, item.href)}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Mobile CTA */}
                    <div className="apex-header__mobile-cta">
                        <a
                            href={headerContent.cta.href}
                            className="apex-header__cta-button apex-header__cta-button--mobile"
                            onClick={(e) => handleNavClick(e, headerContent.cta.href)}
                        >
                            {headerContent.cta.label}
                        </a>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
