import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './ResultsConnection.css';

const ResultsConnection = () => {
    return (
        <section className="results-connection section">
            <div className="container">
                <motion.div
                    className="results-connection-content"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>See What's Possible</h2>
                    <p>
                        Explore real case studies showing the impact of strategic,
                        consistent social media execution.
                    </p>
                    <Link to="/results" className="btn btn-secondary">
                        View Case Studies
                        <ArrowRight size={20} />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default ResultsConnection;
