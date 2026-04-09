import { Link, useForm, Head } from '@inertiajs/react';
import { CheckCircle, FileText, Send, Home, History } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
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
import { Textarea } from '@/components/ui/textarea';
import { InputStandard } from '@/components/variants/form-inputs/input-standard';
import { cn } from '@/lib/utils';

export default function Create({
    kategori = [],
    auth,
    errors = {},
    flash,
}: any) {
    const isSiswa = auth?.user?.role === 'siswa';

    const { data, setData, post, processing } = useForm<{
        id_kategori: string;
        judul: string;
        deskripsi: string;
        nis: number;
        lokasi: string;
        foto: File | null;
    }>({
        id_kategori: '',
        judul: '',
        deskripsi: '',
        nis: 0,
        lokasi: '',
        foto: null,
    });

    const user = auth?.user;

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        setData('foto', file);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/pengaduan', { forceFormData: true });
    };

    return (
        <div className="space-y-4">
            <Head title="Buat Pengaduan" />

            {flash?.success && (
                <Alert className="mb-4 border-green-500 bg-green-50 dark:bg-green-950">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertTitle className="text-green-800 dark:text-green-200">
                        Berhasil!
                    </AlertTitle>
                    <AlertDescription className="text-green-700 dark:text-green-300">
                        {flash.success}
                    </AlertDescription>
                </Alert>
            )}

            <Card>
                <CardHeader className="pb-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <CardTitle className="text-lg font-semibold">
                                Form Aspirasi
                            </CardTitle>
                            <p className="text-xs text-muted-foreground">
                                Sampaikan aspirasi terkait sarana sekolah
                            </p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-5">
                    <form onSubmit={submit} className="space-y-5">
                        <div className="space-y-2">
                            <Label
                                htmlFor="kategori"
                                className="text-sm font-medium"
                            >
                                Kategori <span className="text-red-500">*</span>
                            </Label>
                            <Select
                                value={data.id_kategori}
                                onValueChange={(value) =>
                                    setData('id_kategori', value)
                                }
                            >
                                <SelectTrigger id="kategori" className="h-11">
                                    <SelectValue placeholder="Pilih kategori" />
                                </SelectTrigger>
                                <SelectContent>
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
                            {errors.id_kategori && (
                                <p className="text-sm text-red-500">
                                    {errors.id_kategori}
                                </p>
                            )}
                        </div>

                        <InputStandard
                            label="Judul"
                            placeholder="Contoh: Kerusakan AC di kelas X"
                            value={data.judul}
                            onChange={(e) => setData('judul', e.target.value)}
                            error={errors.judul}
                            required
                        />
                        <InputStandard
                            label="NIS"
                            placeholder="Contoh: 1234567890"
                            value={user.nis}
                            onChange={(e) => setData('nis', Number(e.target.value))}
                            error={errors.nis}
                            readOnly
                        />
                        <InputStandard
                            label="Lokasi"
                            placeholder="Contoh: Gedung A, Lantai 2"
                            value={data.lokasi}
                            onChange={(e) => setData('lokasi', e.target.value)}
                            error={errors.lokasi}
                            required
                        />

                        <div className="space-y-2">
                            <Label
                                htmlFor="deskripsi"
                                className="text-sm font-medium"
                            >
                                Deskripsi{' '}
                                <span className="text-red-500">*</span>
                            </Label>
                            <Textarea
                                id="deskripsi"
                                placeholder="Jelaskan secara detail tentang aspirasi atau keluhan Anda..."
                                value={data.deskripsi}
                                onChange={(e) =>
                                    setData('deskripsi', e.target.value)
                                }
                                className={cn(
                                    'min-h-[140px] resize-none rounded-lg border-input bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:border-red-500 focus:ring-2 focus:ring-ring focus:outline-none',
                                    errors.deskripsi && 'border-red-500',
                                )}
                                required
                            />
                            {errors.deskripsi && (
                                <p className="text-sm text-red-500">
                                    {errors.deskripsi}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label
                                htmlFor="foto"
                                className="text-sm font-medium"
                            >
                                Foto Bukti{' '}
                                <span className="text-xs font-normal text-muted-foreground">
                                    (Opsional)
                                </span>
                            </Label>
                            <Input
                                id="foto"
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="cursor-pointer text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary-foreground hover:file:bg-primary/90"
                            />
                            {errors.foto && (
                                <p className="text-sm text-red-500">
                                    {errors.foto}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col gap-3 pt-4">
                            <Button
                                type="submit"
                                className="w-full"
                                disabled={processing}
                            >
                                <Send className="mr-2 h-4 w-4" />
                                {processing ? 'Mengirim...' : 'Kirim Pengaduan'}
                            </Button>

                            {isSiswa && (
                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        asChild
                                        className="flex-1"
                                    >
                                        <Link href="/dashboard">
                                            <Home className="mr-2 h-4 w-4" />
                                            Dashboard
                                        </Link>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        asChild
                                        className="flex-1"
                                    >
                                        <Link href="/pengaduan">
                                            <History className="mr-2 h-4 w-4" />
                                            Riwayat
                                        </Link>
                                    </Button>
                                </div>
                            )}
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
