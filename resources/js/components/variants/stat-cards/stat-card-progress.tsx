import * as React from 'react';
import { cn } from '@/lib/utils';

type StatCardProgressProps = {
    label: string;
    value: string | number;
    progress: number;
    max?: number;
    color?: 'default' | 'success' | 'warning' | 'danger';
    showPercentage?: boolean;
    className?: string;
};

export function StatCardProgress({
    label,
    value,
    progress,
    max = 100,
    color = 'default',
    showPercentage = true,
    className,
}: StatCardProgressProps) {
    const percentage = Math.min((progress / max) * 100, 100);

    const colorClasses = {
        default: 'bg-primary',
        success: 'bg-green-500',
        warning: 'bg-yellow-500',
        danger: 'bg-red-500',
    };

    return (
        <div
            className={`rounded-xl border border-sidebar-border/70 bg-card p-4 shadow-sm ${className ?? ''}`}
        >
            <div className="mb-2 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{label}</p>
                {showPercentage && (
                    <span className="text-sm font-medium">
                        {Math.round(percentage)}%
                    </span>
                )}
            </div>
            <p className="mb-3 text-2xl font-bold">{value}</p>
            <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div
                    className={cn(
                        'h-full transition-all duration-500',
                        colorClasses[color],
                    )}
                    style={{ width: `${percentage}%` }}
                />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
                {progress} of {max}
            </p>
        </div>
    );
}
