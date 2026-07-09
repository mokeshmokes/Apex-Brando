import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import PageTransition from '../components/common/PageTransition';
import Button from '../components/ui/Button';
import { servicesData } from '../utils/servicesData';
import './ServiceDetails.css';

const ServiceDetails = () => {
    const { slug } = useParams();
    const service = servicesData[slug];

    // If slug doesn't exist, redirect to the main services page
    if (!service) {
        return <Navigate to="/services" replace />;
    }

    const { icon: Icon } = service;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        visible: {
            opacity: 1, 
            y: 0, 
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 20
            }
        }
    };

    const listContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.4
            }
        }
    };

    const listItemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1, x: 0,
            transition: { type: "spring", stiffness: 100 }
        }
    };

    useEffect(() => {
        const fetchService = async () => {
            try {
                setLoading(true);
                setError(false);

                const data = await client.fetch(serviceBySlugQuery, { slug });

                if (data) {
                    setService(data);

                    // Update SEO meta tags
                    const meta = generateServiceMeta(data);
                    updatePageMeta(meta);
                } else {
                    setError(true);
                }
            } catch (err) {
                console.error('Error fetching service:', err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchService();

        // Scroll to top when slug changes
        window.scrollTo(0, 0);
    }, [slug]);

    // Loading state
    if (loading) {
        return (
            <PageTransition>
                <ServiceDetailsSkeleton />
            </PageTransition>
        );
    }

    // Error or not found state
    if (error || !service) {
        return (
            <PageTransition>
                <ServiceNotFound />
            </PageTransition>
        );
    }

    // Success state - render service details
    return (
        <PageTransition>
            <div className="service-details-wrapper">
                {/* Animated Background Elements */}
                <div className="sd-bg-elements">
                    <motion.div 
                        className="sd-orb sd-orb-1" 
                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3], rotate: [0, 90, 0] }} 
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }} 
                    />
                    <motion.div 
                        className="sd-orb sd-orb-2" 
                        animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2], rotate: [0, -90, 0] }} 
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }} 
                    />
                    <div className="sd-grid-overlay"></div>
                </div>

                <div className="container service-details">
                    <motion.div 
                        className="service-details__header"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div 
                            className="service-details__icon-wrapper"
                            variants={itemVariants}
                            whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                            transition={{ duration: 0.5 }}
                        >
                            <Icon size={48} strokeWidth={1.5} />
                        </motion.div>
                        <motion.h1 className="service-details__title" variants={itemVariants}>{service.title}</motion.h1>
                        <motion.p className="service-details__desc" variants={itemVariants}>{service.description}</motion.p>
                    </motion.div>

                    <div className="service-details__content">
                        <motion.div 
                            className="service-details__card"
                            initial={{ opacity: 0, x: -50, rotateY: -15 }}
                            animate={{ opacity: 1, x: 0, rotateY: 0 }}
                            transition={{ duration: 0.8, type: "spring", bounce: 0.4, delay: 0.2 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                        >
                            <h3>What's Included</h3>
                            <motion.ul 
                                className="service-details__list"
                                variants={listContainerVariants}
                                initial="hidden"
                                animate="visible"
                            >
                                {service.benefits.map((benefit, index) => (
                                    <motion.li key={index} variants={listItemVariants}>
                                        <CheckCircle2 className="service-details__list-icon" size={20} />
                                        <span>{benefit}</span>
                                    </motion.li>
                                ))}
                            </motion.ul>

                            <motion.div 
                                className="service-details__deliverables"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 }}
                            >
                                <h4><Sparkles size={20} className="text-primary" /> The Deliverable</h4>
                                <p>{service.deliverables}</p>
                            </motion.div>
                        </motion.div>

                        <motion.div 
                            className="service-details__card"
                            initial={{ opacity: 0, x: 50, rotateY: 15 }}
                            animate={{ opacity: 1, x: 0, rotateY: 0 }}
                            transition={{ duration: 0.8, type: "spring", bounce: 0.4, delay: 0.4 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                        >
                            <h3>Why It Matters</h3>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: 'var(--space-md)' }}>
                                In today's hyper-competitive market, simply "posting" is not enough. 
                                Our {service.title.toLowerCase()} service is designed to build trust, command authority, and ultimately drive revenue.
                            </p>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                We handle the heavy lifting so you can focus on what you do best: running your business. Let our experts implement the systems that have successfully scaled our partners.
                            </p>
                        </motion.div>
                    </div>

                    <motion.div 
                        className="service-details__cta"
                        initial={{ opacity: 0, y: 40, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.6, type: "spring", delay: 0.8 }}
                    >
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ display: 'inline-block' }}>
                            <Button to="/contact" variant="primary" size="large" icon={ArrowRight}>
                                Book a Strategy Call
                            </Button>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </PageTransition>
    );
};

export default ServiceDetails;
