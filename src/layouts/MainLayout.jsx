import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ScrollToTop from '../components/common/ScrollToTop';
import CustomCursor from '../components/ui/CustomCursor';

const MainLayout = () => {
    return (
        <>
            <CustomCursor />
            <ScrollToTop />
            <Header />
            <main style={{ minHeight: '100vh' }}>
                <Outlet />
            </main>
            <Footer />
        </>
    );
};

export default MainLayout;
