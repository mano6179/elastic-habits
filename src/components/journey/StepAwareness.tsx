'use client';

import { useJourney } from './JourneyContext';
import Section from '../Section';

export default function StepAwareness() {
    const { nextStep } = useJourney();

    return (
        <Section className="text-center min-h-[60vh] flex flex-col justify-center items-center animate-in fade-in duration-700">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8">
                Your energy isn’t random.
            </h2>

            {/* Simple illustration of a week wave */}
            <div className="flex h-32 items-end space-x-2 mb-10 opacity-80">
                <div className="w-8 bg-primary/20 h-[60%] rounded-t-sm"></div>
                <div className="w-8 bg-primary/40 h-[80%] rounded-t-sm"></div>
                <div className="w-8 bg-primary/80 h-[100%] rounded-t-sm"></div>
                <div className="w-8 bg-primary/30 h-[40%] rounded-t-sm"></div>
                <div className="w-8 bg-primary/50 h-[70%] rounded-t-sm animate-pulse"></div>
                <div className="w-8 bg-primary/20 h-[50%] rounded-t-sm"></div>
                <div className="w-8 bg-primary/10 h-[30%] rounded-t-sm"></div>
                {/* Simple day labels */}
            </div>

            <p className="font-sans text-lg text-foreground-muted max-w-lg mb-10 leading-relaxed">
                Noticing patterns helps anticipate low-capacity days before burnout hits.
            </p>

            <button
                onClick={nextStep}
                className="px-8 py-3 bg-surface border border-white/10 text-foreground font-sans font-medium rounded-md hover:bg-white/5 transition-colors"
            >
                Continue
            </button>
        </Section>
    );
}
