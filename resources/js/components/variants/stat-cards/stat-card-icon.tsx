import type { LucideIcon } from 'lucide-react';

type StatCardIconProps = {
    icon: LucideIcon;
    label: string;
    value: string | number;
    description?: string;
    trend?: 'up' | 'down' | 'neutral';
    className?: string;
};

export function StatCardIcon({
    icon: Icon,
    label,
    value,
    description,
    trend,
    className,
}: StatCardIconProps) {
    const trendColors = {
        up: 'text-green-500',
        down: 'text-red-500',
        neutral: 'text-gray-500',
    };

    return (
        <div
            className={`rounded-xl border border-sidebar-border/70 bg-card p-4 shadow-sm ${className ?? ''}`}
        >
            <div className="flex items-center justify-between">
                <div className="rounded-lg bg-primary/10 p-2">
                    <Icon className="h-5 w-5 text-primary" />
                </div>
                {trend && (
                    <span
                        className={`text-xs font-medium ${trendColors[trend]}`}
                    >
                        {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}
                    </span>
                )}
            </div>
            <div className="mt-3">
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-sm text-muted-foreground">{label}</p>
                {description && (
                    <p className="mt-1 text-xs text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}
