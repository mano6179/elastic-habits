'use client';

import Section from '../Section';

export default function StepConfirmation() {
    return (
        <Section className="text-center min-h-[60vh] flex flex-col justify-center items-center animate-in fade-in duration-700">
            <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mb-8">
                <span className="text-secondary text-2xl">✓</span>
            </div>

            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
                You’re not behind.
            </h2>

            <p className="font-sans text-xl text-foreground-muted max-w-lg mb-4 leading-relaxed">
                You don’t need to be consistent.<br />Just honest.
            </p>

            <div className="p-4 bg-surface rounded-lg border border-white/5 text-sm text-foreground-muted mt-8">
                Your Capacity & Energy Audit is on its way to your inbox.
            </div>
        </Section >
    );
}
