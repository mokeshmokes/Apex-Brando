import PageTransition from '../components/common/PageTransition';
import SEO from '../components/common/SEO';
import ResultsHero from '../components/results/ResultsHero';
import FeaturedCaseStudy from '../components/results/FeaturedCaseStudy';
import CaseStudyGrid from '../components/results/CaseStudyGrid';

const CaseStudies = () => {
    return (
        <PageTransition>
            <SEO
                title="Client Case Studies & Results | Apex Brando"
                description="Explore real client case studies and proven ROI metrics delivered by Apex Brando through high-impact brand strategy and social media growth."
                canonical="https://www.apexbrando.com/case-studies"
                keywords="case studies, client results, social media marketing ROI, brand growth proof, testimonials"
            />
            <ResultsHero />
            <FeaturedCaseStudy />
            <CaseStudyGrid />
        </PageTransition>
    );
};

export default CaseStudies;

