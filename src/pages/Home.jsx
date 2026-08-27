import PageTransition from '../components/common/PageTransition';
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
