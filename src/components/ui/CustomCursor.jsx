import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import './CustomCursor.css';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const { isDark } = useTheme();

    useEffect(() => {
        // Only show custom cursor on desktop devices where a fine pointer is used
        if (window.matchMedia('(pointer: coarse)').matches) return;

        const updateMousePosition = (e) => {
            if (!isVisible) setIsVisible(true);
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e) => {
            // Check if hovered element is clickable
            const isClickable = e.target.closest('a, button, [role="button"], input, select, textarea, .floating-icon, .cursor-pointer');
            setIsHovering(!!isClickable);
        };

        const handleMouseLeave = () => {
            setIsVisible(false);
        };

        const handleMouseEnter = () => {
            setIsVisible(true);
        };

        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('mouseover', handleMouseOver);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);
        };
    }, [isVisible]);

    if (window.matchMedia('(pointer: coarse)').matches) return null;

    const variants = {
        default: {
            x: mousePosition.x - 16,
            y: mousePosition.y - 16,
            scale: 1,
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(37, 99, 235, 0.15)',
            border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(37, 99, 235, 0.5)'}`,
            opacity: isVisible ? 1 : 0
        },
        hover: {
            x: mousePosition.x - 24,
            y: mousePosition.y - 24,
            scale: 1.5,
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(37, 99, 235, 0.05)',
            border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(37, 99, 235, 0.8)'}`,
            opacity: isVisible ? 1 : 0
        }
    };

    const dotVariants = {
        default: {
            x: mousePosition.x - 4,
            y: mousePosition.y - 4,
            backgroundColor: isDark ? '#FFFFFF' : '#2563EB',
            opacity: isVisible ? 1 : 0
        },
        hover: {
            x: mousePosition.x - 4,
            y: mousePosition.y - 4,
            backgroundColor: isDark ? '#FFFFFF' : '#2563EB',
            opacity: 0 // Hide dot on hover to focus on expanded ring
        }
    };

    return (
        <>
            <motion.div
                className="custom-cursor-ring"
                variants={variants}
                animate={isHovering ? 'hover' : 'default'}
                transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 28,
                    mass: 0.5
                }}
            />
            <motion.div
                className="custom-cursor-dot"
                variants={dotVariants}
                animate={isHovering ? 'hover' : 'default'}
                transition={{
                    type: 'tween',
                    duration: 0.05 // Dot follows much faster
                }}
            />
        </>
    );
};

export default CustomCursor;
