import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './ProcessConnection.css';

const ProcessConnection = () => {
    return (
        <section className="process-connection section">
            <div className="container">
                <motion.div
                    className="process-connection-content"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>How It Works</h2>
                    <p>
                        Your investment powers our complete 8-step growth process—from deep research
                        and strategy development to consistent execution and ongoing optimization.
                    </p>
                    <Link to="/process" className="btn btn-secondary">
                        View Our Process
                        <ArrowRight size={20} />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default ProcessConnection;
