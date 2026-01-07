'use client';

import { useDemo, EnergyLevel } from './DemoContext';
import { useEffect, useRef } from 'react';

import HamburgerMenu from './HamburgerMenu';
import FinalOverlay from './FinalOverlay';
import Image from 'next/image';

import { useState } from 'react';

export default function HomeFeed() {
    const { energyLevel, openModal, habits } = useDemo();
    const habitKeys = Object.keys(habits);
    const [selectedHabit, setSelectedHabit] = useState<string>(habitKeys[0] || '');

    // Effect to ensure selectedHabit is valid if habits change
    useEffect(() => {
        if (!habits[selectedHabit] && habitKeys.length > 0) {
            setSelectedHabit(habitKeys[0]);
        }
    }, [habits, selectedHabit, habitKeys]);

    const habitLevels = habits[selectedHabit];
    const currentEnergy = energyLevel || 'Low'; // Default for preview background if null

    return (
        <div className="pt-6 px-4 pb-16 space-y-8">
            {/* Header */}
            <div className="flex justify-between items-start">
                <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                        <h1 className="font-serif text-2xl text-foreground">Good evening</h1>
                        {/* Forward/Back Controls for Demo */}
                        <div className="flex space-x-2">
                            <button
                                onClick={openModal}
                                className="p-2 rounded-full bg-black/5 hover:bg-black/10 text-foreground-muted hover:text-foreground text-xs transition-colors"
                                title="Restart Mood Check"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                                </svg>
                            </button>
                            <HamburgerMenu />
                        </div>
                    </div>

                    <p className="text-xs text-foreground-muted mt-1 opacity-60">Nothing is being tracked. This is a short preview.</p>
                </div>
            </div>

            {/* Today's Focus */}
            <section>
                <h2 className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-4">Today's Focus</h2>

                {/* Habit Selector */}
                <div className="flex space-x-3 mb-4 text-xl font-serif text-foreground overflow-x-auto no-scrollbar pb-1">
                    {habitKeys.map((habit) => (
                        <button
                            key={habit}
                            onClick={() => setSelectedHabit(habit)}
                            className={`transition-colors whitespace-nowrap ${selectedHabit === habit ? 'text-foreground' : 'text-foreground-muted/40 hover:text-foreground-muted'}`}
                        >
                            {habit}
                        </button>
                    ))}
                </div>

                <div className="space-y-3">
                    {(['Low', 'Okay', 'High'] as EnergyLevel[]).map((level) => {
                        const isSelected = level === currentEnergy;
                        const details = habitLevels[level];

                        return (
                            <div
                                key={level}
                                className={`
                            p-3 rounded-xl border transition-all duration-500
                            ${isSelected
                                        ? 'bg-background border-primary shadow-lg shadow-primary/5'
                                        : 'bg-transparent border-transparent opacity-50'
                                    }
                        `}
                            >
                                <div className="flex justify-between items-center mb-1">
                                    <span className={`text-xs font-bold uppercase tracking-wider ${isSelected ? 'text-primary' : 'text-foreground-muted'}`}>
                                        {details.title}
                                    </span>
                                    {isSelected && <span className="w-2 h-2 rounded-full bg-primary"></span>}
                                </div>
                                <div className="text-base text-foreground font-medium">
                                    {details.desc}
                                </div>
                            </div>
                        );
                    })}
                </div>
                <p className="text-center text-sm text-foreground-muted mt-6 italic">
                    Any of these keeps the habit alive
                </p>
            </section>

            {/* RPG Identity */}
            <section>
                <h2 className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-4">Your Journey</h2>
                <div className="bg-surface rounded-xl p-4 border border-black/5 shadow-sm text-center">
                    {/* Liquid Fill Avatar Container */}
                    {/* Liquid Fill Avatar Container */}
                    <div className="w-32 h-32 mx-auto mb-4 relative drop-shadow-xl hover:scale-105 transition-transform duration-300">
                        {/* Background: Ghosted/Empty State (Grayscale/Opacity) */}
                        <Image
                            src="/avatar.png"
                            alt="Avatar"
                            width={128}
                            height={128}
                            className="w-full h-full object-contain filter grayscale opacity-20 mix-blend-multiply"
                            priority
                        />

                        {/* Foreground: Filling State (clipped container) */}
                        <div
                            className="absolute bottom-0 left-0 w-full overflow-hidden transition-all duration-1000 ease-out"
                            style={{ height: `${(300 / 500) * 100}%` }}
                        >
                            <Image
                                src="/avatar.png"
                                alt=""
                                width={128}
                                height={128}
                                className="absolute bottom-0 left-0 max-w-none mix-blend-multiply"
                                style={{ width: '128px', height: '128px' }}
                                priority
                            />
                        </div>

                        {/* Level Badge */}
                        <span className="absolute bottom-2 right-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md border border-white/20 z-10">
                            LVL 1
                        </span>
                    </div>

                    <div className="space-y-1">
                        <h3 className="text-lg font-serif font-bold text-foreground">Building Consistency</h3>
                        <div className="flex justify-center items-center space-x-2 text-xs font-medium">
                            <span className="text-primary">300</span>
                            <span className="text-foreground-muted">/</span>
                            <span className="text-foreground-muted">500 XP</span>
                        </div>
                    </div>

                    <p className="text-[10px] text-foreground-muted mt-3 pt-3 border-t border-black/5">
                        "Today still counts" — Every small action adds resilience.
                    </p>
                </div>
            </section>

            {/* Emotional Awareness */}
            <section>
                <h2 className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-4">Your Energy Isn't Random</h2>
                <div className="h-24 flex items-end space-x-2 px-2 opacity-50 mb-4">
                    {/* Abstract pattern - utilizing primary color opacity for visibility on light bg */}
                    <div className="w-1/6 bg-primary/10 h-[40%] rounded-t"></div>
                    <div className="w-1/6 bg-primary/20 h-[70%] rounded-t"></div>
                    <div className="w-1/6 bg-primary/15 h-[50%] rounded-t"></div>
                    <div className="w-1/6 bg-primary/5 h-[30%] rounded-t"></div>
                    <div className="w-1/6 bg-primary/25 h-[80%] rounded-t"></div>
                    <div className="w-1/6 bg-primary/40 h-[60%] rounded-t border-t-2 border-primary"></div>
                </div>
                <p className="text-sm text-foreground-muted leading-relaxed">
                    Noticing patterns helps anticipate low-capacity days before burnout hits.
                </p>
            </section>

            {/* Philosophy */}
            <section>
                <h2 className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-4">Quiet By Default</h2>
                <ul className="space-y-2.5">
                    <li className="flex items-center text-foreground-muted text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary/50 mr-3"></span>
                        No guilt when you miss
                    </li>
                    <li className="flex items-center text-foreground-muted text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary/50 mr-3"></span>
                        No noisy reminders
                    </li>
                    <li className="flex items-center text-foreground-muted text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary/50 mr-3"></span>
                        Silence during overload
                    </li>
                </ul>
            </section>

            {/* Embedded Final Demo Disclosure */}
            <FinalOverlay />
        </div>
    );
}
