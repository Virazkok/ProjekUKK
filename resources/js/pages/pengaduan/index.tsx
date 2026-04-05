import { Link, useForm } from '@inertiajs/react';

export default function Index({ pengaduan, auth, kategori = [], users = [] }: any) {

    const isAdmin = auth.user.role === 'admin';
    

    const { data, setData, get } = useForm({
        tanggal: '',
        bulan: '',
        tahun: '',
        id_user: '',
        id_kategori: ''
    });

    const filter = (e: any) => {
        e.preventDefault();
        get('/pengaduan', {
            preserveState: true
        });
    };

    return (
        <div className="space-y-4">

            <Link href="/pengaduan/create" className="bg-blue-500 text-white px-3 py-2">
                + Buat Pengaduan
            </Link>

            {/* FILTER KHUSUS ADMIN */}
            {isAdmin && (
                <form onSubmit={filter} className="flex flex-wrap gap-2 mt-4">

                    <input
                        type="date"
                        onChange={e => setData('tanggal', e.target.value)}
                        className="border p-2"
                    />

                    <input
                        type="number"
                        placeholder="Bulan"
                        onChange={e => setData('bulan', e.target.value)}
                        className="border p-2 w-24"
                    />

                    <input
                        type="number"
                        placeholder="Tahun"
                        onChange={e => setData('tahun', e.target.value)}
                        className="border p-2 w-24"
                    />

                    <select
                        onChange={e => setData('id_user', e.target.value)}
                        className="border p-2"
                    >
                        <option value="">Semua Siswa</option>
                        {users.map((u: any) => (
                            <option key={u.id_user} value={u.id_user}>
                                {u.nama}
                            </option>
                        ))}
                    </select>

                    <select
                        onChange={e => setData('id_kategori', e.target.value)}
                        className="border p-2"
                    >
                        <option value="">Semua Kategori</option>
                        {kategori.map((k: any) => (
                            <option key={k.id_kategori} value={k.id_kategori}>
                                {k.nama_kategori}
                            </option>
                        ))}
                    </select>

                    <button className="bg-gray-700 text-white px-3">
                        Filter
                    </button>

                </form>
            )}

            {/* LIST DATA */}
            {pengaduan.map((p: any) => (
                <div key={p.id_pengaduan} className="border p-3 mt-2 space-y-1">

                    <h3 className="font-bold">{p.judul}</h3>

                    <p>Status: {p.status}</p>

                    {/* ADMIN lihat siapa yang kirim */}
                    {isAdmin && (
                        <p className="text-sm text-gray-600">
                            Oleh: {p.user?.nama}
                        </p>
                    )}

                    <p className="text-sm text-gray-500">
                        {p.kategori?.nama_kategori}
                    </p>

                    {/* FOTO */}
                    {p.foto && (
                        <img
                            src={`/storage/${p.foto}`}
                            className="w-32 rounded"
                        />
                    )}

                    <Link
                        href={`/pengaduan/${p.id_pengaduan}`}
                        className="text-blue-500"
                    >
                        Detail
                    </Link>

                </div>
            ))}

        </div>
    );
}