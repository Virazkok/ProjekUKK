<?php

namespace Database\Seeders;

use App\Models\Users;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // ADMIN
       

        // SISWA 1
        Users::create([
            'nama' => 'Eja DU',
            'email' => 'eja1@gmail.com',
            'password' => Hash::make('12345678'),
            'role' => 'siswa',
            'kelas' => 'XI TKJ 1',
        ]);

        // SISWA 2
        Users::create([
            'nama' => 'Eja Cibiru',
            'email' => 'eja2@gmail.com',
            'password' => Hash::make('12345678'),
            'role' => 'siswa',
            'kelas' => 'UPI Semester 1',
        ]);
    }
}
