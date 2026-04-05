import { Link, usePage } from '@inertiajs/react';
import { Home, PlusCircle, History } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
    {
        title: 'Beranda',
        href: '/dashboard',
        icon: Home,
    },
    {
        title: 'Buat',
        href: '/pengaduan/create',
        icon: PlusCircle,
    },
    {
        title: 'Riwayat',
        href: '/pengaduan',
        icon: History,
    },
];

export function BottomNav() {
    const { url } = usePage();

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background md:hidden lg:hidden">
            <div className="flex h-14 items-center justify-around px-1">
                {navItems.map((item) => {
                    const isActive = url === item.href || url.startsWith(item.href + '/');
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                'flex flex-col items-center justify-center rounded-lg px-2 py-1 text-xs transition-colors',
                                isActive
                                    ? 'text-primary font-medium'
                                    : 'text-muted-foreground hover:text-foreground'
                            )}
                        >
                            <Icon className="h-5 w-5" />
                            <span className="text-[10px]">{item.title}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
