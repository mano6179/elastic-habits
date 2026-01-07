'use client';

import { useJourney } from './JourneyContext';
import Section from '../Section';

const HABIT_LEVELS = {
    Mini: { title: 'Mini', desc: '2 minutes of stretching', energy: 'Low' },
    Plus: { title: 'Plus', desc: '15 minute walk', energy: 'Medium' },
    Elite: { title: 'Elite', desc: 'Full workout', energy: 'High' }
};

export default function StepElasticHabit() {
    const { nextStep, energyLevel } = useJourney();

    return (
        <Section className="text-center min-h-[60vh] flex flex-col justify-center items-center animate-in fade-in duration-700">
            <h2 className="text-sm font-semibold text-foreground-muted uppercase tracking-wider mb-2">Today’s Habit</h2>
            <h3 className="font-serif text-3xl text-foreground mb-10">Movement</h3>

            <div className="grid md:grid-cols-3 gap-4 w-full max-w-4xl mb-10">
                {Object.entries(HABIT_LEVELS).map(([key, level]) => {
                    const isMatch = level.energy === energyLevel;
                    const isDim = !isMatch;

                    return (
                        <div
                            key={key}
                            className={`
                p-6 rounded-lg border transition-all duration-500
                ${isMatch
                                    ? 'bg-surface border-primary ring-1 ring-primary scale-105 shadow-lg shadow-primary/10'
                                    : 'bg-surface/50 border-white/5 opacity-50 blur-[1px]'
                                }
              `}
                        >
                            <div className={`text-sm font-semibold uppercase tracking-wider mb-2 ${isMatch ? 'text-primary' : 'text-foreground-muted'}`}>
                                {level.title}
                            </div>
                            <div className="text-lg font-medium text-foreground">
                                {level.desc}
                            </div>
                        </div>
                    );
                })}
            </div>

            <p className="font-sans text-foreground-muted mb-10 text-lg">
                Any of these keeps the habit alive.
            </p>

            <button
                onClick={nextStep}
                className="px-8 py-3 bg-primary text-white font-sans font-medium rounded-md hover:bg-primary-hover transition-colors"
            >
                Continue
            </button>
        </Section>
    );
}
