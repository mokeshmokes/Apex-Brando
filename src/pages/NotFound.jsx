import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import './NotFound.css';

const NotFound = () => {
    return (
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
                            onClick={() => window.history.back()}
                            variant="outline"
                            icon={ArrowLeft}
                            iconPosition="left"
                        >
                            Go Back
                        </Button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default NotFound;
