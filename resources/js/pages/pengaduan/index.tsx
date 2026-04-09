import { Link, useForm } from '@inertiajs/react';
import { FileText, PlusCircle, Filter, User, Tag, Eye } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

export default function Index({
    pengaduan = [],
    auth,
    kategori = [],
    users = [],
    filters = {},
}: any) {
    const isAdmin = auth?.user?.role === 'admin';
    const isSiswa = auth?.user?.role === 'siswa';

    const { data, setData, get } = useForm({
        tanggal: filters.tanggal || '',
        bulan: filters.bulan || '',
        tahun: filters.tahun || '',
        id_user: filters.id_user || '',
        id_kategori: filters.id_kategori || '',
    });

    const [showFilters, setShowFilters] = useState(false);

    const handleFilter = (e: React.FormEvent) => {
        e.preventDefault();
        get('/pengaduan', { preserveState: true });
    };

    const handleClearFilters = () => {
        setData({
            tanggal: '',
            bulan: '',
            tahun: '',
            id_user: '',
            id_kategori: '',
        });
        get('/pengaduan', { preserveState: true });
    };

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
        <div className="space-y-3 p-2">
            {/* Header */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-bold tracking-tight">
                        {isSiswa ? 'Riwayat Pengaduan' : 'Semua Pengaduan'}
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {isSiswa
                            ? 'Lihat status pengaduan yang telah Anda kirim'
                            : 'Kelola pengaduan dari siswa'}
                    </p>
                </div>
                <div className="flex gap-2">
                    {isSiswa && (
                        <Button asChild size="sm">
                            <Link href="/pengaduan/create">
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Buat Pengaduan
                            </Link>
                        </Button>
                    )}
                    {isAdmin && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <Filter className="mr-2 h-4 w-4" />
                            Filter
                        </Button>
                    )}
                </div>
            </div>

            {/* Admin Filters */}
            {isAdmin && showFilters && (
                <Card className="m-6">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base font-medium">
                            Filter Pengaduan
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form
                            onSubmit={handleFilter}
                            className="flex flex-wrap gap-3"
                        >
                            <div className="w-full sm:w-auto">
                                <Label className="text-xs">Tanggal</Label>
                                <Input
                                    type="date"
                                    value={data.tanggal}
                                    onChange={(e) =>
                                        setData('tanggal', e.target.value)
                                    }
                                    className="h-9"
                                />
                            </div>
                            <div className="w-full sm:w-auto">
                                <Label className="text-xs">Bulan</Label>
                                <Input
                                    type="number"
                                    placeholder="1-12"
                                    value={data.bulan}
                                    onChange={(e) =>
                                        setData('bulan', e.target.value)
                                    }
                                    className="h-9"
                                />
                            </div>
                            <div className="w-full sm:w-auto">
                                <Label className="text-xs">Tahun</Label>
                                <Input
                                    type="number"
                                    placeholder="2024"
                                    value={data.tahun}
                                    onChange={(e) =>
                                        setData('tahun', e.target.value)
                                    }
                                    className="h-9"
                                />
                            </div>
                            <div className="w-full sm:w-auto">
                                <Label className="text-xs">Siswa</Label>
                                <Select
                                    value={data.id_user}
                                    onValueChange={(val) =>
                                        setData('id_user', val)
                                    }
                                >
                                    <SelectTrigger className="h-9 w-40">
                                        <SelectValue placeholder="Semua Siswa" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">
                                            Semua Siswa
                                        </SelectItem>
                                        {users.map((u: any) => (
                                            <SelectItem
                                                key={u.id_user}
                                                value={String(u.id_user)}
                                            >
                                                {u.nama}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="w-full sm:w-auto">
                                <Label className="text-xs">Kategori</Label>
                                <Select
                                    value={data.id_kategori}
                                    onValueChange={(val) =>
                                        setData('id_kategori', val)
                                    }
                                >
                                    <SelectTrigger className="h-9 w-40">
                                        <SelectValue placeholder="Semua Kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">
                                            Semua Kategori
                                        </SelectItem>
                                        {kategori.map((k: any) => (
                                            <SelectItem
                                                key={k.id_kategori}
                                                value={String(k.id_kategori)}
                                            >
                                                {k.nama_kategori}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex w-full items-end gap-2 sm:w-auto">
                                <Button type="submit" size="sm">
                                    Terapkan
                                </Button>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={handleClearFilters}
                                >
                                    Reset
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            )}

            {/* Empty State */}
            {pengaduan.length === 0 ? (
                <Card className="flex flex-col items-center justify-center py-12">
                    <FileText className="h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 text-lg font-medium">
                        {isSiswa
                            ? 'Belum ada pengaduan'
                            : 'Tidak ada pengaduan'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                        {isSiswa
                            ? 'Silakan buat pengaduan baru'
                            : 'Tidak ada pengaduan yang cocok dengan filter'}
                    </p>
                    {isSiswa && (
                        <Button className="mt-4" asChild>
                            <Link href="/pengaduan/create">
                                Buat Pengaduan Pertama
                            </Link>
                        </Button>
                    )}
                </Card>
            ) : (
                <div className="space-y-2 p-1">
                    {pengaduan.map((p: any) => (
                        <Card
                            key={p.id_pengaduan}
                            className="border-b border-border bg-card"
                        >
                            <CardContent className="p-2">
                                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="flex-1 space-y-1">
                                        <div className="flex items-center gap-2">
                                            {getStatusBadge(p.status)}
                                            <span className="text-xs text-muted-foreground">
                                                {new Date(
                                                    p.tanggal_pengaduan,
                                                ).toLocaleDateString('id-ID', {
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric',
                                                })}
                                            </span>
                                        </div>
                                        <h3 className="leading-snug font-semibold">
                                            {p.judul}
                                        </h3>
                                        <p className="line-clamp-2 text-sm text-muted-foreground">
                                            {p.deskripsi}
                                        </p>
                                        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                                            {isAdmin && p.user && (
                                                <span className="flex items-center gap-1">
                                                    <User className="h-3 w-3" />
                                                    {p.user.nama}
                                                    {p.user.kelas && (
                                                        <span className="text-xs">
                                                            ({p.user.kelas})
                                                        </span>
                                                    )}
                                                </span>
                                            )}
                                            <span className="flex items-center gap-1">
                                                <Tag className="h-3 w-3" />
                                                {p.user?.nis}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Tag className="h-3 w-3" />
                                                {p.kategori?.nama_kategori}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {p.foto && (
                                            <div className="h-16 w-16 overflow-hidden rounded-lg border">
                                                <img
                                                    src={`/storage/${p.foto}`}
                                                    alt="Foto"
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                        )}
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            asChild
                                        >
                                            <Link
                                                href={`/pengaduan/${p.id_pengaduan}`}
                                            >
                                                <Eye className="mr-1 h-4 w-4" />
                                                Detail
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                                {isSiswa &&
                                    p.feedback &&
                                    p.feedback.length > 0 && (
                                        <div className="mt-3 rounded-lg bg-green-50 p-2 dark:bg-green-950">
                                            <p className="text-xs font-medium text-green-700 dark:text-green-300">
                                                💬 Ada balasan dari admin
                                            </p>
                                        </div>
                                    )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
