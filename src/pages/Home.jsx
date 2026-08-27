import PageTransition from '../components/common/PageTransition';
import SEO from '../components/common/SEO';
import Hero from '../components/home/Hero';
import About from '../components/about/About';
import Problem from '../components/problem/Problem';
import OurExpertise from '../components/home/OurExpertise';
import HowWeWork from '../components/home/HowWeWork';
import ResultsSection from '../components/home/ResultsSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import BlogSection from '../components/home/BlogSection';
import ContactSection from '../components/home/ContactSection';
import FAQSection from '../components/home/FAQSection';

const Home = () => {
    return (
        <PageTransition>
            <SEO
                title="Apex Brando | Social Media Growth & Brand Strategy Agency"
                description="Scale your brand and achieve 10X revenue with our strategic social media marketing, bespoke content creation, and data-backed performance systems."
                canonical="https://www.apexbrando.com/"
                keywords="social media agency, brand growth, revenue acceleration, digital marketing, viral content strategy"
            />
            <Hero />
            <ResultsSection />
            <About />
            <Problem />
            <OurExpertise />
            <HowWeWork />
            <TestimonialsSection />
            <BlogSection />
            <FAQSection />
            <ContactSection />
        </PageTransition>
    );
};

export default Home;

