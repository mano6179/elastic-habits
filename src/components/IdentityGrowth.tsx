import Section from './Section';

export default function IdentityGrowth() {
    return (
        <Section className="py-20">
            <div className="max-w-md mx-auto">
                <h2 className="font-serif text-2xl mb-8 text-center text-foreground">Identity Growth</h2>

                <div className="flex justify-between text-sm text-foreground-muted mb-2 font-sans">
                    <span>Inconsistent runner</span>
                    <span className="text-foreground font-medium">Someone who shows up</span>
                </div>

                <div className="h-4 bg-white/5 rounded-full overflow-hidden mb-2">
                    <div className="h-full bg-primary w-3/4 rounded-full"></div>
                </div>

                <div className="text-center text-xs text-foreground-muted font-sans uppercase tracking-widest mt-4">
                    Resilience Score
                </div>
            </div>
        </Section>
    );
}
