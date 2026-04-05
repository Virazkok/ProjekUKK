import { useCallback } from 'react';

export type GetInitialsFn = (fullName: string) => string;

export default function useInitials(nama?: string) {
    if (!nama) return '??';

    return nama
        .trim()
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase();
}