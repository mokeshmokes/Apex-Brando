import './ServiceDetailsSkeleton.css';

const ServiceDetailsSkeleton = () => {
    return (
        <div className="service-skeleton">
            <div className="service-skeleton__hero">
                <div className="container">
                    <div className="service-skeleton__hero-content">
                        <div>
                            <div className="skeleton-box skeleton-title"></div>
                            <div className="skeleton-box skeleton-text"></div>
                            <div className="skeleton-box skeleton-text"></div>
                            <div className="skeleton-box skeleton-text"></div>
                            <div className="skeleton-buttons">
                                <div className="skeleton-box skeleton-button"></div>
                                <div className="skeleton-box skeleton-button"></div>
                            </div>
                        </div>
                        <div className="skeleton-box skeleton-image"></div>
                    </div>
                </div>
            </div>

            <div className="service-skeleton__section">
                <div className="container">
                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <div className="skeleton-box skeleton-title"></div>
                        <div className="skeleton-box skeleton-text"></div>
                        <div className="skeleton-box skeleton-text"></div>
                        <div className="skeleton-box skeleton-text"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceDetailsSkeleton;
