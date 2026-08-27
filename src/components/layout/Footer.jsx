import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaInstagram, FaFacebook, FaLinkedin, FaTwitter, FaYoutube } from 'react-icons/fa';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { resolveLinkUrl, isInternalLink } from '../../utils/linkResolver';
import { getAllServices } from '../../data/services';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const settings = useSiteSettings();
    const services = getAllServices();

    // Social media icon mapping
    const SocialIcon = ({ platform }) => {
        const lowerPlatform = platform ? platform.toLowerCase() : '';
        switch (lowerPlatform) {
            case 'instagram':
                return <FaInstagram size={20} />;
            case 'facebook':
                return <FaFacebook size={20} />;
            case 'linkedin':
                return <FaLinkedin size={20} />;
            case 'twitter':
                return <FaTwitter size={20} />;
            case 'youtube':
                return <FaYoutube size={20} />;
            default:
                return null;
        }
    };

    return (
        <footer className="footer">
            <div className="footer__main">
                <div className="container">
                    <div className="footer__grid">
                        {/* Brand Column */}
                        <div className="footer__col footer__col--brand">
                            <Link to="/" className="footer__logo">
                                <span className="footer__logo-text">{settings.siteName}</span>
                            </Link>
                            <p className="footer__tagline">
                                {settings.footerDescription || settings.shortDescription || 'Elevate Your Brand. Dominate Your Market.'}
                            </p>

                            {/* Social Links - only show if at least one exists */}
                            {settings.hasSocialLinks && (
                                <div className="footer__social">
                                    {settings.socialLinks.map((social, index) => (
                                        <a
                                            key={index}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="footer__social-link"
                                            aria-label={social.label || social.platform}
                                        >
                                            <SocialIcon platform={social.platform} />
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Quick Links Column */}
                        <div className="footer__col">
                            <h4 className="footer__title">Quick Links</h4>
                            {settings.footerLinks && settings.footerLinks.length > 0 ? (
                                <ul className="footer__links">
                                    {settings.footerLinks.map((item, index) => {
                                        const linkUrl = resolveLinkUrl(item.link);

                                        return isInternalLink(item.link) ? (
                                            <li key={index}>
                                                <Link to={linkUrl} className="footer__link">
                                                    {item.label}
                                                </Link>
                                            </li>
                                        ) : (
                                            <li key={index}>
                                                <a
                                                    href={linkUrl}
                                                    className="footer__link"
                                                    target={item.link.openInNewTab ? '_blank' : undefined}
                                                    rel={item.link.openInNewTab ? 'noopener noreferrer' : undefined}
                                                >
                                                    {item.label}
                                                </a>
                                            </li>
                                        );
                                    })}
                                </ul>
                            ) : (
                                <ul className="footer__links">
                                    <li><Link to="/" className="footer__link">Home</Link></li>
                                    <li><Link to="/about" className="footer__link">About</Link></li>
                                    <li><Link to="/services" className="footer__link">Services</Link></li>
                                    <li><Link to="/contact" className="footer__link">Contact</Link></li>
                                </ul>
                            )}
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
                            {settings.hasContactInfo ? (
                                <ul className="footer__contact">
                                    {settings.email && (
                                        <li className="footer__contact-item">
                                            <Mail size={18} />
                                            <a href={`mailto:${settings.email}`} className="footer__link">
                                                {settings.email}
                                            </a>
                                        </li>
                                    )}
                                    {settings.phone && (
                                        <li className="footer__contact-item">
                                            <Phone size={18} />
                                            <a href={`tel:${settings.phone}`} className="footer__link">
                                                {settings.phone}
                                            </a>
                                        </li>
                                    )}
                                    {settings.address && (
                                        <li className="footer__contact-item">
                                            <MapPin size={18} />
                                            <a 
                                                href={`https://maps.google.com/?q=${encodeURIComponent(settings.address)}`} 
                                                className="footer__link" 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                            >
                                                {settings.address}
                                            </a>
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
                            © {currentYear} {settings.siteName}. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
