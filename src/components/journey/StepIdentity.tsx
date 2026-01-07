'use client';

import { useJourney } from './JourneyContext';
import Section from '../Section';
import { useEffect, useState } from 'react';

export default function StepIdentity() {
    const { nextStep } = useJourney();
    const [progress, setProgress] = useState(10);

    useEffect(() => {
        // Animate progress bar filling up
        const timer = setTimeout(() => setProgress(75), 300);
        return () => clearTimeout(timer);
    }, []);

    return (
        <Section className="text-center min-h-[60vh] flex flex-col justify-center items-center animate-in fade-in duration-700">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-10">
                Today still counts.
            </h2>

            <div className="w-full max-w-md bg-surface p-8 rounded-xl border border-white/5">
                <div className="flex justify-between text-sm text-foreground-muted mb-4 font-sans uppercase tracking-wider">
                    <span>Identity Pattern</span>
                    <span className="text-primary font-bold">Resilience</span>
                </div>

                <div className="h-4 bg-white/5 rounded-full overflow-hidden mb-2">
                    <div
                        className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>

                <div className="text-left mt-4 text-foreground-muted/70 text-sm">
                    Progress builds over time, not day by day.
                </div>
            </div>

            <button
                onClick={nextStep}
                className="mt-12 px-8 py-3 bg-surface border border-white/10 text-foreground font-sans font-medium rounded-md hover:bg-white/5 transition-colors"
            >
                Continue
            </button>
        </Section>
    );
}
