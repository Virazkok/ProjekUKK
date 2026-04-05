<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use App\Http\Controllers\PengaduanController;
use App\Http\Controllers\FeedbackController;
use App\Http\Controllers\AuthController;
use Inertia\Inertia;

Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login']);

Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth');

Route::get('/dashboard', function () {
    return Inertia::render('dashboard');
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
