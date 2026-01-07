import Section from './Section';

export default function Awareness() {
    return (
        <Section className="bg-surface py-20 text-center">
            <h2 className="font-serif text-3xl mb-6 text-foreground">Structure Your Self-Awareness</h2>
            <div className="space-y-4 font-sans text-foreground-muted max-w-lg mx-auto">
                <p>Track energy, mood, and workload patterns.</p>
                <p>Recognize low-capacity phases early.</p>
                <p>Reduce burnout through anticipation, not discipline.</p>
            </div>
        </Section>
    );
}
