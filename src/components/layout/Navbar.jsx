import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from '../ui/ThemeToggle';
import Button from '../ui/Button';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { resolveLinkUrl, isInternalLink } from '../../utils/linkResolver';
import { getAllServices } from '../../data/services';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);

    const settings = useSiteSettings();
    const services = getAllServices();

    // Build navigation items from Sanity (with dynamic services dropdown if exists)
    const navigationItems = settings.navigation?.map(item => {
        // Check if this is the Services navigation item (by checking path)
        const linkUrl = resolveLinkUrl(item.link);
        if (linkUrl === '/services' && services.length > 0) {
            return {
                ...item,
                hasDropdown: true,
                dropdownItems: [
                    { label: 'All Services', path: '/services' },
                    ...services.map(service => ({
                        label: service.title,
                        path: `/services/${service.slug}`,
                    })),
                ],
            };
        }
        return item;
    }) || [];

    // Handle scroll behavior
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
        setOpenDropdown(null);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMobileMenuOpen]);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const toggleDropdown = (label) => {
        setOpenDropdown(openDropdown === label ? null : label);
    };

    return (
        <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
            <div className="navbar__container container">
                {/* Logo */}
                <Link to="/" className="navbar__logo">
                    <span className="navbar__logo-text">{settings.siteName}</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="navbar__desktop">
                    <ul className="navbar__menu">
                        {navigationItems.map((item, index) => {
                            const linkUrl = resolveLinkUrl(item.link);

                            return (
                                <li key={index} className="navbar__menu-item">
                                    {item.hasDropdown ? (
                                        <div className="navbar__dropdown">
                                            <button
                                                className="navbar__dropdown-trigger"
                                                onClick={() => toggleDropdown(item.label)}
                                            >
                                                {item.label}
                                                <ChevronDown size={16} />
                                            </button>

                                            <AnimatePresence>
                                                {openDropdown === item.label && (
                                                    <motion.ul
                                                        className="navbar__dropdown-menu"
                                                        initial={{ opacity: 0, y: -10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -10 }}
                                                        transition={{ duration: 0.2 }}
                                                    >
                                                        {item.dropdownItems.map((dropdownItem) => (
                                                            <li key={dropdownItem.path}>
                                                                <NavLink
                                                                    to={dropdownItem.path}
                                                                    className="navbar__dropdown-link"
                                                                    onClick={() => setOpenDropdown(null)}
                                                                >
                                                                    {dropdownItem.label}
                                                                </NavLink>
                                                            </li>
                                                        ))}
                                                    </motion.ul>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    ) : isInternalLink(item.link) ? (
                                        <NavLink
                                            to={linkUrl}
                                            className={({ isActive }) =>
                                                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                                            }
                                        >
                                            {item.label}
                                        </NavLink>
                                    ) : (
                                        <a
                                            href={linkUrl}
                                            className="navbar__link"
                                            target={item.link.openInNewTab ? '_blank' : undefined}
                                            rel={item.link.openInNewTab ? 'noopener noreferrer' : undefined}
                                        >
                                            {item.label}
                                        </a>
                                    )}
                                </li>
                            );
                        })}
                    </ul>

                    <div className="navbar__actions">
                        <ThemeToggle />
                        {settings.globalCTA && (
                            <Button
                                to={resolveLinkUrl(settings.globalCTA.link)}
                                variant="primary"
                                size="small"
                                icon={Phone}
                            >
                                {settings.globalCTA.text}
                            </Button>
                        )}
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="navbar__mobile">
                    <ThemeToggle />
                    <button
                        className="navbar__mobile-toggle"
                        onClick={toggleMobileMenu}
                        aria-label="Toggle mobile menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className="navbar__mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <ul className="navbar__mobile-list">
                            {navigationItems.map((item, index) => {
                                const linkUrl = resolveLinkUrl(item.link);

                                return (
                                    <li key={index} className="navbar__mobile-item">
                                        {item.hasDropdown ? (
                                            <>
                                                <button
                                                    className="navbar__mobile-dropdown-trigger"
                                                    onClick={() => toggleDropdown(item.label)}
                                                >
                                                    {item.label}
                                                    <ChevronDown
                                                        size={18}
                                                        className={openDropdown === item.label ? 'rotate' : ''}
                                                    />
                                                </button>
                                                <AnimatePresence>
                                                    {openDropdown === item.label && (
                                                        <motion.ul
                                                            className="navbar__mobile-dropdown"
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                        >
                                                            {item.dropdownItems.map((dropdownItem) => (
                                                                <li key={dropdownItem.path}>
                                                                    <NavLink
                                                                        to={dropdownItem.path}
                                                                        className="navbar__mobile-link navbar__mobile-link--sub"
                                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                                    >
                                                                        {dropdownItem.label}
                                                                    </NavLink>
                                                                </li>
                                                            ))}
                                                        </motion.ul>
                                                    )}
                                                </AnimatePresence>
                                            </>
                                        ) : isInternalLink(item.link) ? (
                                            <NavLink
                                                to={linkUrl}
                                                className={({ isActive }) =>
                                                    `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
                                                }
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                {item.label}
                                            </NavLink>
                                        ) : (
                                            <a
                                                href={linkUrl}
                                                className="navbar__mobile-link"
                                                target={item.link.openInNewTab ? '_blank' : undefined}
                                                rel={item.link.openInNewTab ? 'noopener noreferrer' : undefined}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                {item.label}
                                            </a>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                        {settings.globalCTA && (
                            <div className="navbar__mobile-cta">
                                <Button
                                    to={resolveLinkUrl(settings.globalCTA.link)}
                                    variant="primary"
                                    fullWidth
                                    icon={Phone}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {settings.globalCTA.text}
                                </Button>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
