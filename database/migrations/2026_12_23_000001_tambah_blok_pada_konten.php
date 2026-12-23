<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('konten', function (Blueprint $tabel): void {
            $tabel->json('blok')->nullable()->after('isi');
        });

        $program = DB::table('konten')->where('jenis', 'program')->whereNull('blok')->get();

        foreach ($program as $item) {
            $blok = [];
            $urutan = 1;

            if (filled($item->isi)) {
                $paragraf = preg_split('/\R\s*\R/u', trim((string) $item->isi)) ?: [];
                $html = implode('', array_map(
                    fn (string $teks): string => '<p>'.nl2br(e(trim($teks)), false).'</p>',
                    array_filter($paragraf, fn (string $teks): bool => trim($teks) !== ''),
                ));

                if ($html !== '') {
                    $blok[] = [
                        'uid' => "text-{$item->id}-{$urutan}",
                        'type' => 'text',
                        'is_active' => true,
                        'payload' => [
                            'content' => $html,
                            'width' => 'normal',
                        ],
                    ];
                    $urutan++;
                }
            }

            $daftar = [
                ['kolom' => 'cocok_untuk', 'judul' => 'Cocok untuk', 'gaya' => 'check'],
                ['kolom' => 'keunggulan', 'judul' => 'Keunggulan', 'gaya' => 'check'],
                ['kolom' => 'kebutuhan', 'judul' => 'Kebutuhan umum', 'gaya' => 'bullet'],
            ];

            foreach ($daftar as $konfig) {
                $nilai = json_decode((string) ($item->{$konfig['kolom']} ?? '[]'), true);
                if (! is_array($nilai)) {
                    continue;
                }

                $butir = array_values(array_filter(
                    array_map(fn ($x): string => trim((string) $x), $nilai),
                    fn (string $x): bool => $x !== '',
                ));

                if ($butir === []) {
                    continue;
                }

                $blok[] = [
                    'uid' => "list-{$item->id}-{$urutan}",
                    'type' => 'list',
                    'is_active' => true,
                    'payload' => [
                        'title' => $konfig['judul'],
                        'description' => '',
                        'style' => $konfig['gaya'],
                        'items' => $butir,
                    ],
                ];
                $urutan++;
            }

            if ($blok !== []) {
                DB::table('konten')->where('id', $item->id)->update([
                    'blok' => json_encode($blok, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR),
                ]);
            }
        }
    }

    public function down(): void
    {
        Schema::table('konten', function (Blueprint $tabel): void {
            $tabel->dropColumn('blok');
        });
    }
};
