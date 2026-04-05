import { useForm } from '@inertiajs/react';

export default function Show({ auth, data  }: any) {

    const feedbackForm = useForm({
        pesan_feedback: ''
    });

    const statusForm = useForm({
        status: '',
        keterangan: ''
    });
    const isAdmin = auth.user.role === 'admin';

    return (
        <div className="space-y-6">

            <h1>{data.judul}</h1>
            <p>{data.deskripsi}</p>
            {data.pengaduan && data.pengaduan.map((p: any) => (    
                        <p className="text-sm text-gray-600">
                            Oleh: {p.user?.nama}
                        </p>                 
            ))}
            <p>Status: {data.status}</p>
            {data.foto && (
                <img 
                    src={`/storage/${data.foto}`} 
                    alt="Foto Pengaduan"
                    className="w-64 rounded"
                />
            )}

            {/* FEEDBACK */}
            <div>
                <h2>Feedback Dari Admin</h2>

                {data.feedback.map((f: any) => (
                    <div key={f.id_feedback}>
                        <p>{f.pesan_feedback}</p>
                    </div>
                ))}
             
            </div>
            {isAdmin && ( 
                <form onSubmit={(e) => {
                    e.preventDefault();
                    feedbackForm.post(`/pengaduan/${data.id_pengaduan}/feedback`);
                }}>
                    <textarea
                        onChange={e => feedbackForm.setData('pesan_feedback', e.target.value)}
                    />
                    <button>Kirim Feedback</button>
                </form>

                )} 
                {isAdmin && ( 
            <div>
                <h2>Update Status</h2>

                <form onSubmit={(e) => {
                    e.preventDefault();
                    statusForm.post(`/pengaduan/${data.id_pengaduan}/status`);
                }}>
                    <select onChange={e => statusForm.setData('status', e.target.value)}>
                        <option value="menunggu">menunggu</option>
                        <option value="diproses">diProses</option>
                        <option value="selesai">Selesai</option>
                    </select>

                    <input
                        type="text"
                        placeholder="Keterangan"
                        onChange={e => statusForm.setData('keterangan', e.target.value)}
                    />

                    <button>Update</button>
                </form>
            </div>
            )}

            

        </div>
        
    );
}