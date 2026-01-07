'use client';

import { useState } from 'react';
import { useDemo, HabitLevels } from './DemoContext';

export default function AddHabitModal() {
    const { isAddHabitModalOpen, closeAddHabitModal, addHabit } = useDemo();

    // State for form fields
    const [name, setName] = useState('');

    const [lowTitle, setLowTitle] = useState('');
    const [lowDesc, setLowDesc] = useState('');

    const [okayTitle, setOkayTitle] = useState('');
    const [okayDesc, setOkayDesc] = useState('');

    const [highTitle, setHighTitle] = useState('');
    const [highDesc, setHighDesc] = useState('');

    if (!isAddHabitModalOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!name) return;

        const levels: HabitLevels = {
            Low: { title: lowTitle || 'Mini', desc: lowDesc || 'Just show up' },
            Okay: { title: okayTitle || 'Plus', desc: okayDesc || 'Do a bit more' },
            High: { title: highTitle || 'Elite', desc: highDesc || 'Go all out' }
        };

        addHabit(name, levels);

        // Reset and close
        setName('');
        setLowTitle('');
        setLowDesc('');
        setOkayTitle('');
        setOkayDesc('');
        setHighTitle('');
        setHighDesc('');

        closeAddHabitModal();
    };

    return (
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="w-full max-h-[90vh] overflow-y-auto bg-surface border border-black/5 rounded-2xl p-5 shadow-2xl animate-in zoom-in-95 duration-300">
                <h2 className="font-serif text-xl text-foreground mb-4 text-center">Add New Habit</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-1">
                            Habit Name
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Reading, Running"
                            className="w-full p-2 rounded-lg bg-background border border-black/10 focus:border-primary focus:outline-none text-foreground text-sm"
                            required
                        />
                    </div>

                    <div className="border-t border-black/5 pt-4">
                        <h3 className="text-sm font-medium text-foreground mb-2">Define Your Levels</h3>

                        <div className="space-y-4">
                            {/* Low Energy */}
                            <div className="bg-black/5 p-3 rounded-lg">
                                <span className="text-xs font-bold text-foreground-muted uppercase">Low Energy (Mini)</span>
                                <div className="mt-2 space-y-2">
                                    <input
                                        type="text"
                                        value={lowTitle}
                                        onChange={(e) => setLowTitle(e.target.value)}
                                        placeholder="Title (e.g. Mini)"
                                        className="w-full p-2 rounded bg-background border border-black/5 text-xs"
                                    />
                                    <input
                                        type="text"
                                        value={lowDesc}
                                        onChange={(e) => setLowDesc(e.target.value)}
                                        placeholder="Description (e.g. Read 1 page)"
                                        className="w-full p-2 rounded bg-background border border-black/5 text-xs"
                                    />
                                </div>
                            </div>

                            {/* Okay Energy */}
                            <div className="bg-black/5 p-3 rounded-lg">
                                <span className="text-xs font-bold text-foreground-muted uppercase">Okay Energy (Plus)</span>
                                <div className="mt-2 space-y-2">
                                    <input
                                        type="text"
                                        value={okayTitle}
                                        onChange={(e) => setOkayTitle(e.target.value)}
                                        placeholder="Title (e.g. Plus)"
                                        className="w-full p-2 rounded bg-background border border-black/5 text-xs"
                                    />
                                    <input
                                        type="text"
                                        value={okayDesc}
                                        onChange={(e) => setOkayDesc(e.target.value)}
                                        placeholder="Description (e.g. Read 1 chapter)"
                                        className="w-full p-2 rounded bg-background border border-black/5 text-xs"
                                    />
                                </div>
                            </div>

                            {/* High Energy */}
                            <div className="bg-black/5 p-3 rounded-lg">
                                <span className="text-xs font-bold text-foreground-muted uppercase">High Energy (Elite)</span>
                                <div className="mt-2 space-y-2">
                                    <input
                                        type="text"
                                        value={highTitle}
                                        onChange={(e) => setHighTitle(e.target.value)}
                                        placeholder="Title (e.g. Elite)"
                                        className="w-full p-2 rounded bg-background border border-black/5 text-xs"
                                    />
                                    <input
                                        type="text"
                                        value={highDesc}
                                        onChange={(e) => setHighDesc(e.target.value)}
                                        placeholder="Description (e.g. Read 30 mins)"
                                        className="w-full p-2 rounded bg-background border border-black/5 text-xs"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex space-x-3 pt-2">
                        <button
                            type="button"
                            onClick={closeAddHabitModal}
                            className="flex-1 p-2 rounded-lg border border-black/10 text-foreground text-sm hover:bg-black/5"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 p-2 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 shadow-sm"
                        >
                            Create Habit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
