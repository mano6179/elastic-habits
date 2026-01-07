'use client';

import { DemoProvider } from './DemoContext';
import MobileFrame from './MobileFrame';
import MoodModal from './MoodModal';
import AddHabitModal from './AddHabitModal';
import HomeFeed from './HomeFeed';


function DemoContent() {
    return (
        <MobileFrame>
            <HomeFeed />
            <MoodModal />
            <AddHabitModal />
        </MobileFrame>
    );
}

export default function DemoOrchestrator() {
    return (
        <DemoProvider>
            <DemoContent />
        </DemoProvider>
    );
}
