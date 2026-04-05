<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class KategoriSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\Kategori::create([
            'nama_kategori' => 'Kebersihan',
            'deskripsi' => 'Masalah terkait kebersihan lingkungan'
        ]);

        \App\Models\Kategori::create([
            'nama_kategori' => 'Keamanan',
            'deskripsi' => 'Masalah terkait keamanan lingkungan'
        ]);

        \App\Models\Kategori::create([
            'nama_kategori' => 'Fasilitas Umum',
            'deskripsi' => 'Masalah terkait fasilitas umum seperti jalan, lampu jalan, dll'
        ]);
    }
}
