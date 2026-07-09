import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getServiceBySlug } from '../data/services';
import { updatePageMeta, generateServiceMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import ServiceHero from '../components/serviceDetails/ServiceHero';
import ServiceOverview from '../components/serviceDetails/ServiceOverview';
import ServiceProblem from '../components/serviceDetails/ServiceProblem';
import ServiceSolution from '../components/serviceDetails/ServiceSolution';
import ServiceProcess from '../components/serviceDetails/ServiceProcess';
import ServiceBenefits from '../components/serviceDetails/ServiceBenefits';
import ConnectedGrowth from '../components/serviceDetails/ConnectedGrowth';
import ServiceDetailsCTA from '../components/serviceDetails/ServiceDetailsCTA';
import ServiceNotFound from '../components/serviceDetails/ServiceNotFound';

const ServiceDetails = () => {
    const { slug } = useParams();
    const service = getServiceBySlug(slug);

    useEffect(() => {
        // Scroll to top when slug changes
        window.scrollTo(0, 0);

        // Update SEO meta tags if service exists
        if (service) {
            const meta = generateServiceMeta(service);
            updatePageMeta(meta);
        }
    }, [slug, service]);

    // Error or not found state
    if (!service) {
        return (
            <PageTransition>
                <ServiceNotFound />
            </PageTransition>
        );
    }

    // Success state - render service details
    return (
        <PageTransition>
            <ServiceHero service={service} imageUrl={service.imageUrl} />
            <ServiceOverview overview={service.overview} />
            <ServiceProblem problem={service.problem} />
            <ServiceSolution solution={service.solution} />
            <ServiceProcess process={service.process} />
            <ServiceBenefits benefits={service.benefits} />
            <ConnectedGrowth />
            <ServiceDetailsCTA ctaText={service.ctaText} />
        </PageTransition>
    );
};

export default ServiceDetails;
