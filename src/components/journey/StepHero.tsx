'use client';

import { useJourney } from './JourneyContext';
import Section from '../Section';

export default function StepHero() {
    const { nextStep } = useJourney();

    return (
        <Section className="text-center min-h-[60vh] flex flex-col justify-center items-center animate-in fade-in duration-700">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-tight">
                Build habits without guilt
            </h1>
            <p className="font-sans text-lg md:text-xl text-foreground-muted max-w-lg mb-10 leading-relaxed">
                A flexible system that adapts to your energy, not perfect days
            </p>

            <button
                onClick={nextStep}
                className="px-8 py-3 bg-primary text-white font-sans font-medium rounded-md hover:bg-primary-hover transition-colors mb-4"
            >
                Try a 2-minute experiment
            </button>

            <p className="text-sm text-foreground-muted/60 font-sans">
                No signup. No tracking. Just clarity
            </p>
        </Section>
    );
}
