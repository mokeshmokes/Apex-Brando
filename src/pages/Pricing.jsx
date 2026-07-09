import { useState, useEffect } from 'react';
import { client } from '../lib/sanity/client';
import { packagesQuery } from '../lib/sanity/queries';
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
    const [packageData, setPackageData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        updatePageMeta({
            title: 'Investment & Packages - Apex Brando',
            description: 'Growth systems, not one-time costs. Explore our investment packages designed around your business goals.',
        });

        const fetchPackageData = async () => {
            try {
                const packages = await client.fetch(packagesQuery);

                // Get the first active package (supports multiple packages in future)
                const primaryPackage = packages[0];

                if (primaryPackage) {
                    setPackageData(primaryPackage);
                }
                setLoading(false);
            } catch (err) {
                console.error('Error fetching package data:', err);
                setError(true);
                setLoading(false);
            }
        };

        fetchPackageData();
    }, []);

    if (loading) {
        return (
            <PageTransition>
                <div className="container section" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="spinner" style={{ width: '50px', height: '50px', border: '4px solid var(--border-color)', borderTop: '4px solid var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                </div>
            </PageTransition>
        );
    }

    if (error || !packageData) {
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
            <ValueBeforePrice valueProposition={packageData.valueProposition} />
            <PackageDisplay packageData={packageData} />
            <PackageFeaturesGrid features={packageData.features} />
            <NoLimitsSection noLimitsMessage={packageData.noLimitsMessage} />
            <ROISection roiMessaging={packageData.roiMessaging} />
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
