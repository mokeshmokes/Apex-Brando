import { useEffect } from 'react';
import { getActivePricingPackage } from '../data/packages';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import PricingHero from '../components/pricing/PricingHero';
import ValueBeforePrice from '../components/pricing/ValueBeforePrice';
import PackageDisplay from '../components/pricing/PackageDisplay';
import PackageFeaturesGrid from '../components/pricing/PackageFeaturesGrid';
import NoLimitsSection from '../components/pricing/NoLimitsSection';
import ROISection from '../components/pricing/ROISection';
import PackageFitSection from '../components/pricing/PackageFitSection';
import ProcessConnection from '../components/pricing/ProcessConnection';
import ResultsConnection from '../components/pricing/ResultsConnection';
import PricingEmptyState from '../components/pricing/PricingEmptyState';
import PricingCTA from '../components/pricing/PricingCTA';

const Pricing = () => {
    const packageData = getActivePricingPackage();

    useEffect(() => {
        updatePageMeta({
            title: 'Investment & Packages | Apex Brando',
            description: 'Growth systems, not one-time costs. Explore our investment packages designed to scale your brand to 10X revenue.',
            canonical: 'https://www.apexbrando.com/pricing',
            keywords: ['marketing packages', 'agency pricing', 'growth investment', 'social media tiers'],
        });
    }, []);

    if (!packageData) {
        return (
            <PageTransition>
                <PricingHero />
                <PricingEmptyState />
            </PageTransition>
        );
    }

    return (
        <PageTransition>
            <PricingHero />
            <ValueBeforePrice valueProposition={packageData.description} />
            <PackageDisplay packageData={packageData} />
            <PackageFeaturesGrid features={packageData.features} />
            <NoLimitsSection />
            <ROISection />
            <PackageFitSection
                idealFor={packageData.idealFor}
                notIdealFor={packageData.notIdealFor}
            />
            <ProcessConnection />
            <ResultsConnection />
            <PricingCTA />
        </PageTransition>
    );
};

export default Pricing;
