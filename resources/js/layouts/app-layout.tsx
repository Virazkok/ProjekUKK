import { usePage } from '@inertiajs/react';
import AppBottomNavLayout from '@/layouts/app/app-bottom-nav-layout';
import AppHeaderLayout from '@/layouts/app/app-header-layout';
import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import type { BreadcrumbItem } from '@/types';

type LayoutVariant = 'sidebar' | 'header' | 'bottom-nav';

type AppLayoutProps = {
    breadcrumbs?: BreadcrumbItem[];
    children: React.ReactNode;
};

export default function AppLayout({
    breadcrumbs = [],
    children,
}: AppLayoutProps) {
    const { props } = usePage<{ layout?: LayoutVariant }>();
    const layoutVariant = props.layout || 'sidebar';

    const layouts: Record<LayoutVariant, React.ReactNode> = {
        sidebar: (
            <AppSidebarLayout breadcrumbs={breadcrumbs}>
                {children}
            </AppSidebarLayout>
        ),
        header: (
            <AppHeaderLayout breadcrumbs={breadcrumbs}>
                {children}
            </AppHeaderLayout>
        ),
        'bottom-nav': (
            <AppBottomNavLayout breadcrumbs={breadcrumbs}>
                {children}
            </AppBottomNavLayout>
        ),
    };

    return layouts[layoutVariant];
}
