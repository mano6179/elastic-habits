import Section from './Section';

export default function Footer() {
    return (
        <footer className="py-12 text-center text-sm text-foreground-muted font-sans border-t border-white/5">
            <Section className="py-0">
                <p className="mb-2">
                    Built from conversations with high-achieving students and professionals.
                </p>
                <p>
                    <a href="mailto:contact@elastichabits.com" className="underline hover:text-foreground">
                        contact@elastichabits.com
                    </a>
                </p>
            </Section>
        </footer>
    );
}
