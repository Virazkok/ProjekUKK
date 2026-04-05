import { useForm } from '@inertiajs/react';

export default function Create({ kategori = [] }: any)  {

    const { data, setData, post, processing, errors } = useForm<{
    id_kategori: string;
    judul: string;
    deskripsi: string;
    foto: File | null;
    }>({
        id_kategori: '',
        judul: '',
        deskripsi: '',
        foto: null
    });

    const submit = (e: any) => {
        e.preventDefault();
        post('/pengaduan');
    };

    return (
        <form onSubmit={submit} className="space-y-4">

            <select
                onChange={e => setData('id_kategori', e.target.value)}
                className="border p-2 w-full"
            >
                <option value="">Pilih kategori</option>
                {kategori.map((k: any) => (
                    <option key={k.id_kategori} value={k.id_kategori}>
                        {k.nama_kategori}
                    </option>
                ))}
            </select>

            <input
                type="text"
                placeholder="Judul"
                className="border p-2 w-full"
                onChange={e => setData('judul', e.target.value)}
            />

            <textarea
                placeholder="Deskripsi"
                className="border p-2 w-full"
                onChange={e => setData('deskripsi', e.target.value)}
            />
            <input
                type="file"
                onChange={(e) => {
                    const file = e.target.files?.[0] ?? null;
                    setData('foto', file);
                }}
            />

            <button disabled={processing} className="bg-blue-500 text-white px-4 py-2">
                Kirim
            </button>

        </form>
    );
}