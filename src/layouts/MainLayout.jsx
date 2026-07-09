import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ScrollToTop from '../components/common/ScrollToTop';
import CustomCursor from '../components/ui/CustomCursor';

const MainLayout = () => {
    return (
        <>
            <CustomCursor />
            <ScrollToTop />
            <Navbar />
            <main style={{ marginTop: '80px', minHeight: 'calc(100vh - 80px)' }}>
                <Outlet />
            </main>
            <Footer />
        </>
    );
};

export default MainLayout;
