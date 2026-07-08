import { Link } from 'react-router-dom';
import {
    Mail,
    Phone,
    MapPin,
    Share2
} from 'lucide-react';
import { BRAND, SOCIAL_LINKS, NAV_ITEMS } from '../../utils/constants';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = NAV_ITEMS.filter(item => !item.hasDropdown);

    const services = NAV_ITEMS.find(item => item.hasDropdown)?.dropdownItems || [];

    return (
        <footer className="footer">
            <div className="footer__main">
                <div className="container">
                    <div className="footer__grid">
                        {/* Brand Column */}
                        <div className="footer__col footer__col--brand">
                            <Link to="/" className="footer__logo">
                                <span className="footer__logo-text">Apex Brando</span>
                            </Link>
                            <p className="footer__tagline">
                                {BRAND.tagline}
                            </p>
                            <div className="footer__social">
                                <a
                                    href={SOCIAL_LINKS.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer__social-link"
                                    aria-label="Instagram"
                                >
                                    <Share2 size={20} />
                                </a>
                                <a
                                    href={SOCIAL_LINKS.facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer__social-link"
                                    aria-label="Facebook"
                                >
                                    <Share2 size={20} />
                                </a>
                                <a
                                    href={SOCIAL_LINKS.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer__social-link"
                                    aria-label="LinkedIn"
                                >
                                    <Share2 size={20} />
                                </a>
                                <a
                                    href={SOCIAL_LINKS.twitter}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer__social-link"
                                    aria-label="Twitter"
                                >
                                    <Share2 size={20} />
                                </a>
                                <a
                                    href={SOCIAL_LINKS.youtube}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer__social-link"
                                    aria-label="YouTube"
                                >
                                    <Share2 size={20} />
                                </a>
                            </div>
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
                            <ul className="footer__links">
                                {services.slice(1).map((service) => (
                                    <li key={service.path}>
                                        <Link to={service.path} className="footer__link">
                                            {service.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Column */}
                        <div className="footer__col">
                            <h4 className="footer__title">Get In Touch</h4>
                            <ul className="footer__contact">
                                <li className="footer__contact-item">
                                    <Mail size={18} />
                                    <a href={`mailto:${BRAND.email}`} className="footer__link">
                                        {BRAND.email}
                                    </a>
                                </li>
                                <li className="footer__contact-item">
                                    <Phone size={18} />
                                    <a href={`tel:${BRAND.phone}`} className="footer__link">
                                        {BRAND.phone}
                                    </a>
                                </li>
                                <li className="footer__contact-item">
                                    <MapPin size={18} />
                                    <span className="footer__text">{BRAND.address}</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer__bottom">
                <div className="container">
                    <div className="footer__bottom-content">
                        <p className="footer__copyright">
                            © {currentYear} {BRAND.name}. All rights reserved.
                        </p>
                        <div className="footer__legal">
                            <Link to="/privacy" className="footer__legal-link">
                                Privacy Policy
                            </Link>
                            <Link to="/terms" className="footer__legal-link">
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
