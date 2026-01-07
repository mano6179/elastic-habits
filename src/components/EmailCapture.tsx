'use client';

import Section from './Section';
import { useState } from 'react';

export default function EmailCapture() {
    const [email, setEmail] = useState('');
    const [lifePhase, setLifePhase] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email && lifePhase) {
            console.log('Submitted:', { email, lifePhase });
            setSubmitted(true);
            // In a real app, this would send data to an API
        }
    };

    if (submitted) {
        return (
            <Section id="email-capture" className="py-20 text-center">
                <div className="bg-secondary/10 text-secondary p-8 rounded-lg max-w-md mx-auto">
                    <h3 className="font-serif text-2xl mb-2">You're on the list.</h3>
                    <p className="font-sans">Check your email for the 7-Day Capacity & Energy Audit.</p>
                </div>
            </Section>
        );
    }

    return (
        <Section id="email-capture" className="py-20 bg-surface text-white text-center rounded-lg my-12 mx-4">
            <h2 className="font-serif text-3xl mb-2 text-white">Get Early Access</h2>
            <p className="font-sans text-foreground-muted mb-8">
                Join the waitlist and get the 7-Day Capacity Audit immediately.
            </p>

            <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4 text-left">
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
                        className="w-full px-4 py-2 rounded-md bg-background border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-gray-500"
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
                        onChange={(e) => setLifePhase(e.target.value)}
                        className="w-full px-4 py-2 rounded-md bg-background border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-gray-500"
                    >
                        <option value="" disabled>Select one...</option>
                        <option value="exams">Exams</option>
                        <option value="work_overload">Work overload</option>
                        <option value="burnout">Burnout</option>
                        <option value="transition">Transition phase</option>
                        <option value="inconsistent">Inconsistent routines</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full py-3 bg-white text-background font-medium rounded-md hover:bg-gray-100 transition-colors mt-6"
                >
                    Get Early Access
                </button>
            </form>
        </Section>
    );
}
