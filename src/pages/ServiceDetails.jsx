import { useParams } from 'react-router-dom';
import PageTransition from '../components/common/PageTransition';

const ServiceDetails = () => {
    const { slug } = useParams();

    return (
        <PageTransition>
            <div className="container section">
                <h1>Service: {slug}</h1>
                <p>Individual service page content from Sanity CMS coming soon...</p>
            </div>
        </PageTransition>
    );
};

export default ServiceDetails;
