import PageTransition from '../components/common/PageTransition';
import AboutHero from '../components/about/AboutHero';
import BrandStory from '../components/about/BrandStory';
import MissionVision from '../components/about/MissionVision';
import Philosophy from '../components/about/Philosophy';
import OurApproach from '../components/about/OurApproach';
import WhyChoose from '../components/about/WhyChoose';
import TeamPlaceholder from '../components/about/TeamPlaceholder';
import AboutFinalCTA from '../components/about/AboutFinalCTA';

const About = () => {
    return (
        <PageTransition>
            <AboutHero />
            <BrandStory />
            <MissionVision />
            <Philosophy />
            <OurApproach />
            <WhyChoose />
            <TeamPlaceholder />
            <AboutFinalCTA />
        </PageTransition>
    );
};

export default About;
