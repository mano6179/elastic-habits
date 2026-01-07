import Section from './Section';

export default function Footer() {
    return (
        <footer className="py-12 text-center text-sm text-[#4B5563] font-sans border-t border-gray-100">
            <Section className="py-0">
                <p className="mb-2">
                    Built from conversations with high-achieving students and professionals.
                </p>
                <p>
                    <a href="mailto:contact@elastichabits.com" className="underline hover:text-[#1F2933]">
                        contact@elastichabits.com
                    </a>
                </p>
            </Section>
        </footer>
    );
}
