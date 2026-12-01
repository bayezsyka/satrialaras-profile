<?php

namespace Database\Seeders;

use App\Models\Halaman;
use App\Models\Konten;
use App\Models\PengaturanSanggar;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $data = json_decode(file_get_contents(__DIR__.'/data/sanggar.json'), true, 512, JSON_THROW_ON_ERROR);

        DB::transaction(function () use ($data): void {
            PengaturanSanggar::firstOrCreate(['id' => 1], ['informasi' => $data['pengaturan']]);

            foreach ($data['halaman'] as $halaman) {
                Halaman::firstOrCreate(['slug' => $halaman['slug']], $halaman);
            }

            foreach ($data['konten'] as $konten) {
                $slug = $konten['slug'] ?? Str::slug($konten['judul']);
                Konten::firstOrCreate(['jenis' => $konten['jenis'], 'slug' => $slug], $konten);
            }
        });
    }
}
