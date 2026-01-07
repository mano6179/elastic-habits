'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type LifePhase = 'Exams' | 'Overloaded' | 'Burnout' | 'Inconsistent' | 'Structured but fragile' | '';
type EnergyLevel = 'Low' | 'Medium' | 'High' | '';

interface JourneyState {
    step: number;
    lifePhase: LifePhase;
    energyLevel: EnergyLevel;
}

interface JourneyContextType extends JourneyState {
    setStep: (step: number) => void;
    nextStep: () => void;
    prevStep: () => void;
    setLifePhase: (phase: LifePhase) => void;
    setEnergyLevel: (level: EnergyLevel) => void;
}

const JourneyContext = createContext<JourneyContextType | undefined>(undefined);

export function JourneyProvider({ children }: { children: ReactNode }) {
    const [step, setStep] = useState(0);
    const [lifePhase, setLifePhase] = useState<LifePhase>('');
    const [energyLevel, setEnergyLevel] = useState<EnergyLevel>('');

    const nextStep = () => setStep((prev) => prev + 1);
    const prevStep = () => setStep((prev) => Math.max(0, prev - 1));

    return (
        <JourneyContext.Provider
            value={{
                step,
                lifePhase,
                energyLevel,
                setStep,
                nextStep,
                prevStep,
                setLifePhase,
                setEnergyLevel,
            }}
        >
            {children}
        </JourneyContext.Provider>
    );
}

export function useJourney() {
    const context = useContext(JourneyContext);
    if (context === undefined) {
        throw new Error('useJourney must be used within a JourneyProvider');
    }
    return context;
}
