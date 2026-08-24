import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import ServiceDetails from '../pages/ServiceDetails';
import Process from '../pages/Process';
import CaseStudies from '../pages/CaseStudies';
import CaseStudyDetails from '../pages/CaseStudyDetails';
import Blog from '../pages/Blog';
import BlogPost from '../pages/BlogPost';
import Pricing from '../pages/Pricing';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="services" element={<Services />} />
                <Route path="services/:slug" element={<ServiceDetails />} />
                <Route path="process" element={<Process />} />
                <Route path="case-studies" element={<CaseStudies />} />
                <Route path="case-studies/:slug" element={<CaseStudyDetails />} />
                <Route path="blog" element={<Blog />} />
                <Route path="blog/:slug" element={<BlogPost />} />
                <Route path="pricing" element={<Pricing />} />
                <Route path="contact" element={<Contact />} />
                {/* Legacy route redirects */}
                <Route path="results" element={<CaseStudies />} />
                <Route path="results/:slug" element={<CaseStudyDetails />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
