import PageTransition from '../components/common/PageTransition';
import Hero from '../components/home/Hero';
import ProblemSection from '../components/home/ProblemSection';
import BlueprintSection from '../components/home/BlueprintSection';
import GrowthStrategy from '../components/home/GrowthStrategy';
import ServicesPreview from '../components/home/ServicesPreview';
import WhyApexBrando from '../components/home/WhyApexBrando';
import FinalCTA from '../components/home/FinalCTA';

const Home = () => {
    return (
        <PageTransition>
            <Hero />
            <ProblemSection />
            <BlueprintSection />
            <GrowthStrategy />
            <ServicesPreview />
            <WhyApexBrando />
            <FinalCTA />
        </PageTransition>
    );
};

export default Home;
