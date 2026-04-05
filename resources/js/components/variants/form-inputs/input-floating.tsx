import * as React from 'react';
import { cn } from '@/lib/utils';

type InputFloatingProps = React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
};

export function InputFloating({
    label,
    error,
    className,
    id,
    ...props
}: InputFloatingProps) {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const [hasValue, setHasValue] = React.useState(
        !!props.value || !!props.defaultValue,
    );

    return (
        <div className="relative">
            <input
                id={inputId}
                className={cn(
                    'peer block w-full rounded-md border border-input bg-background px-3 pt-6 pb-2 text-sm ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                    error && 'border-red-500 focus-visible:ring-red-500',
                    className,
                )}
                placeholder=" "
                onChange={(e) => setHasValue(e.target.value.length > 0)}
                {...props}
            />
            <label
                htmlFor={inputId}
                className={cn(
                    'absolute top-2 left-3 z-10 origin-[0] -translate-y-0 scale-95 cursor-text text-xs duration-300 peer-placeholder-shown:top-3 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:scale-95',
                    hasValue && 'top-2 scale-95',
                    error ? 'text-red-500' : 'text-muted-foreground',
                )}
            >
                {label}
            </label>
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    );
}
