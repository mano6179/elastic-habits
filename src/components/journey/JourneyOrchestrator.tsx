'use client';

import { JourneyProvider, useJourney } from './JourneyContext';
import StepHero from './StepHero';
import StepLifePhase from './StepLifePhase';
import StepEnergy from './StepEnergy';
import StepElasticHabit from './StepElasticHabit';
import StepIdentity from './StepIdentity';
import StepAwareness from './StepAwareness';
import StepSupport from './StepSupport';
import StepAppPreview from './StepAppPreview';
import StepEmail from './StepEmail';
import StepConfirmation from './StepConfirmation';

function JourneyContent() {
    const { step } = useJourney();

    const renderStep = () => {
        switch (step) {
            case 0: return <StepHero />;
            case 1: return <StepLifePhase />;
            case 2: return <StepEnergy />;
            case 3: return <StepElasticHabit />;
            case 4: return <StepIdentity />;
            case 5: return <StepAwareness />;
            case 6: return <StepSupport />;
            case 7: return <StepAppPreview />;
            case 8: return <StepEmail />;
            case 9: return <StepConfirmation />;
            default: return <StepHero />;
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4">
            {renderStep()}
        </div>
    );
}

export default function JourneyOrchestrator() {
    return (
        <JourneyProvider>
            <JourneyContent />
        </JourneyProvider>
    );
}
