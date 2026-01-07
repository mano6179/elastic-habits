import Section from './Section';

export default function Problem() {
    return (
        <Section className="text-center py-20 bg-surface">
            <h2 className="sr-only">The Problem</h2>
            <div className="space-y-6 max-w-lg mx-auto font-serif text-2xl md:text-3xl text-foreground">
                <p>Missing days breaks streaks.</p>
                <p className="text-foreground-muted">Guilt leads to abandoning apps.</p>
                <p>Life overload disrupts routines.</p>
            </div>
        </Section>
    );
}
