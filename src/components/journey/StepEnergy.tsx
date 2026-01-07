'use client';

import { useJourney } from './JourneyContext';
import Section from '../Section';

const ENERGY_LEVELS = [
    'Low',
    'Medium',
    'High'
] as const;

export default function StepEnergy() {
    const { nextStep, setEnergyLevel } = useJourney();

    const handleSelect = (level: typeof ENERGY_LEVELS[number]) => {
        setEnergyLevel(level);
        nextStep();
    };

    return (
        <Section className="text-center min-h-[60vh] flex flex-col justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-12">
                How much energy do you have right now?
            </h2>

            <div className="grid gap-4 w-full max-w-sm">
                {ENERGY_LEVELS.map((level) => (
                    <button
                        key={level}
                        onClick={() => handleSelect(level)}
                        className="p-4 border border-white/10 rounded-lg bg-surface hover:bg-white/5 hover:border-primary/50 transition-all text-center text-lg text-foreground font-sans hover:scale-[1.02]"
                    >
                        {level}
                    </button>
                ))}
            </div>
        </Section>
    );
}
