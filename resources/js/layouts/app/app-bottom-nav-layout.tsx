import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { BottomNav } from '@/components/ui/bottom-nav';
import type { AppLayoutProps } from '@/types';

export default function AppBottomNavLayout({ children }: AppLayoutProps) {
    return (
        <AppShell variant="bottom-nav">
            <AppContent variant="bottom-nav" className="pb-20">
                {children}
            </AppContent>
            <BottomNav />
        </AppShell>
    );
}
