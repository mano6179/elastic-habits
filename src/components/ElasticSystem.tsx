import Section from './Section';

export default function ElasticSystem() {
    return (
        <Section>
            <div className="text-center mb-12">
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                    One Habit. Three Levels.
                </h2>
                <p className="font-sans text-foreground-muted">
                    On low-capacity days, Mini still counts.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 font-sans">
                {/* Mini */}
                <div className="border border-white/10 p-6 rounded-lg bg-surface">
                    <div className="text-sm font-semibold text-foreground-muted uppercase tracking-wider mb-2">Mini</div>
                    <div className="text-xl font-medium text-foreground mb-2">2 min Stretch</div>
                    <p className="text-sm text-foreground-muted/70">For low-capacity days.</p>
                </div>

                {/* Plus */}
                <div className="border border-white/10 p-6 rounded-lg bg-surface relative">
                    <div className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2">Plus</div>
                    <div className="text-xl font-medium text-foreground mb-2">15 min Walk</div>
                    <p className="text-sm text-foreground-muted/70">For normal days.</p>
                </div>

                {/* Elite */}
                <div className="border border-white/10 p-6 rounded-lg bg-surface">
                    <div className="text-sm font-semibold text-foreground-muted uppercase tracking-wider mb-2">Elite</div>
                    <div className="text-xl font-medium text-foreground mb-2">45 min Workout</div>
                    <p className="text-sm text-foreground-muted/70">For high-energy days.</p>
                </div>
            </div>
        </Section>
    );
}
