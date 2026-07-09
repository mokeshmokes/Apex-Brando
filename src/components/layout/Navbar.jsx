import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from '../ui/ThemeToggle';
import Button from '../ui/Button';
import { NAV_ITEMS, CTA } from '../../utils/constants';
import { client } from '../../lib/sanity/client';
import { servicesQuery } from '../../lib/sanity/queries';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [services, setServices] = useState([]);
    const [servicesLoading, setServicesLoading] = useState(true);

    const { primaryCTA } = useSiteSettings();

    // Fetch services for dropdown
    useEffect(() => {
        const fetchServices = async () => {
            try {
                const data = await client.fetch(servicesQuery);
                setServices(data);
            } catch (err) {
                console.error('Failed to fetch services for navbar:', err);
                // Keep services empty, will use static nav items
            } finally {
                setServicesLoading(false);
            }
        };

        fetchServices();
    }, []);

    // Build navigation items with dynamic services
    const navigationItems = NAV_ITEMS.map(item => {
        if (item.hasDropdown && !servicesLoading && services.length > 0) {
            // Replace static dropdown with dynamic services
            return {
                ...item,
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
    });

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
                    <span className="navbar__logo-text">Apex Brando</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="navbar__desktop">
                    <ul className="navbar__menu">
                        {navigationItems.map((item) => (
                            <li key={item.path} className="navbar__menu-item">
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
                                ) : (
                                    <NavLink
                                        to={item.path}
                                        className={({ isActive }) =>
                                            `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                                        }
                                    >
                                        {item.label}
                                    </NavLink>
                                )}
                            </li>
                        ))}
                    </ul>

                    <div className="navbar__actions">
                        <ThemeToggle />
                        <Button
                            to="/contact"
                            variant="primary"
                            size="small"
                            icon={Phone}
                        >
                            {primaryCTA}
                        </Button>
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
                            {navigationItems.map((item) => (
                                <li key={item.path} className="navbar__mobile-item">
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
                                    ) : (
                                        <NavLink
                                            to={item.path}
                                            className={({ isActive }) =>
                                                `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
                                            }
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {item.label}
                                        </NavLink>
                                    )}
                                </li>
                            ))}
                        </ul>
                        <div className="navbar__mobile-cta">
                            <Button
                                to="/contact"
                                variant="primary"
                                fullWidth
                                icon={Phone}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {primaryCTA}
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
