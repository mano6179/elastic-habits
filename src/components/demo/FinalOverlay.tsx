
'use client';

import { useState } from 'react';

export default function FinalOverlay() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubmitted(true);
            // Simulate API call
        }
    };

    return (
        <div className="mt-8 pt-6 border-t border-border/40">
            <h2 className="font-serif text-2xl text-foreground mb-3">This was a preview</h2>

            <p className="font-sans text-base text-foreground-muted mb-3 leading-relaxed">
                You just explored how the app is designed to feel on a real day.
            </p>
            <p className="font-sans text-base text-foreground-muted mb-6 leading-relaxed">
                Nothing was saved.<br />Nothing was tracked.
            </p>

            <div className="p-3 bg-background/50 rounded-xl border border-black/5 mb-6">
                <p className="text-xs text-foreground-muted italic text-center">
                    The goal is to reduce pressure, not add more of it.
                </p>
            </div>

            {!submitted ? (
                <div className="border-t border-border/40 pt-8 mt-4">
                    <div className="text-center mb-6">
                        <p className="text-sm font-medium text-foreground uppercase tracking-wider mb-2">If this felt supportive</p>
                        <p className="text-sm text-foreground-muted">
                            We’re exploring whether to build this.<br />If you’d like updates later, you can leave your email.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full px-4 py-2.5 rounded-lg bg-background border border-black/10 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                        />
                        <button
                            type="submit"
                            className="w-full py-3 bg-secondary/10 text-secondary font-medium rounded-lg hover:bg-secondary/20 transition-colors border border-secondary/20"
                        >
                            Notify me later
                        </button>
                    </form>
                </div>
            ) : (
                <div className="py-8 text-center animate-in fade-in zoom-in-95">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-4">
                        <span className="text-secondary text-xl">✓</span>
                    </div>
                    <p className="text-foreground font-medium">We'll keep you posted.</p>
                </div>
            )}
        </div>
    );
}

