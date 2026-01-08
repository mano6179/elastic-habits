'use client';

import { useJourney } from './JourneyContext';
import Section from '../Section';

export default function StepAppPreview() {
    const { nextStep, energyLevel } = useJourney();

    const previewEnergy = energyLevel || 'Low';
    const habitMap = {
        'Low': 'Mini - 2 minutes of stretching',
        'Medium': 'Plus - 15 minute walk',
        'High': 'Elite - Full workout'
    };

    return (
        <Section className="text-center min-h-[60vh] flex flex-col justify-center items-center animate-in fade-in duration-700">
            <h2 className="font-serif text-xl md:text-2xl text-foreground-muted mb-8">
                What a calm day inside the app looks like
            </h2>

            {/* App Mock Interface Wrapper */}
            <div className="relative w-full max-w-sm mx-auto">
                <div className="bg-background border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative">
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary/20 via-primary to-secondary/20"></div>

                    <div className="p-6 text-left">
                        <div className="flex justify-between items-end mb-8">
                            <div>
                                <h3 className="font-serif text-2xl text-foreground">Good evening</h3>
                                <p className="text-sm text-foreground-muted">Energy feels: {previewEnergy}</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-surface border border-white/10"></div>
                        </div>

                        <div className="mb-8">
                            <div className="text-xs uppercase tracking-wider text-foreground-muted mb-2">Today's Habit</div>
                            <div className="text-xl font-medium text-foreground mb-4">Movement</div>

                            <div className="space-y-2">
                                <div className={`p-3 rounded border text-sm transition-all ${previewEnergy === 'Low' ? 'bg-surface border-primary text-foreground' : 'border-transparent text-foreground-muted opacity-50'}`}>
                                    Mini – 2 minutes of stretching
                                </div>
                                <div className={`p-3 rounded border text-sm transition-all ${previewEnergy === 'Medium' ? 'bg-surface border-primary text-foreground' : 'border-transparent text-foreground-muted opacity-50'}`}>
                                    Plus – 15 minute walk
                                </div>
                                <div className={`p-3 rounded border text-sm transition-all ${previewEnergy === 'High' ? 'bg-surface border-primary text-foreground' : 'border-transparent text-foreground-muted opacity-50'}`}>
                                    Elite – Full workout
                                </div>
                            </div>
                        </div>

                        <div className="mb-4">
                            <div className="flex justify-between text-xs text-foreground-muted mb-2">
                                <span>Resilience</span>
                                <span>Today counts</span>
                            </div>
                            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-primary w-2/3 rounded-full"></div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-surface px-6 py-3 text-xs text-center text-foreground-muted border-t border-white/5">
                        Quiet by default. We'll only nudge when it helps.
                    </div>
                </div>

                <div className="bg-surface px-6 py-3 text-xs text-center text-foreground-muted border-t border-white/5">
                    Quiet by default. We'll only nudge when it helps.
                </div>
            </div>

            <div className="mt-8 text-foreground-muted italic text-sm space-y-1">
                <p>On high energy days, you can do more.</p>
                <p>On low energy days, you still show up.</p>
                <p>Progress continues without guilt.</p>
            </div>

            <button
                onClick={nextStep}
                className="mt-8 px-8 py-3 bg-primary text-white font-sans font-medium rounded-md hover:bg-primary-hover transition-colors"
            >
                Continue
            </button>
        </Section>
    );
}
