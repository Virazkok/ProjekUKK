import * as React from 'react';
import { SidebarInset } from '@/components/ui/sidebar';
import type { AppVariant } from '@/types';

type Props = React.ComponentProps<'main'> & {
    variant?: AppVariant;
};

export function AppContent({ variant = 'sidebar', children, ...props }: Props) {
    if (variant === 'sidebar') {
        return <SidebarInset {...props}>{children}</SidebarInset>;
    }

    if (variant === 'bottom-nav') {
        return (
            <main
                className="mx-auto flex h-full w-full max-w-md flex-1 flex-col gap-4 p-4 pb-24"
                {...props}
            >
                {children}
            </main>
        );
    }

    if (variant === 'header') {
        return (
            <main
                className="mx-auto flex h-full w-full max-w-4xl flex-1 flex-col gap-4 p-4 md:p-6"
                {...props}
            >
                {children}
            </main>
        );
    }

    return (
        <main
            className="mx-auto flex h-full w-full max-w-7xl flex-1 flex-col gap-4 rounded-xl"
            {...props}
        >
            {children}
        </main>
    );
}
