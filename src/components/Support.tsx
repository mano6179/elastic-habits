import Section from './Section';

export default function Support() {
    return (
        <Section className="py-20 text-center">
            <div className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-[#6B7280] mb-6 uppercase tracking-wider">
                Non-intrusive support philosophy
            </div>
            <div className="max-w-lg mx-auto font-serif text-2xl text-[#1F2933] leading-relaxed">
                <p>No constant reminders.</p>
                <p>Gentle nudges only when helpful.</p>
                <p className="text-[#4B5563]">Silence during overload.</p>
            </div>
        </Section>
    );
}
