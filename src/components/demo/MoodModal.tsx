'use client';

import { useDemo, EnergyLevel } from './DemoContext';

export default function MoodModal() {
    const { isModalOpen, closeModal, setEnergyLevel } = useDemo();

    if (!isModalOpen) return null;

    const handleSelect = (level: EnergyLevel) => {
        setEnergyLevel(level);
        closeModal();
    };

    return (
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="w-full bg-surface border border-black/5 rounded-2xl p-5 shadow-2xl animate-in zoom-in-95 duration-300">
                <h2 className="font-serif text-xl text-foreground mb-0.5 text-center">How does today feel?</h2>
                <p className="text-center text-sm text-foreground-muted mb-6">There’s no right answer.</p>

                <div className="space-y-3">
                    {(['Low', 'Okay', 'High'] as EnergyLevel[]).map((level) => (
                        <button
                            key={level}
                            onClick={() => handleSelect(level)}
                            className="w-full p-3 rounded-xl bg-background border border-black/5 hover:border-primary/50 text-foreground text-left transition-all hover:scale-[1.02] active:scale-[0.98] group"
                        >
                            <div className="flex justify-between items-center">
                                <span className="font-medium">{level} energy</span>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-primary">→</span>
                            </div>
                        </button>
                    ))}
                </div>

                <div className="mt-8 text-center">
                    <p className="text-xs text-foreground-muted/50">This is just to show how the app adapts.</p>
                </div>
            </div>
        </div>
    );
}
