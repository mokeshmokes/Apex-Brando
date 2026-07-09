import { motion } from 'framer-motion';
import { getProcessIcon } from '../../utils/processIconMap';
import './ProcessStep.css';

const ProcessStep = ({ step, isAlternate }) => {
    const IconComponent = getProcessIcon(step.iconName);

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <motion.div
            className={`process-step ${isAlternate ? 'process-step--alternate' : ''}`}
            variants={itemVariants}
        >
            {/* Step Number Badge */}
            <div className="process-step__badge">
                <div className="process-step__number">{step.number}</div>
            </div>

            {/* Step Content Card */}
            <div className="process-step__card">
                <div className="process-step__icon">
                    <IconComponent size={32} strokeWidth={1.5} />
                </div>

                <div className="process-step__content">
                    <span className="process-step__label">{step.label}</span>
                    <h3 className="process-step__title">{step.title}</h3>
                    <p className="process-step__description">{step.description}</p>
                </div>
            </div>
        </motion.div>
    );
};

export default ProcessStep;
