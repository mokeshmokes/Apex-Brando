import { motion } from 'framer-motion';
import { Phone, TrendingUp } from 'lucide-react';
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaXTwitter, FaYoutube, FaGithub } from 'react-icons/fa6';
import Button from '../ui/Button';
import { useTheme } from '../../context/ThemeContext';
import { CTA, MESSAGES } from '../../utils/constants';
import { useState, useEffect } from 'react';
import './Hero.css';

const getSocialIcons = (isDark) => [
    {
        Icon: FaInstagram,
        color: '#E1306C',
        style: { top: '15%', left: '8%' },
        animate: { y: [-15, 15], x: [-5, 5] },
        duration: 4
    },
    {
        Icon: FaFacebookF,
        color: '#1877F2',
        style: { top: '45%', left: '4%' },
        animate: { y: [15, -15], x: [5, -5] },
        duration: 5
    },
    {
        Icon: FaLinkedinIn,
        color: '#0A66C2',
        style: { bottom: '20%', left: '10%' },
        animate: { y: [-10, 10], x: [-10, 10] },
        duration: 4.5
    },
    {
        Icon: FaXTwitter,
        color: isDark ? '#E7E9EA' : '#0F1419',
        style: { top: '20%', right: '10%' },
        animate: { y: [15, -15], x: [-5, 5] },
        duration: 5.5
    },
    {
        Icon: FaYoutube,
        color: '#FF0000',
        style: { top: '50%', right: '5%' },
        animate: { y: [-15, 15], x: [10, -10] },
        duration: 4.8
    },
    {
        Icon: FaGithub,
        color: isDark ? '#FFFFFF' : '#181717',
        style: { bottom: '15%', right: '15%' },
        animate: { y: [10, -10], x: [-5, 5] },
        duration: 6
    }
];

const Hero = () => {
    const { isDark } = useTheme();
    const socialIcons = getSocialIcons(isDark);
    
    // Glitch animation state
    const [word, setWord] = useState("POAS");
    const [isGlitching, setIsGlitching] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsGlitching(true);
            setTimeout(() => {
                setWord(prev => prev === "POAS" ? "ROAS" : "POAS");
                setTimeout(() => setIsGlitching(false), 300);
            }, 300);
        }, 3000);
        
        return () => clearInterval(interval);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: 'easeOut' },
        },
    };

    return (
        <section className="hero">
            <div className="hero__background">
                <div className="hero__gradient"></div>
            </div>

            <div className="hero__floating-icons">
                {socialIcons.map((icon, index) => (
                    <motion.div
                        key={index}
                        className="floating-icon"
                        style={{
                            ...icon.style,
                            boxShadow: `0 10px 40px -10px ${icon.color}60, inset 0 0 20px -5px ${icon.color}30`
                        }}
                        animate={icon.animate}
                        transition={{
                            duration: icon.duration,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut"
                        }}
                        whileHover={{ scale: 1.15, boxShadow: `0 10px 50px -5px ${icon.color}80, inset 0 0 20px 0px ${icon.color}50` }}
                    >
                        <icon.Icon color={icon.color} strokeWidth={1.5} />
                    </motion.div>
                ))}
            </div>

            <div className="container">
                <motion.div
                    className="hero__content"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div className="hero__badge" variants={itemVariants}>
                        <TrendingUp size={16} />
                        <span>Trusted by 100+ Growing Businesses</span>
                    </motion.div>

                    <motion.h1 className="hero__title" variants={itemVariants}>
                        We are a leading{' '}
                        <span 
                            className={`text-gradient glitch-text ${isGlitching ? 'active' : ''}`} 
                            data-text={word}
                            style={{ whiteSpace: 'nowrap', verticalAlign: 'baseline' }}
                        >
                            {word}
                        </span>
                        <br />
                        Marketing Agency
                    </motion.h1>

                    <motion.h2 className="hero__subtitle text-gradient" variants={itemVariants}>
                        Your Growth Starts With A Free Audit
                    </motion.h2>

                    <motion.p className="hero__description" variants={itemVariants}>
                        Our team reviews your marketing funnel, pinpoints gaps, and shows you how to scale faster with data-backed performance strategies.
                    </motion.p>

                    <motion.div className="hero__cta" variants={itemVariants}>
                        <Button
                            to="/contact"
                            variant="primary"
                            size="large"
                            icon={Phone}
                        >
                            Get Your Report
                        </Button>
                        <Button
                            to="/results"
                            variant="outline"
                            size="large"
                        >
                            See How We Scale Brands
                        </Button>
                    </motion.div>

                    <motion.div className="hero__trust" variants={itemVariants}>
                        <div className="hero__trust-item">
                            <div className="hero__trust-number">₹2.5Cr+</div>
                            <div className="hero__trust-label">Revenue Generated</div>
                        </div>
                        <div className="hero__trust-divider"></div>
                        <div className="hero__trust-item">
                            <div className="hero__trust-number">100+</div>
                            <div className="hero__trust-label">Happy Clients</div>
                        </div>
                        <div className="hero__trust-divider"></div>
                        <div className="hero__trust-item">
                            <div className="hero__trust-number">10X</div>
                            <div className="hero__trust-label">Avg ROI Growth</div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
