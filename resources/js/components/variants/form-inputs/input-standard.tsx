import * as React from 'react';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

type InputStandardProps = React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
    helperText?: string;
};

export function InputStandard({
    label,
    error,
    helperText,
    className,
    id,
    ...props
}: InputStandardProps) {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    return (
        <div className="space-y-2">
            <Label htmlFor={inputId}>{label}</Label>
            <input
                id={inputId}
                className={cn(
                    'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                    error && 'border-red-500 focus-visible:ring-red-500',
                    className,
                )}
                {...props}
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            {helperText && !error && (
                <p className="text-sm text-muted-foreground">{helperText}</p>
            )}
        </div>
    );
}
