'use client';

import { useState } from 'react';
import { useDemo } from './DemoContext';

export default function HamburgerMenu() {
    const { openAddHabitModal } = useDemo();
    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        { label: 'Add New Habit', icon: '+', highlight: true },
        { label: 'Profile', icon: '👤' },
        { label: 'Analytics', icon: 'aaa' }, // Placeholder icon
        { label: 'Settings', icon: '⚙️' },
    ];

    const handleItemClick = (label: string) => {
        if (label === 'Add New Habit') {
            openAddHabitModal();
            setIsOpen(false);
        }
    };

    // SVG Icons replacement for text icons where appropriate
    const IconAnalytics = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
    );

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-1.5 rounded-full bg-black/5 hover:bg-black/10 text-foreground-muted hover:text-foreground transition-colors z-50 relative"
                title="Menu"
            >
                <div className="space-y-[3px]">
                    <div className={`w-4 h-0.5 bg-current transition-all ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
                    <div className={`w-4 h-0.5 bg-current transition-all ${isOpen ? 'opacity-0' : ''}`}></div>
                    <div className={`w-4 h-0.5 bg-current transition-all ${isOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
                </div>
            </button>

            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 animate-in fade-in duration-200"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Menu Drawer */}
            {isOpen && (
                <div className="absolute top-10 right-0 w-48 bg-surface rounded-xl shadow-xl border border-black/5 p-1.5 z-50 animate-in slide-in-from-top-2 duration-200 origin-top-right">
                    <div className="space-y-1">
                        {menuItems.map((item) => (
                            <button
                                key={item.label}
                                onClick={() => handleItemClick(item.label)}
                                className={`w-full flex items-center space-x-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors
                                    ${item.highlight
                                        ? 'bg-primary/10 text-primary hover:bg-primary/20'
                                        : 'text-foreground/80 hover:bg-black/5 hover:text-foreground'
                                    }`}
                            >
                                <span className={item.highlight ? 'text-primary' : 'text-foreground-muted'}>
                                    {item.label === 'Analytics' ? <IconAnalytics /> : item.icon}
                                </span>
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </div>

                    <div className="mt-2 pt-2 border-t border-black/5 px-2 pb-1">
                        <p className="text-[10px] text-foreground-muted text-center">
                            Logged in as Preview User
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
