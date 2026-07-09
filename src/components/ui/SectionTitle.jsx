import { motion } from 'framer-motion';
import './SectionTitle.css';

const SectionTitle = ({
    subtitle,
    title,
    description,
    align = 'center',
    className = '',
    icon: Icon,
}) => {
    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <motion.div
            className={`section-title section-title--${align} ${className}`}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
        >
            {subtitle && (
                <motion.p className="section-title__subtitle" variants={itemVariants}>
                    {Icon && <Icon size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />}
                    {subtitle}
                </motion.p>
            )}

            {title && (
                <motion.h2 className="section-title__title" variants={itemVariants}>
                    {title}
                </motion.h2>
            )}

            {description && (
                <motion.p className="section-title__description" variants={itemVariants}>
                    {description}
                </motion.p>
            )}
        </motion.div>
    );
};

export default SectionTitle;
