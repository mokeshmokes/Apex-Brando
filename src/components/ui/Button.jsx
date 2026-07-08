import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Button.css';

const Button = ({
    children,
    variant = 'primary',
    size = 'medium',
    to,
    href,
    onClick,
    type = 'button',
    disabled = false,
    fullWidth = false,
    icon: Icon,
    iconPosition = 'right',
    className = '',
    ...props
}) => {
    const baseClass = 'btn';
    const variantClass = `btn--${variant}`;
    const sizeClass = `btn--${size}`;
    const fullWidthClass = fullWidth ? 'btn--full-width' : '';
    const classes = `${baseClass} ${variantClass} ${sizeClass} ${fullWidthClass} ${className}`.trim();

    const content = (
        <>
            {Icon && iconPosition === 'left' && <Icon className="btn__icon btn__icon--left" size={size === 'small' ? 16 : 20} />}
            <span className="btn__text">{children}</span>
            {Icon && iconPosition === 'right' && <Icon className="btn__icon btn__icon--right" size={size === 'small' ? 16 : 20} />}
        </>
    );

    // External link
    if (href) {
        return (
            <motion.a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={classes}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                {...props}
            >
                {content}
            </motion.a>
        );
    }

    // Internal link (React Router)
    if (to) {
        return (
            <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                <Link to={to} className={classes} {...props}>
                    {content}
                </Link>
            </motion.div>
        );
    }

    // Regular button
    return (
        <motion.button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={classes}
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
            {...props}
        >
            {content}
        </motion.button>
    );
};

export default Button;
