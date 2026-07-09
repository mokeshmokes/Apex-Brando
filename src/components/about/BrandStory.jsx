import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import './BrandStory.css';

const BrandStory = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.2
            },
        },
    };

    const paragraphVariants = {
        hidden: { opacity: 0, y: 20, filter: "blur(5px)" },
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.8, type: "spring" },
        },
    };

    return (
        <section className="brand-story section-lg">
            <div className="container">
                <SectionTitle
                    subtitle="Our Story"
                    title="Why Apex Brando Exists"
                    align="center"
                />

                <motion.div
                    className="brand-story__content"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    <div className="brand-story__text-container">
                        <motion.p className="brand-story__paragraph" variants={paragraphVariants}>
                            Many businesses already have a strong product or service. They understand
                            their market. They deliver real value to their customers. But they struggle
                            to grow because they lack something critical.
                        </motion.p>

                        <motion.p className="brand-story__paragraph brand-story__paragraph--emphasis" variants={paragraphVariants}>
                            It's not the quality of their offer. It's the system to scale it.
                        </motion.p>

                        <motion.p className="brand-story__paragraph" variants={paragraphVariants}>
                            They lack <strong>visibility</strong> in a crowded market. They lack
                            <strong> consistent positioning</strong> that builds authority. They lack
                            <strong> audience trust</strong> that comes from strategic content. They
                            lack a <strong>structured content system</strong> that drives results. And
                            they lack a <strong>clear conversion strategy</strong> that turns attention
                            into customers.
                        </motion.p>

                        <motion.p className="brand-story__paragraph" variants={paragraphVariants}>
                            <strong>Apex Brando exists to bridge that gap.</strong> We help businesses
                            with valuable offerings build the growth systems they need to scale. We don't
                            just create content for the sake of posting. We build authority, establish trust,
                            and create predictable paths from awareness to conversion.
                        </motion.p>

                        <motion.p className="brand-story__paragraph brand-story__paragraph--final" variants={paragraphVariants}>
                            If you're confident in your product or service, you shouldn't have to struggle
                            with growth. You have the value. We build the system to scale it.
                        </motion.p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default BrandStory;
