import PageTransition from '../components/common/PageTransition';
import SEO from '../components/common/SEO';
import ProcessHero from '../components/process/ProcessHero';
import ProcessIntro from '../components/process/ProcessIntro';
import ProcessTimeline from '../components/process/ProcessTimeline';
import ConnectedSystem from '../components/process/ConnectedSystem';
import ResultsTransition from '../components/process/ResultsTransition';
import ProcessCTA from '../components/process/ProcessCTA';

const Process = () => {
    return (
        <PageTransition>
            <SEO
                title="Our Process | Apex Brando"
                description="Discover our 10X Revenue Blueprint: a proven step-by-step framework from audit and strategic positioning to content scaling and automated revenue conversion."
                canonical="https://www.apexbrando.com/process"
                keywords="marketing framework, growth blueprint, content production process, sales funnels, scaling roadmap"
            />
            <ProcessHero />
            <ProcessIntro />
            <ProcessTimeline />
            <ConnectedSystem />
            <ResultsTransition />
            <ProcessCTA />
        </PageTransition>
    );
};

export default Process;

