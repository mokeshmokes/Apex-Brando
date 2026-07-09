import PageTransition from '../components/common/PageTransition';
import ProcessHero from '../components/process/ProcessHero';
import ProcessIntro from '../components/process/ProcessIntro';
import ProcessTimeline from '../components/process/ProcessTimeline';
import ConnectedSystem from '../components/process/ConnectedSystem';
import ResultsTransition from '../components/process/ResultsTransition';
import ProcessCTA from '../components/process/ProcessCTA';

const Process = () => {
    return (
        <PageTransition>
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
