'use client';

import { ReactNode } from 'react';
import ChatWidget from '../chat/ChatWidget';

export default function MobileFrame({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="w-full max-w-sm h-[85vh] bg-surface rounded-[2rem] border-8 border-surface shadow-2xl overflow-hidden relative flex flex-col ring-1 ring-black/5">
                {/* Status Bar Mock */}
                <div className="h-6 w-full flex justify-between items-center px-6 mt-2 text-[10px] text-foreground-muted font-medium z-20">
                    <span>9:41</span>
                    <div className="flex space-x-1">
                        <div className="w-4 h-2 bg-foreground-muted/50 rounded-sm"></div>
                        <div className="w-4 h-2 bg-foreground-muted/50 rounded-sm"></div>
                        <div className="w-4 h-2 bg-foreground-muted rounded-sm"></div>
                    </div>
                </div>

                {/* Content Area - Scrollable */}
                <div className="flex-1 overflow-y-auto no-scrollbar relative">
                    {children}
                </div>

                {/* Home Indicator */}
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-foreground-muted/20 rounded-full mb-2 z-20"></div>

                <ChatWidget />
            </div>
        </div>
    );
}
