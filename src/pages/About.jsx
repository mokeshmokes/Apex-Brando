import PageTransition from '../components/common/PageTransition';
import SEO from '../components/common/SEO';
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
            <SEO
                title="About Us | Apex Brando"
                description="Learn about the mission, philosophy, and expert team behind Apex Brando — helping ambitious brands dominate through high-converting brand strategy."
                canonical="https://www.apexbrando.com/about"
                keywords="about Apex Brando, brand strategy agency, social media marketing team, digital agency story"
            />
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

