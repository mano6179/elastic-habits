'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type EnergyLevel = 'Low' | 'Okay' | 'High';

export interface HabitLevel {
    title: string;
    desc: string;
}

export interface HabitLevels {
    Low: HabitLevel;
    Okay: HabitLevel;
    High: HabitLevel;
}

export interface HabitsMap {
    [key: string]: HabitLevels;
}

interface DemoState {
    energyLevel: EnergyLevel | null;
    isModalOpen: boolean;
    isFinalOverlayOpen: boolean;
    habits: HabitsMap;
    isAddHabitModalOpen: boolean;
}

interface DemoContextType extends DemoState {
    setEnergyLevel: (level: EnergyLevel) => void;
    openModal: () => void;
    closeModal: () => void;
    openFinalOverlay: () => void;
    closeFinalOverlay: () => void;
    addHabit: (name: string, levels: HabitLevels) => void;
    openAddHabitModal: () => void;
    closeAddHabitModal: () => void;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export function DemoProvider({ children }: { children: ReactNode }) {
    const [energyLevel, setEnergyLevelState] = useState<EnergyLevel | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(true);
    const [isFinalOverlayOpen, setIsFinalOverlayOpen] = useState(false);
    const [isAddHabitModalOpen, setIsAddHabitModalOpen] = useState(false);

    const [habits, setHabits] = useState<HabitsMap>({
        'Movement': {
            'Low': { title: 'Mini', desc: '2 minutes of stretching' },
            'Okay': { title: 'Plus', desc: '15 minute walk' },
            'High': { title: 'Elite', desc: 'Full workout' }
        },
        'Writing': {
            'Low': { title: 'Mini', desc: 'Write 1 sentence' },
            'Okay': { title: 'Plus', desc: 'Write for 15 mins' },
            'High': { title: 'Elite', desc: 'Write 1000 words' }
        },
        'Mindfulness': {
            'Low': { title: 'Mini', desc: '1 mindful breath' },
            'Okay': { title: 'Plus', desc: '5 min meditation' },
            'High': { title: 'Elite', desc: '20 min meditation' }
        }
    });

    const setEnergyLevel = (level: EnergyLevel) => {
        setEnergyLevelState(level);
    };

    const addHabit = (name: string, levels: HabitLevels) => {
        setHabits(prev => ({
            ...prev,
            [name]: levels
        }));
    };

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    const openFinalOverlay = () => setIsFinalOverlayOpen(true);
    const closeFinalOverlay = () => setIsFinalOverlayOpen(false);
    const openAddHabitModal = () => setIsAddHabitModalOpen(true);
    const closeAddHabitModal = () => setIsAddHabitModalOpen(false);

    return (
        <DemoContext.Provider
            value={{
                energyLevel,
                isModalOpen,
                isFinalOverlayOpen,
                habits,
                isAddHabitModalOpen,
                setEnergyLevel,
                openModal,
                closeModal,
                openFinalOverlay,
                closeFinalOverlay,
                addHabit,
                openAddHabitModal,
                closeAddHabitModal,
            }}
        >
            {children}
        </DemoContext.Provider>
    );
}

export function useDemo() {
    const context = useContext(DemoContext);
    if (context === undefined) {
        throw new Error('useDemo must be used within a DemoProvider');
    }
    return context;
}
