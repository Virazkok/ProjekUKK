export default function useInitials() {
    return (fullName?: string): string => {
        if (!fullName) {
            return '??';
        }

        return fullName
            .trim()
            .split(' ')
            .map((word) => word[0])
            .join('')
            .toUpperCase();
    };
}
