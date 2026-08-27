import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Compass, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import SEO from '../components/common/SEO';
import PageTransition from '../components/common/PageTransition';
import './NotFound.css';

const NotFound = () => {
    return (
        <PageTransition>
            <SEO
                title="404 - Page Not Found | Apex Brando"
                description="The page you are looking for does not exist or has been moved."
                robots="noindex, follow"
            />
            <div className="not-found">
            <div className="container">
                <motion.div
                    className="not-found__content"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.h1
                        className="not-found__title"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        404
                    </motion.h1>
                    <h2 className="not-found__subtitle">Page Not Found</h2>
                    <p className="not-found__description">
                        The page you're looking for doesn't exist or has been moved.
                    </p>
                    <div className="not-found__actions">
                        <Button
                            to="/"
                            variant="primary"
                            icon={Home}
                        >
                            Go to Homepage
                        </Button>
                        <Button
                            to="/services"
                            variant="outline"
                            icon={Compass}
                        >
                            Explore Services
                        </Button>
                    </div>
                    <div className="not-found__secondary">
                        <Button
                            to="/contact"
                            variant="ghost"
                            icon={Phone}
                        >
                            Book a Strategy Call
                        </Button>
                    </div>
                </motion.div>
            </div>
            </div>
        </PageTransition>
    );
};

export default NotFound;
