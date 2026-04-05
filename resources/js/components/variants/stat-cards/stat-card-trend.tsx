type StatCardTrendProps = {
    label: string;
    value: string | number;
    change?: number;
    changeLabel?: string;
    className?: string;
};

export function StatCardTrend({
    label,
    value,
    change,
    changeLabel,
    className,
}: StatCardTrendProps) {
    const isPositive = change && change > 0;
    const isNegative = change && change < 0;

    return (
        <div
            className={`rounded-xl border border-sidebar-border/70 bg-card p-4 shadow-sm ${className ?? ''}`}
        >
            <div className="flex items-baseline justify-between">
                <div>
                    <p className="text-3xl font-bold">{value}</p>
                    <p className="text-sm text-muted-foreground">{label}</p>
                </div>
                {change !== undefined && (
                    <div
                        className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
                            isPositive
                                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                : isNegative
                                  ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                  : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                        }`}
                    >
                        {isPositive ? '↑' : isNegative ? '↓' : '→'}{' '}
                        {Math.abs(change)}%
                    </div>
                )}
            </div>
            {changeLabel && (
                <p className="mt-2 text-xs text-muted-foreground">
                    {changeLabel}
                </p>
            )}
        </div>
    );
}
