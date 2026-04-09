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
            'nama_kategori' => 'Fasilitas Komputer',
            'deskripsi' => 'Masalah terkait fasilitas komputer',
        ]);

       
    }
}
