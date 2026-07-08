import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import './BrandStory.css';

const BrandStory = () => {
    const storyVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7 },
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
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={storyVariants}
                >
                    <div className="brand-story__text">
                        <p className="brand-story__paragraph">
                            Many businesses already have a strong product or service. They understand
                            their market. They deliver real value to their customers. But they struggle
                            to grow because they lack something critical.
                        </p>

                        <p className="brand-story__paragraph brand-story__paragraph--emphasis">
                            It's not the quality of their offer. It's the system to scale it.
                        </p>

                        <p className="brand-story__paragraph">
                            They lack <strong>visibility</strong> in a crowded market. They lack
                            <strong> consistent positioning</strong> that builds authority. They lack
                            <strong> audience trust</strong> that comes from strategic content. They
                            lack a <strong>structured content system</strong> that drives results. And
                            they lack a <strong>clear conversion strategy</strong> that turns attention
                            into customers.
                        </p>

                        <p className="brand-story__paragraph">
                            <strong>Apex Brando exists to bridge that gap.</strong> We help businesses
                            with valuable offerings build the growth systems they need to scale. We don't
                            just create content for the sake of posting. We build authority, establish trust,
                            and create predictable paths from awareness to conversion.
                        </p>

                        <p className="brand-story__paragraph brand-story__paragraph--final">
                            If you're confident in your product or service, you shouldn't have to struggle
                            with growth. You have the value. We build the system to scale it.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default BrandStory;
