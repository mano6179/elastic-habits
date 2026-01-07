'use client';

import { useJourney } from './JourneyContext';
import Section from '../Section';
import { useState } from 'react';

export default function StepEmail() {
    const { nextStep, lifePhase, setLifePhase } = useJourney();
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email && lifePhase) {
            // Here we would normally submit to API
            console.log({ email, lifePhase });
            nextStep();
        }
    };

    return (
        <Section className="text-center min-h-[60vh] flex flex-col justify-center items-center animate-in fade-in duration-700">
            <h2 className="font-serif text-3xl md:text-3xl text-foreground mb-4">
                If this felt supportive, you can continue.
            </h2>
            <p className="font-sans text-foreground-muted mb-8">
                Get a 7-Day Capacity & Energy Audit and early access.
            </p>

            <form onSubmit={handleSubmit} className="max-w-md w-full mx-auto space-y-4 text-left">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground-muted mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-md bg-surface border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="you@example.com"
                    />
                </div>

                <div>
                    <label htmlFor="phase" className="block text-sm font-medium text-foreground-muted mb-1">
                        Current Life Phase
                    </label>
                    <select
                        id="phase"
                        required
                        value={lifePhase}
                        onChange={(e) => setLifePhase(e.target.value as any)}
                        className="w-full px-4 py-3 rounded-md bg-surface border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none"
                    >
                        <option value="" disabled>Select one...</option>
                        <option value="Exams">Exams</option>
                        <option value="Overloaded">Overloaded</option>
                        <option value="Burnout">Burnout</option>
                        <option value="Inconsistent">Inconsistent</option>
                        <option value="Structured but fragile">Structured but fragile</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full py-4 bg-primary text-white font-medium rounded-md hover:bg-primary-hover transition-colors mt-6 text-lg"
                >
                    Continue this journey
                </button>
            </form>
        </Section>
    );
}
