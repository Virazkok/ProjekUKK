import * as React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

type StatCardProgressProps = {
    icon?: LucideIcon;
    label: string;
    value: string | number;
    progress: number;
    max?: number;
    color?: 'default' | 'success' | 'warning' | 'danger';
    showPercentage?: boolean;
    className?: string;
};

export function StatCardProgress({
    icon: icon,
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
            <div className="mb-11 flex items-center justify-between">
                
                {showPercentage && (
                    <span className="text-sm font-medium">
                        
                    </span>
                )}
            </div>
            <p className=" text-2xl font-bold">{value}</p>
            <p className="text-sm text-muted-foreground">{label}</p>
            
            
        </div>
    );
}
