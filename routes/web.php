<?php

use App\Helpers\Layout;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\FeedbackController;
use App\Http\Controllers\PengaduanController;
use App\Models\Pengaduan;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login']);

Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth');

Route::get('/dashboard', function () {
    $user = auth()->user();
    $stats = [];
    $unfinished = [];

    if ($user->role === 'siswa') {
        $stats = Pengaduan::where('id_user', $user->id_user)
            ->selectRaw('COUNT(*) as total')
            ->selectRaw("SUM(CASE WHEN status = 'menunggu' THEN 1 ELSE 0 END) as menunggu")
            ->selectRaw("SUM(CASE WHEN status = 'diproses' THEN 1 ELSE 0 END) as diproses")
            ->selectRaw("SUM(CASE WHEN status = 'selesai' THEN 1 ELSE 0 END) as selesai")
            ->selectRaw("SUM(CASE WHEN status = 'ditolak' THEN 1 ELSE 0 END) as ditolak")
            ->first()
            ->toArray();

        $unfinished = Pengaduan::where('id_user', $user->id_user)
            ->whereIn('status', ['menunggu', 'diproses'])
            ->orderBy('tanggal_pengaduan', 'desc')
            ->limit(5)
            ->get();
    } elseif ($user->role === 'admin') {
        $stats = Pengaduan::selectRaw('COUNT(*) as total')
            ->selectRaw("SUM(CASE WHEN status = 'menunggu' THEN 1 ELSE 0 END) as menunggu")
            ->selectRaw("SUM(CASE WHEN status = 'diproses' THEN 1 ELSE 0 END) as diproses")
            ->selectRaw("SUM(CASE WHEN status = 'selesai' THEN 1 ELSE 0 END) as selesai")
            ->selectRaw("SUM(CASE WHEN status = 'ditolak' THEN 1 ELSE 0 END) as ditolak")
            ->first()
            ->toArray();
    }

    return Inertia::render('dashboard', [
        'user' => $user,
        'stats' => $stats,
        'unfinished' => $unfinished,
        'layout' => Layout::get('dashboard'),
    ]);
})->middleware('auth');

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth'])->group(function () {

    // siswa
    Route::get('/pengaduan', [PengaduanController::class, 'index']);
    Route::get('/pengaduan/create', [PengaduanController::class, 'create']);
    Route::post('/pengaduan', [PengaduanController::class, 'store']);
    Route::get('/pengaduan/{id}', [PengaduanController::class, 'show']);

    // admin
    Route::post('/pengaduan/{id}/status', [PengaduanController::class, 'updateStatus']);
    Route::post('/pengaduan/{id}/feedback', [FeedbackController::class, 'store']);
});

require __DIR__.'/settings.php';
