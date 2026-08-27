import PageTransition from '../components/common/PageTransition';
import SEO from '../components/common/SEO';
import ServicesHero from '../components/services/ServicesHero';
import ServicesGrid from '../components/services/ServicesGrid';
import ConnectedSystem from '../components/services/ConnectedSystem';
import DifferentApproach from '../components/services/DifferentApproach';
import ServicesFinalCTA from '../components/services/ServicesFinalCTA';

const Services = () => {
    return (
        <PageTransition>
            <SEO
                title="Our Services | Apex Brando"
                description="Explore our specialized growth services: Content Strategy, Video Production, Video Editing, Social Media Management, DM Automation, and Performance Marketing."
                canonical="https://www.apexbrando.com/services"
                keywords="social media management, short form video, content strategy, performance ads, lead generation, DM automation"
            />
            <ServicesHero />
            <ServicesGrid />
            <ConnectedSystem />
            <DifferentApproach />
            <ServicesFinalCTA />
        </PageTransition>
    );
};

export default Services;

