import { Link, Head } from '@inertiajs/react';
import {
    FileText,
    AlertCircle,
    CheckCircle,
    Clock,
    PlusCircle,
    BarChart3,
    Eye,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatCardIcon } from '@/components/variants/stat-cards/stat-card-icon';
import { StatCardProgress } from '@/components/variants/stat-cards/stat-card-progress';
import { StatCardTrend } from '@/components/variants/stat-cards/stat-card-trend';

export default function Dashboard({ user, stats = {}, unfinished = [] }: any) {
    const isAdmin = user.role === 'admin';
    const isSiswa = user.role === 'siswa';

    const defaultStats = {
        total: 0,
        menunggu: 0,
        diproses: 0,
        selesai: 0,
        ditolak: 0,
    };

    const currentStats = { ...defaultStats, ...stats };

    const getStatusBadge = (status: string) => {
        const statusConfig: Record<string, { variant: string; label: string }> =
            {
                menunggu: { variant: 'warning', label: 'Menunggu' },
                diproses: { variant: 'info', label: 'Diproses' },
                selesai: { variant: 'success', label: 'Selesai' },
                ditolak: { variant: 'destructive', label: 'Ditolak' },
            };
        const config = statusConfig[status] || statusConfig.menunggu;

        return <Badge variant={config.variant as any}>{config.label}</Badge>;
    };

    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                {/* Welcome Header */}
                <div className="mb-2">
                    <h1 className="text-2xl font-bold">
                        Welcome, {user.nama}! 👋
                    </h1>
                    {user.kelas && (
                        <p className="text-muted-foreground">
                            Kelas: {user.kelas}
                        </p>
                    )}
                    <p className="mt-1 text-sm text-muted-foreground">
                        {isAdmin
                            ? 'Kelola dan proses pengaduan dari siswa'
                            : 'Sampaikan aspirasi dan pengaduan Anda'}
                    </p>
                </div>

                {isAdmin && (
                    <>
                        {/* Admin Stats Cards */}
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <StatCardTrend
                                label="Total Pengaduan"
                                value={currentStats.total}
                                change={12}
                                changeLabel="dari bulan lalu"
                            />
                            <StatCardIcon
                                icon={Clock}
                                label="Menunggu"
                                value={currentStats.menunggu}
                                trend={
                                    currentStats.menunggu > 0 ? 'up' : 'neutral'
                                }
                            />
                            <StatCardIcon
                                icon={AlertCircle}
                                label="Diproses"
                                value={currentStats.diproses}
                                trend={
                                    currentStats.diproses > 0 ? 'up' : 'neutral'
                                }
                            />
                            <StatCardIcon
                                icon={CheckCircle}
                                label="Selesai"
                                value={currentStats.selesai}
                                trend={
                                    currentStats.selesai > 0 ? 'up' : 'neutral'
                                }
                            />
                        </div>

                        {/* Progress Card */}
                        <div className="grid gap-4 md:grid-cols-2">
                            <StatCardProgress
                                label="Tingkat Penyelesaian"
                                value={currentStats.selesai}
                                progress={currentStats.selesai}
                                max={currentStats.total || 1}
                                color="success"
                            />
                            <StatCardProgress
                                label="Menunggu Respons"
                                value={currentStats.menunggu}
                                progress={currentStats.menunggu}
                                max={currentStats.total || 1}
                                color="warning"
                            />
                        </div>

                        {/* Quick Actions */}
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Button asChild className="h-auto py-4">
                                <Link href="/pengaduan">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                            <FileText className="h-5 w-5 text-primary" />
                                        </div>
                                        <div className="text-left">
                                            <p className="font-medium">
                                                Lihat Semua Pengaduan
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                Kelola pengaduan masuk
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </Button>
                            <Button
                                variant="outline"
                                className="h-auto py-4"
                                asChild
                            >
                                <Link href="/pengaduan?status=diproses">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                                            <BarChart3 className="h-5 w-5" />
                                        </div>
                                        <div className="text-left">
                                            <p className="font-medium">
                                                Pengaduan Aktif
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                Lihat yang sedang diproses
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </Button>
                        </div>
                    </>
                )}

                {isSiswa && (
                    <>
                        {/* Siswa Quick Actions */}
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Button asChild className="h-auto py-6" size="lg">
                                <Link href="/pengaduan/create">
                                    <div className="flex items-center gap-3">
                                        <PlusCircle className="h-6 w-6" />
                                        <div className="text-left">
                                            <p className="text-lg font-medium">
                                                Buat Pengaduan
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                Sampaikan aspirasi Anda
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </Button>
                            <Button
                                variant="outline"
                                className="h-auto py-6"
                                asChild
                            >
                                <Link href="/pengaduan">
                                    <div className="flex items-center gap-3">
                                        <FileText className="h-6 w-6" />
                                        <div className="text-left">
                                            <p className="text-lg font-medium">
                                                Riwayat Pengaduan
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                Lihat status pengaduan
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </Button>
                        </div>

                        {/* Status Overview */}
                        <div className="grid gap-4 sm:grid-cols-3">
                            <StatCardProgress
                                label="Menunggu"
                                value={currentStats.menunggu}
                                progress={currentStats.menunggu}
                            />
                            <StatCardProgress
                                label="Diproses"
                                value={currentStats.diproses}
                                progress={currentStats.diproses}
                            />
                            <StatCardIcon
                                icon={CheckCircle}
                                label="Selesai"
                                value={currentStats.selesai}
                            />
                        </div>

                        {/* Unfinished Reports Table */}
                        {unfinished && unfinished.length > 0 && (
                            <Card variant="flat" padding="sm">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base">
                                        Pengaduan Aktif
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead>
                                                <tr className="border-b text-left text-xs text-muted-foreground">
                                                    <th className="pb-2 font-medium">
                                                        Status
                                                    </th>
                                                    <th className="pb-2 font-medium">
                                                        Judul
                                                    </th>
                                                    <th className="pb-2 font-medium">
                                                        Tanggal
                                                    </th>
                                                    <th className="pb-2 font-medium">
                                                        Aksi
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {unfinished.map((p: any) => (
                                                    <tr
                                                        key={p.id_pengaduan}
                                                        className="border-b last:border-0"
                                                    >
                                                        <td className="py-2">
                                                            {getStatusBadge(
                                                                p.status,
                                                            )}
                                                        </td>
                                                        <td className="py-2 font-medium">
                                                            {p.judul}
                                                        </td>
                                                        <td className="py-2 text-muted-foreground">
                                                            {new Date(
                                                                p.tanggal_pengaduan,
                                                            ).toLocaleDateString(
                                                                'id-ID',
                                                                {
                                                                    day: 'numeric',
                                                                    month: 'short',
                                                                    year: 'numeric',
                                                                },
                                                            )}
                                                        </td>
                                                        <td className="py-2">
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                asChild
                                                            >
                                                                <Link
                                                                    href={`/pengaduan/${p.id_pengaduan}`}
                                                                >
                                                                    <Eye className="h-4 w-4" />
                                                                </Link>
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </>
                )}

                {!isAdmin && !isSiswa && (
                    <div className="rounded-xl border border-sidebar-border/70 p-8 text-center">
                        <p>No specific dashboard for your role</p>
                    </div>
                )}
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: '/dashboard',
        },
    ],
};
