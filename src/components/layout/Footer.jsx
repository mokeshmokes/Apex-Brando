import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Mail,
    Phone,
    MapPin
} from 'lucide-react';
import { NAV_ITEMS } from '../../utils/constants';
import { client } from '../../lib/sanity/client';
import { servicesQuery } from '../../lib/sanity/queries';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const [services, setServices] = useState([]);
    const siteSettings = useSiteSettings();

    const quickLinks = NAV_ITEMS.filter(item => !item.hasDropdown);

    // Fetch services for footer
    useEffect(() => {
        const fetchServices = async () => {
            try {
                const data = await client.fetch(servicesQuery);
                setServices(data);
            } catch (err) {
                console.error('Failed to fetch services for footer:', err);
            }
        };

        fetchServices();
    }, []);

    // Social media icon mapping (using available Lucide icons)
    const SocialIcon = ({ platform }) => {
        // Using generic icons since specific social icons aren't in lucide-react
        // In production, consider using react-icons or custom SVGs
        return (
            <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v8M8 12h8" />
            </svg>
        );
    };

    return (
        <footer className="footer">
            <div className="footer__main">
                <div className="container">
                    <div className="footer__grid">
                        {/* Brand Column */}
                        <div className="footer__col footer__col--brand">
                            <Link to="/" className="footer__logo">
                                <span className="footer__logo-text">{siteSettings.siteName}</span>
                            </Link>
                            <p className="footer__tagline">
                                {siteSettings.tagline}
                            </p>

                            {/* Social Links - only show if at least one exists */}
                            {siteSettings.hasSocialLinks && (
                                <div className="footer__social">
                                    {siteSettings.social.instagram && (
                                        <a
                                            href={siteSettings.social.instagram}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="footer__social-link"
                                            aria-label="Instagram"
                                        >
                                            <SocialIcon platform="instagram" />
                                        </a>
                                    )}
                                    {siteSettings.social.facebook && (
                                        <a
                                            href={siteSettings.social.facebook}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="footer__social-link"
                                            aria-label="Facebook"
                                        >
                                            <SocialIcon platform="facebook" />
                                        </a>
                                    )}
                                    {siteSettings.social.linkedin && (
                                        <a
                                            href={siteSettings.social.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="footer__social-link"
                                            aria-label="LinkedIn"
                                        >
                                            <SocialIcon platform="linkedin" />
                                        </a>
                                    )}
                                    {siteSettings.social.twitter && (
                                        <a
                                            href={siteSettings.social.twitter}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="footer__social-link"
                                            aria-label="Twitter"
                                        >
                                            <SocialIcon platform="twitter" />
                                        </a>
                                    )}
                                    {siteSettings.social.youtube && (
                                        <a
                                            href={siteSettings.social.youtube}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="footer__social-link"
                                            aria-label="YouTube"
                                        >
                                            <SocialIcon platform="youtube" />
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Quick Links Column */}
                        <div className="footer__col">
                            <h4 className="footer__title">Quick Links</h4>
                            <ul className="footer__links">
                                {quickLinks.map((item) => (
                                    <li key={item.path}>
                                        <Link to={item.path} className="footer__link">
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services Column */}
                        <div className="footer__col">
                            <h4 className="footer__title">Our Services</h4>
                            {services.length > 0 ? (
                                <ul className="footer__links">
                                    {services.slice(0, 6).map((service) => (
                                        <li key={service.slug}>
                                            <Link to={`/services/${service.slug}`} className="footer__link">
                                                {service.title}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <ul className="footer__links">
                                    <li>
                                        <Link to="/services" className="footer__link">
                                            View All Services
                                        </Link>
                                    </li>
                                </ul>
                            )}
                        </div>

                        {/* Contact Column */}
                        <div className="footer__col">
                            <h4 className="footer__title">Get In Touch</h4>
                            {siteSettings.hasContactInfo ? (
                                <ul className="footer__contact">
                                    {siteSettings.email && (
                                        <li className="footer__contact-item">
                                            <Mail size={18} />
                                            <a href={`mailto:${siteSettings.email}`} className="footer__link">
                                                {siteSettings.email}
                                            </a>
                                        </li>
                                    )}
                                    {siteSettings.phone && (
                                        <li className="footer__contact-item">
                                            <Phone size={18} />
                                            <a href={`tel:${siteSettings.phone}`} className="footer__link">
                                                {siteSettings.phone}
                                            </a>
                                        </li>
                                    )}
                                    {siteSettings.address && (
                                        <li className="footer__contact-item">
                                            <MapPin size={18} />
                                            <span className="footer__text">{siteSettings.address}</span>
                                        </li>
                                    )}
                                </ul>
                            ) : (
                                <ul className="footer__contact">
                                    <li className="footer__contact-item">
                                        <Link to="/contact" className="footer__link">
                                            Contact Us
                                        </Link>
                                    </li>
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer__bottom">
                <div className="container">
                    <div className="footer__bottom-content">
                        <p className="footer__copyright">
                            © {currentYear} {siteSettings.siteName}. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
