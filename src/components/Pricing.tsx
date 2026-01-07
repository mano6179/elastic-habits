import Section from './Section';

export default function Pricing() {
    return (
        <Section className="py-20 text-center">
            <h2 className="font-serif text-2xl text-foreground mb-8">Pricing Expectation</h2>

            <div className="max-w-md mx-auto text-left border border-white/10 rounded-lg p-6 bg-surface">
                <p className="mb-6 font-sans text-foreground">Which would you prefer?</p>

                <div className="space-y-4 font-sans">
                    <label className="flex items-start p-3 border border-white/5 rounded hover:bg-white/5 cursor-pointer">
                        <input type="radio" name="pricing" className="mt-1 mr-3" />
                        <div>
                            <div className="font-medium text-foreground">Free to start</div>
                            <div className="text-sm text-foreground-muted">Limited insights, core habit tracking.</div>
                        </div>
                    </label>

                    <label className="flex items-start p-3 border border-gray-100 rounded hover:bg-gray-50 cursor-pointer">
                        <input type="radio" name="pricing" className="mt-1 mr-3" />
                        <div>
                            <div className="font-medium text-[#1F2933]">Paid plan</div>
                            <div className="text-sm text-[#6B7280]">Deeper insights and long-term patterns.</div>
                        </div>
                    </label>
                </div>
            </div>
        </Section>
    );
}
