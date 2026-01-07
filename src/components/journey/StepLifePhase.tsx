'use client';

import { useJourney } from './JourneyContext';
import Section from '../Section';

const PHASES = [
    'Overloaded',
    'Burnout',
    'Inconsistent',
    'Structured but fragile'
] as const;

export default function StepLifePhase() {
    const { nextStep, setLifePhase } = useJourney();

    const handleSelect = (phase: typeof PHASES[number]) => {
        setLifePhase(phase);
        nextStep();
    };

    return (
        <Section className="text-center min-h-[60vh] flex flex-col justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-12">
                How does life feel right now?
            </h2>

            <div className="grid gap-4 w-full max-w-md">
                {PHASES.map((phase) => (
                    <button
                        key={phase}
                        onClick={() => handleSelect(phase)}
                        className="p-4 border border-white/10 rounded-lg bg-surface hover:bg-white/5 hover:border-primary/50 transition-all text-left text-lg text-foreground-muted hover:text-foreground font-sans group"
                    >
                        <span className="group-hover:translate-x-1 transition-transform inline-block">
                            {phase}
                        </span>
                    </button>
                ))}
            </div>
        </Section>
    );
}
