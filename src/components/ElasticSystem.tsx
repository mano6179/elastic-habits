import Section from './Section';

export default function ElasticSystem() {
    return (
        <Section>
            <div className="text-center mb-12">
                <h2 className="font-serif text-3xl md:text-4xl text-[#1F2933] mb-4">
                    One Habit. Three Levels.
                </h2>
                <p className="font-sans text-[#6B7280]">
                    On low-capacity days, Mini still counts.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 font-sans">
                {/* Mini */}
                <div className="border border-gray-200 p-6 rounded-lg bg-white">
                    <div className="text-sm font-semibold text-[#6B7280] uppercase tracking-wider mb-2">Mini</div>
                    <div className="text-xl font-medium text-[#1F2933] mb-2">2 min Stretch</div>
                    <p className="text-sm text-gray-500">For low-capacity days.</p>
                </div>

                {/* Plus */}
                <div className="border border-gray-200 p-6 rounded-lg bg-white relative">
                    <div className="text-sm font-semibold text-[#1F2933] uppercase tracking-wider mb-2">Plus</div>
                    <div className="text-xl font-medium text-[#1F2933] mb-2">15 min Walk</div>
                    <p className="text-sm text-gray-500">For normal days.</p>
                </div>

                {/* Elite */}
                <div className="border border-gray-200 p-6 rounded-lg bg-white">
                    <div className="text-sm font-semibold text-[#6B7280] uppercase tracking-wider mb-2">Elite</div>
                    <div className="text-xl font-medium text-[#1F2933] mb-2">45 min Workout</div>
                    <p className="text-sm text-gray-500">For high-energy days.</p>
                </div>
            </div>
        </Section>
    );
}
