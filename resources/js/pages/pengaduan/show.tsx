import { Link, useForm, Head } from '@inertiajs/react';
import {
    ArrowLeft,
    Calendar,
    User,
    Tag,
    Send,
    MessageSquare,
    CheckCircle,
    Clock,
    AlertCircle,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

export default function Show({ auth, data }: any) {
    const isAdmin = auth?.user?.role === 'admin';
    const isSiswa = auth?.user?.role === 'siswa';

    const {
        data: feedbackData,
        setData: setFeedbackData,
        post: postFeedback,
        processing: feedbackProcessing,
    } = useForm({
        pesan_feedback: '',
    });

    const {
        data: statusData,
        setData: setStatusData,
        post: postStatus,
        processing: statusProcessing,
    } = useForm({
        status: data.status || 'menunggu',
        keterangan: '',
    });

    const handleFeedbackSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        postFeedback(`/pengaduan/${data.id_pengaduan}/feedback`, {
            onSuccess: () => setFeedbackData('pesan_feedback', ''),
        });
    };

    const handleStatusSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        postStatus(`/pengaduan/${data.id_pengaduan}/status`);
    };

    const getStatusBadge = (status: string) => {
        const statusConfig: Record<
            string,
            { variant: string; label: string; icon: any }
        > = {
            menunggu: { variant: 'warning', label: 'Menunggu', icon: Clock },
            diproses: {
                variant: 'info',
                label: 'Diproses',
                icon: AlertCircle,
            },
            selesai: {
                variant: 'success',
                label: 'Selesai',
                icon: CheckCircle,
            },
            ditolak: {
                variant: 'destructive',
                label: 'Ditolak',
                icon: AlertCircle,
            },
        };
        const config = statusConfig[status] || statusConfig.menunggu;
        const IconComponent = config.icon;

        return (
            <Badge variant={config.variant as any} className="gap-1">
                <IconComponent className="h-3 w-3" />
                {config.label}
            </Badge>
        );
    };

    return (
        <div className="space-y-3 p-2">
            <Head title={data.judul} />

            <Button variant="ghost" size="sm" asChild>
                <Link href="/pengaduan">
                    <ArrowLeft className="mr-1.5 h-4 w-4" />
                    Kembali
                </Link>
            </Button>

            <div className="grid gap-3 lg:grid-cols-3">
                <div className="space-y-3 lg:col-span-2">
                    <Card variant="flat" padding="sm">
                        <CardHeader className="pb-2">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                <div className="space-y-1">
                                    <CardTitle className="text-lg leading-tight font-semibold">
                                        {data.judul}
                                    </CardTitle>
                                    
                                    <CardDescription className="flex flex-wrap items-center gap-2 text-xs">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="h-3 w-3" />
                                            {new Date(
                                                data.tanggal_pengaduan,
                                            ).toLocaleDateString('id-ID', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric',
                                            })}
                                        </span>
                                        {data.kategori && (
                                            <span className="flex items-center gap-1">
                                                <Tag className="h-3 w-3" />
                                                {data.kategori.nama_kategori}
                                            </span>
                                        )}
                                    </CardDescription>
                                </div>
                                {getStatusBadge(data.status)}
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <CardTitle className="text-sm leading-tight font-semibold">
                                <p className='text-xs text-muted-foreground'>Nama :</p> {data.user?.nama}
                            </CardTitle>
                            <CardTitle className="text-sm leading-tight font-semibold">
                                <p className='text-xs text-muted-foreground'>NIS :</p> {data.nis}
                            </CardTitle>
                            <CardTitle className="text-sm leading-tight font-semibold">
                                <p className='text-xs text-muted-foreground'>Lokasi:</p>{data.lokasi}
                            </CardTitle>
                            <div>
                                <Label className="text-xs text-muted-foreground">
                                    Deskripsi
                                </Label>
                                <p className="mt-0.5 text-sm whitespace-pre-wrap">
                                    {data.deskripsi}
                                </p>
                            </div>

                            {data.foto && (
                                <div>
                                    <Label className="text-xs text-muted-foreground">
                                        Foto
                                    </Label>
                                    <div className="mt-1 overflow-hidden rounded-lg border">
                                        <img
                                            src={`/storage/${data.foto}`}
                                            alt="Foto Pengaduan"
                                            className="max-h-48 w-full object-contain"
                                        />
                                    </div>
                                </div>
                            )}

                            {isAdmin && data.user && (
                                <div className="flex items-center gap-2 rounded-lg bg-muted p-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                                        <User className="h-4 w-4 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">
                                            {data.user.nama}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {data.user.kelas || 'siswa'}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2 text-base">
                                <MessageSquare className="h-4 w-4" />
                                Feedback / Balasan
                            </CardTitle>
                            <CardDescription className="text-xs">
                                {isSiswa
                                    ? 'Riwayat balasan dari admin'
                                    : 'Berikan feedback untuk siswa'}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {data.feedback && data.feedback.length > 0 ? (
                                <div className="space-y-3">
                                    {data.feedback.map((f: any) => (
                                        <div
                                            key={f.id_feedback}
                                            className="rounded-lg border bg-green-50 p-3 dark:bg-green-950"
                                        >
                                            <div className="flex items-center justify-between">
                                                <p className="text-sm font-medium text-green-700 dark:text-green-300">
                                                    {f.user?.nama || 'Admin'}
                                                </p>
                                                <span className="text-xs text-green-600 dark:text-green-400">
                                                    {new Date(
                                                        f.created_at,
                                                    ).toLocaleDateString(
                                                        'id-ID',
                                                    )}
                                                </span>
                                            </div>
                                            <p className="mt-1 text-sm text-green-800 dark:text-green-200">
                                                {f.pesan_feedback}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    {isSiswa
                                        ? 'Belum ada feedback dari admin'
                                        : 'Belum ada feedback untuk pengaduan ini'}
                                </p>
                            )}

                            {isAdmin && (
                                <form
                                    onSubmit={handleFeedbackSubmit}
                                    className="space-y-3"
                                >
                                    <Textarea
                                        placeholder="Tulis feedback untuk siswa..."
                                        value={feedbackData.pesan_feedback}
                                        onChange={(e) =>
                                            setFeedbackData(
                                                'pesan_feedback',
                                                e.target.value,
                                            )
                                        }
                                        rows={3}
                                        required
                                    />
                                    <Button
                                        type="submit"
                                        disabled={feedbackProcessing}
                                        className="w-full"
                                    >
                                        <Send className="mr-2 h-4 w-4" />
                                        {feedbackProcessing
                                            ? 'Mengirim...'
                                            : 'Kirim Feedback'}
                                    </Button>
                                </form>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {isAdmin && (
                    <div className="space-y-4">
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-base">
                                    Update Status
                                </CardTitle>
                                <CardDescription className="text-xs">
                                    Ubah status pengaduan
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form
                                    onSubmit={handleStatusSubmit}
                                    className="space-y-4"
                                >
                                    <div className="space-y-2">
                                        <Label className="text-xs">
                                            Status
                                        </Label>
                                        <Select
                                            value={statusData.status}
                                            onValueChange={(val) =>
                                                setStatusData('status', val)
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="menunggu">
                                                    Menunggu
                                                </SelectItem>
                                                <SelectItem value="diproses">
                                                    Diproses
                                                </SelectItem>
                                                <SelectItem value="selesai">
                                                    Selesai
                                                </SelectItem>
                                                <SelectItem value="ditolak">
                                                    Ditolak
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                   
                                    <Button
                                        type="submit"
                                        disabled={statusProcessing}
                                        className="w-full"
                                    >
                                        {statusProcessing
                                            ? 'Memperbarui...'
                                            : 'Update Status'}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                                            
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-base">
                                    Riwayat Status
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {data.histori && data.histori.length > 0 ? (
                                    <div className="space-y-3">
                                        {data.histori
                                            .sort(
                                                (a: any, b: any) =>
                                                    new Date(
                                                        b.tanggal_update,
                                                    ).getTime() -
                                                    new Date(
                                                        a.tanggal_update,
                                                    ).getTime(),
                                            )
                                            .map((h: any, index: number) => (
                                                <div
                                                    key={h.id_histori}
                                                    className="flex gap-3"
                                                >
                                                    <div className="flex flex-col items-center">
                                                        <div className="h-3 w-3 rounded-full bg-primary" />
                                                        {index <
                                                            data.histori
                                                                .length -
                                                                1 && (
                                                            <div className="h-full w-px bg-border" />
                                                        )}
                                                    </div>
                                                    <div className="pb-3">
                                                        <p className="text-sm font-medium">
                                                            {h.status
                                                                .charAt(0)
                                                                .toUpperCase() +
                                                                h.status.slice(
                                                                    1,
                                                                )}
                                                        </p>
                                                        {h.keterangan && (
                                                            <p className="text-xs text-muted-foreground">
                                                                {h.keterangan}
                                                            </p>
                                                        )}
                                                        <p className="text-xs text-muted-foreground">
                                                            {new Date(
                                                                h.tanggal_update,
                                                            ).toLocaleDateString(
                                                                'id-ID',
                                                                {
                                                                    day: 'numeric',
                                                                    month: 'short',
                                                                    year: 'numeric',
                                                                    hour: '2-digit',
                                                                    minute: '2-digit',
                                                                },
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground">
                                        Riwayat kosong
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                )}
                {isSiswa && ( 
                <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-base">
                                    Riwayat Status
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {data.histori && data.histori.length > 0 ? (
                                    <div className="space-y-3">
                                        {data.histori
                                            .sort(
                                                (a: any, b: any) =>
                                                    new Date(
                                                        b.tanggal_update,
                                                    ).getTime() -
                                                    new Date(
                                                        a.tanggal_update,
                                                    ).getTime(),
                                            )
                                            .map((h: any, index: number) => (
                                                <div
                                                    key={h.id_histori}
                                                    className="flex gap-3"
                                                >
                                                    <div className="flex flex-col items-center">
                                                        <div className="h-3 w-3 rounded-full bg-primary" />
                                                        {index <
                                                            data.histori
                                                                .length -
                                                                1 && (
                                                            <div className="h-full w-px bg-border" />
                                                        )}
                                                    </div>
                                                    <div className="pb-3">
                                                        <p className="text-sm font-medium">
                                                            {h.status
                                                                .charAt(0)
                                                                .toUpperCase() +
                                                                h.status.slice(
                                                                    1,
                                                                )}
                                                        </p>
                                                        {h.keterangan && (
                                                            <p className="text-xs text-muted-foreground">
                                                                {h.keterangan}
                                                            </p>
                                                        )}
                                                        <p className="text-xs text-muted-foreground">
                                                            {new Date(
                                                                h.tanggal_update,
                                                            ).toLocaleDateString(
                                                                'id-ID',
                                                                {
                                                                    day: 'numeric',
                                                                    month: 'short',
                                                                    year: 'numeric',
                                                                    hour: '2-digit',
                                                                    minute: '2-digit',
                                                                },
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-muted-foreground">
                                        Riwayat kosong
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                        )}
            </div>
            
        </div>
    );
}
