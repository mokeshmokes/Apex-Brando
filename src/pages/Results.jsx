import PageTransition from '../components/common/PageTransition';
import ResultsHero from '../components/results/ResultsHero';
import FeaturedCaseStudy from '../components/results/FeaturedCaseStudy';
import CaseStudyGrid from '../components/results/CaseStudyGrid';

const Results = () => {
    return (
        <PageTransition>
            <ResultsHero />
            <FeaturedCaseStudy />
            <CaseStudyGrid />
        </PageTransition>
    );
};

export default Results;
