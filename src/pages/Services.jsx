import PageTransition from '../components/common/PageTransition';
import ServicesHero from '../components/services/ServicesHero';
import ServicesGrid from '../components/services/ServicesGrid';
import ConnectedSystem from '../components/services/ConnectedSystem';
import DifferentApproach from '../components/services/DifferentApproach';
import ServicesFinalCTA from '../components/services/ServicesFinalCTA';

const Services = () => {
    return (
        <PageTransition>
            <ServicesHero />
            <ServicesGrid />
            <ConnectedSystem />
            <DifferentApproach />
            <ServicesFinalCTA />
        </PageTransition>
    );
};

export default Services;
