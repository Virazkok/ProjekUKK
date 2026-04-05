import type { LucideIcon } from 'lucide-react';
import * as React from 'react';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

type InputWithIconProps = React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    icon: LucideIcon;
    iconPosition?: 'left' | 'right';
    error?: string;
    helperText?: string;
};

export function InputWithIcon({
    label,
    icon: Icon,
    iconPosition = 'left',
    error,
    helperText,
    className,
    id,
    ...props
}: InputWithIconProps) {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    return (
        <div className="space-y-2">
            <Label htmlFor={inputId}>{label}</Label>
            <div className="relative">
                {iconPosition === 'left' && (
                    <Icon className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                )}
                <input
                    id={inputId}
                    className={cn(
                        'flex h-10 w-full rounded-md border border-input bg-background py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                        iconPosition === 'left' ? 'pl-10' : 'pl-3',
                        iconPosition === 'right' ? 'pr-10' : 'pr-3',
                        error && 'border-red-500 focus-visible:ring-red-500',
                        className,
                    )}
                    {...props}
                />
                {iconPosition === 'right' && (
                    <Icon className="absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                )}
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            {helperText && !error && (
                <p className="text-sm text-muted-foreground">{helperText}</p>
            )}
        </div>
    );
}
