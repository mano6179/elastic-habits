'use client';

import { useJourney } from './JourneyContext';
import Section from '../Section';

export default function StepSupport() {
    const { nextStep } = useJourney();

    return (
        <Section className="text-center min-h-[60vh] flex flex-col justify-center items-center animate-in fade-in duration-700">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-12">
                This system doesn’t chase you.
            </h2>

            <div className="space-y-6 text-xl font-serif text-foreground-muted mb-12 text-left inline-block">
                <div className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-primary/50 mr-4"></span>
                    <span>No guilt when you miss</span>
                </div>
                <div className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-primary/50 mr-4"></span>
                    <span>No noisy reminders</span>
                </div>
                <div className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-primary/50 mr-4"></span>
                    <span>Silence during overload</span>
                </div>
            </div>

            <button
                onClick={nextStep}
                className="px-8 py-3 bg-surface border border-white/10 text-foreground font-sans font-medium rounded-md hover:bg-white/5 transition-colors"
            >
                Continue
            </button>
        </Section>
    );
}
