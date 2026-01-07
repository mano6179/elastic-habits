import Section from './Section';

export default function Hero() {
    return (
        <Section className="flex flex-col items-center text-center justify-center min-h-[60vh]">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-tight">
                Guilt-Free Continuity.
            </h1>
            <p className="font-sans text-lg md:text-xl text-foreground-muted max-w-lg mb-10 leading-relaxed">
                A system that adapts to your capacity. Because consistency acts like a liquid, not a solid.
            </p>
            <a
                href="#email-capture"
                className="px-8 py-3 bg-primary text-white font-sans font-medium rounded-md hover:bg-primary-hover transition-colors"
            >
                Get Early Access
            </a>
        </Section>
    );
}
