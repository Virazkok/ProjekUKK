<?php

namespace Database\Seeders;

use App\Models\Kategori;
use Illuminate\Database\Seeder;

class KategoriSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Kategori::create([
            'nama_kategori' => 'Kebersihan',
            'deskripsi' => 'Masalah terkait kebersihan lingkungan',
        ]);

        Kategori::create([
            'nama_kategori' => 'Keamanan',
            'deskripsi' => 'Masalah terkait keamanan lingkungan',
        ]);

        Kategori::create([
            'nama_kategori' => 'Fasilitas Umum',
            'deskripsi' => 'Masalah terkait fasilitas umum seperti jalan, lampu jalan, dll',
        ]);
    }
}
