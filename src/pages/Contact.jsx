import { useEffect } from 'react';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import ContactHero from '../components/contact/ContactHero';
import LeadForm from '../components/contact/LeadForm';
import ContactInfo from '../components/contact/ContactInfo';

const Contact = () => {
    useEffect(() => {
        updatePageMeta({
            title: 'Contact Us - Book a Strategy Call | Apex Brando',
            description: 'Ready to build a system that scales your business? Tell us about your marketing challenges and growth goals. Book your 1-on-1 strategy call today.',
            canonical: 'https://www.apexbrando.com/contact',
            keywords: ['contact Apex Brando', 'book strategy call', 'hire social media agency', 'marketing consultation'],
        });
    }, []);

    return (
        <PageTransition>
            <ContactHero />
            <LeadForm />
            <ContactInfo />
        </PageTransition>
    );
};

export default Contact;
