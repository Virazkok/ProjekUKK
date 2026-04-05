<?php

namespace Database\Seeders;

use App\Models\Pengaduan;
use Illuminate\Database\Seeder;

class PengaduanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Pengaduan::create([
            'id_user' => 1,
            'id_kategori' => 1,
            'judul' => 'Sampah menumpuk di jalan',
            'deskripsi' => 'Sampah menumpuk di jalan utama dan menyebabkan bau tidak sedap',
            'tanggal_pengaduan' => now(),
            'status' => 'menunggu',
        ]);
    }
}
