<?php

namespace App\Http\Controllers;

use App\Models\Feedback;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class FeedbackController extends Controller
{
   public function store(Request $request, $id)
{
    // 🔥 BLOCK SISWA
    if (Auth::user()->role !== 'admin') {
        abort(403, 'Unauthorized');
    }

    $request->validate([
        'pesan_feedback' => 'required'
    ]);

    Feedback::create([
        'id_pengaduan' => $id,
        'dibuat_oleh' => Auth::user()->id_user,
        'pesan_feedback' => $request->pesan_feedback,
        'tanggal_feedback' => now()
    ]);

    return back();
}
}
