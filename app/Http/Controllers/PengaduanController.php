<?php

namespace App\Http\Controllers;

use App\Models\Pengaduan;
use App\Models\Kategori;
use App\Models\HistoriPengaduan;
use App\Models\users;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class PengaduanController extends Controller
{
   public function index(Request $request)
{
    $query = Pengaduan::with(['kategori', 'user']);

    // ROLE CHECK
    if (Auth::user()->role === 'siswa') {
        $query->where('id_user', Auth::id());
    }

    // FILTER ADMIN
    if ($request->filled('tanggal')) {
        $query->whereDate('tanggal_pengaduan', $request->tanggal);
    }

    if ($request->filled('bulan')) {
        $query->whereMonth('tanggal_pengaduan', $request->bulan);
    }

    if ($request->filled('tahun')) {
        $query->whereYear('tanggal_pengaduan', $request->tahun);
    }

    if ($request->filled('id_user')) {
        $query->where('id_user', $request->id_user);
    }

    if ($request->filled('id_kategori')) {
        $query->where('id_kategori', $request->id_kategori);
    }

    $pengaduan = $query->latest()->get();

   return Inertia::render('pengaduan/index', [
    'pengaduan' => $pengaduan,
    'filters' => $request->all(),
    'auth' => [
        'user' => Auth::user()
    ],  'kategori' => Kategori::all(),
    'users' => users::where('role', 'siswa')->get() // khusus admin
]);
}

   public function create()
{
    return Inertia::render('pengaduan/create', [
        'kategori' => Kategori::all()
    ]);
}

   public function store(Request $request)
{
    $data = $request->validate([
        'id_kategori' => 'required',
        'judul' => 'required',
        'deskripsi' => 'required',
        'foto' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        'nis' => 'required|int|',
        'lokasi' => 'required|string|max:100',
    ]);

    // HANDLE UPLOAD FOTO
    $pathFoto = null;
    if ($request->hasFile('foto')) {
        $pathFoto = $request->file('foto')->store('pengaduan', 'public');
    }

    $pengaduan = Pengaduan::create([
        'id_user' => Auth::user()->id_user,
        'id_kategori' => $data['id_kategori'],
        'judul' => $data['judul'],
        'deskripsi' => $data['deskripsi'],
        'tanggal_pengaduan' => now(),
        'status' => 'menunggu',
        'nis' => $data['nis'],
        'lokasi' => $data['lokasi'],
        'foto' => $pathFoto
    ]);

    HistoriPengaduan::create([
        'id_pengaduan' => $pengaduan->id_pengaduan,
        'status' => 'menunggu',
        'tanggal_update' => now()
    ]);

    return redirect('/pengaduan');
}

    public function show($id)
    {
        $data = Pengaduan::with(['kategori', 'feedback', 'histori', 'user'])
            ->findOrFail($id);

        return Inertia::render('pengaduan/show', [
            'data' => $data
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        // 🔥 BLOCK SISWA
        if (Auth::user()->role !== 'admin') {
            abort(403, 'Unauthorized');
        }

        $pengaduan = Pengaduan::findOrFail($id);

        $pengaduan->update([
            'status' => $request->status
        ]);

        HistoriPengaduan::create([
            'id_pengaduan' => $id,
            'status' => $request->status,
            'keterangan' => $request->keterangan,
            'tanggal_update' => now()
        ]);

        return back();
    }
}
