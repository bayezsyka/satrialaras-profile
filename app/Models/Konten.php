<?php

namespace App\Models;

use App\Support\PembersihHtml;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Konten extends Model
{
    protected $table = 'konten';

    protected $fillable = [
        'jenis', 'slug', 'judul', 'kategori', 'ringkasan', 'isi', 'blok', 'tanggal', 'lokasi', 'format',
        'lakon', 'cocok_untuk', 'keunggulan', 'kebutuhan', 'ajakan', 'foto', 'teks_alternatif',
        'tautan', 'status', 'penulis',
    ];

    protected function casts(): array
    {
        return [
            'tanggal' => 'date:Y-m-d',
            'blok' => 'array',
            'cocok_untuk' => 'array',
            'keunggulan' => 'array',
            'kebutuhan' => 'array',
            'isi_berformat' => 'boolean',
            'diterbitkan_pada' => 'datetime',
        ];
    }

    #[Scope]
    protected function terbit(Builder $kueri): void
    {
        $kueri->where('status', 'terbit');
    }

    #[Scope]
    protected function publikasiTerbaru(Builder $kueri): void
    {
        $kueri->orderByRaw('COALESCE(diterbitkan_pada, created_at) DESC')->orderByDesc('id');
    }

    public function alamatFoto(): ?string
    {
        if (! $this->foto || ! in_array($this->jenis, ['galeri', 'wawasan', 'program'], true)) {
            return null;
        }

        $rute = match ($this->jenis) {
            'wawasan' => 'wawasan.foto',
            'program' => 'program.foto',
            default => 'galeri.foto',
        };

        return route($rute, ['slug' => $this->slug], absolute: false);
    }

    public function tanggalTerbit(): ?string
    {
        return ($this->diterbitkan_pada ?? ($this->jenis === 'wawasan' ? $this->tanggal : null))?->format('Y-m-d');
    }

    public function isiArtikelHtml(): ?string
    {
        if (! filled($this->isi)) {
            return null;
        }

        if (preg_match('/<[a-z][\s\S]*>/i', (string) $this->isi)) {
            return PembersihHtml::bersihkan($this->isi);
        }

        if (! $this->isi_berformat) {
            return null;
        }

        $markdown = Str::markdown($this->isi, [
            'html_input' => 'strip',
            'allow_unsafe_links' => false,
            'max_nesting_level' => 12,
        ]);

        return PembersihHtml::bersihkan($markdown);
    }

    public function estimasiBaca(): int
    {
        $teks = strip_tags((string) ($this->isiArtikelHtml() ?? $this->isi ?? $this->ringkasan ?? ''));
        $kata = str_word_count($teks);

        return max(1, (int) ceil($kata / 200));
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function blokTersusun(bool $hanyaAktif = false): array
    {
        $blok = $this->blok;

        if (! is_array($blok) || $blok === []) {
            $blok = $this->bangunBlokDariLama();
        }

        $hasil = [];
        foreach ($blok as $indeks => $item) {
            if (! is_array($item)) {
                continue;
            }
            $aktif = $item['is_active'] ?? true;
            if ($hanyaAktif && $aktif === false) {
                continue;
            }
            $hasil[] = [
                'uid' => $item['uid'] ?? ($item['type'] ?? 'text').'-'.($indeks + 1),
                'type' => $item['type'] ?? 'text',
                'is_active' => (bool) $aktif,
                'payload' => is_array($item['payload'] ?? null) ? $item['payload'] : [],
            ];
        }

        return $hasil;
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function bangunBlokDariLama(): array
    {
        if ($this->jenis !== 'program') {
            return [];
        }

        $blok = [];
        $urutan = 1;

        if (filled($this->isi)) {
            $paragraf = preg_split('/\R\s*\R/u', trim((string) $this->isi)) ?: [];
            $html = implode('', array_map(
                fn (string $teks): string => '<p>'.nl2br(e(trim($teks)), false).'</p>',
                array_filter($paragraf, fn (string $teks): bool => trim($teks) !== ''),
            ));

            if ($html !== '') {
                $blok[] = [
                    'uid' => "text-{$this->id}-{$urutan}",
                    'type' => 'text',
                    'is_active' => true,
                    'payload' => ['content' => $html, 'width' => 'normal'],
                ];
                $urutan++;
            }
        }

        foreach ([
            ['kolom' => 'cocok_untuk', 'judul' => 'Cocok untuk', 'gaya' => 'check'],
            ['kolom' => 'keunggulan', 'judul' => 'Keunggulan', 'gaya' => 'check'],
            ['kolom' => 'kebutuhan', 'judul' => 'Kebutuhan umum', 'gaya' => 'bullet'],
        ] as $konfig) {
            $butir = $this->{$konfig['kolom']};
            if (! is_array($butir) || $butir === []) {
                continue;
            }
            $blok[] = [
                'uid' => "list-{$this->id}-{$urutan}",
                'type' => 'list',
                'is_active' => true,
                'payload' => [
                    'title' => $konfig['judul'],
                    'description' => '',
                    'style' => $konfig['gaya'],
                    'items' => array_values($butir),
                ],
            ];
            $urutan++;
        }

        return $blok;
    }

    public function dataPublik(bool $sertakanIsi = false): array
    {
        $data = $this->only([
            'slug', 'judul', 'kategori', 'ringkasan', 'lokasi', 'format', 'lakon',
            'cocok_untuk', 'keunggulan', 'kebutuhan', 'ajakan', 'teks_alternatif', 'tautan',
        ]);

        return [
            ...$data,
            'tanggal' => $this->tanggal?->format('Y-m-d'),
            'foto' => $this->alamatFoto(),
            'isi' => $sertakanIsi ? $this->isi : null,
            'blok' => $sertakanIsi && $this->jenis === 'program' ? $this->blokTersusun(true) : null,
        ];
    }

    public function artikelPublik(): array
    {
        return [
            ...$this->only(['slug', 'judul', 'kategori', 'ringkasan', 'penulis', 'teks_alternatif']),
            'tanggal_terbit' => $this->tanggalTerbit(),
            'estimasi_baca' => $this->estimasiBaca(),
            'foto' => $this->alamatFoto(),
        ];
    }
}
