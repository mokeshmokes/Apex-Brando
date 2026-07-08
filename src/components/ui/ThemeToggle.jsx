import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import './ThemeToggle.css';

const ThemeToggle = () => {
    const { theme, toggleTheme, isDark } = useTheme();

    return (
        <motion.button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <motion.div
                initial={false}
                animate={{
                    rotate: isDark ? 180 : 0,
                    scale: isDark ? 0.8 : 1,
                }}
                transition={{ duration: 0.3 }}
            >
                {isDark ? (
                    <Moon className="theme-toggle__icon" size={20} />
                ) : (
                    <Sun className="theme-toggle__icon" size={20} />
                )}
            </motion.div>
        </motion.button>
    );
};

export default ThemeToggle;
