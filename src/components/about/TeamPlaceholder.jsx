import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import './TeamPlaceholder.css';

const TeamPlaceholder = () => {
    return (
        <section className="team-placeholder section-lg">
            <div className="container">
                <SectionTitle
                    subtitle="Meet The Team"
                    title="The People Behind Apex Brando"
                    align="center"
                />

                <motion.div
                    className="team-placeholder__content"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="team-placeholder__icon">
                        <Users size={64} />
                    </div>
                    <p className="team-placeholder__text">
                        Team details coming soon
                    </p>
                    <p className="team-placeholder__note">
                        The passionate team behind your growth strategies will be introduced here.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default TeamPlaceholder;
