<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function showLogin()
    {
        return Inertia::render('auth/login');
    }

    public function login(Request $request)
{
    $request->validate([
        'login' => 'required', // bisa email / nama
        'password' => 'required',
    ]);

    $login = $request->login;

    // Deteksi apakah email atau nama
    $field = filter_var($login, FILTER_VALIDATE_EMAIL) ? 'email' : 'nama';

    if (!Auth::attempt([$field => $login, 'password' => $request->password], $request->remember)) {
        return back()->withErrors([
            'login' => 'Email/Nama atau password salah',
        ]);
    }

    $request->session()->regenerate();

    $user = Auth::user();

    if ($user->role === 'siswa') {
        return redirect()->intended('/pengaduan/create');
    }

    return redirect()->intended('/dashboard');
}

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();

        return redirect('/login');
    }
}
