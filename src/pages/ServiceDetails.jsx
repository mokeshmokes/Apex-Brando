import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { client } from '../lib/sanity/client';
import { serviceBySlugQuery } from '../lib/sanity/queries';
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
import ServiceDetailsSkeleton from '../components/serviceDetails/ServiceDetailsSkeleton';
import ServiceNotFound from '../components/serviceDetails/ServiceNotFound';

const ServiceDetails = () => {
    const { slug } = useParams();
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchService = async () => {
            try {
                setLoading(true);
                setError(false);

                const data = await client.fetch(serviceBySlugQuery, { slug });

                if (data) {
                    setService(data);

                    // Update SEO meta tags
                    const meta = generateServiceMeta(data);
                    updatePageMeta(meta);
                } else {
                    setError(true);
                }
            } catch (err) {
                console.error('Error fetching service:', err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchService();

        // Scroll to top when slug changes
        window.scrollTo(0, 0);
    }, [slug]);

    // Loading state
    if (loading) {
        return (
            <PageTransition>
                <ServiceDetailsSkeleton />
            </PageTransition>
        );
    }

    // Error or not found state
    if (error || !service) {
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
