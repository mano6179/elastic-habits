import Section from './Section';

export default function BuiltFor() {
    return (
        <Section className="bg-gray-50 py-20">
            <div className="grid md:grid-cols-2 gap-12">
                {/* Built For */}
                <div>
                    <h3 className="font-serif text-2xl text-[#1F2933] mb-6">Built for</h3>
                    <ul className="space-y-3 font-sans text-[#4B5563]">
                        <li className="flex items-start">
                            <span className="mr-2 text-green-600">✓</span> High-achieving students
                        </li>
                        <li className="flex items-start">
                            <span className="mr-2 text-green-600">✓</span> Early-career professionals
                        </li>
                        <li className="flex items-start">
                            <span className="mr-2 text-green-600">✓</span> People in overload, burnout, or transition
                        </li>
                    </ul>
                </div>

                {/* Not Designed For */}
                <div>
                    <h3 className="font-serif text-2xl text-[#6B7280] mb-6">Not designed for</h3>
                    <ul className="space-y-3 font-sans text-[#9CA3AF]">
                        <li className="flex items-start">
                            <span className="mr-2">×</span> Rigid daily routine phases
                        </li>
                        <li className="flex items-start">
                            <span className="mr-2">×</span> People who prefer strict streak systems
                        </li>
                    </ul>
                </div>
            </div>
        </Section>
    );
}
