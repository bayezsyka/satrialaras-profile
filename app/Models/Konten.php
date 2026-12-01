<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Konten extends Model
{
    protected $table = 'konten';

    protected $fillable = [
        'jenis', 'slug', 'judul', 'kategori', 'ringkasan', 'isi', 'tanggal', 'lokasi', 'format',
        'lakon', 'cocok_untuk', 'keunggulan', 'kebutuhan', 'ajakan', 'foto', 'teks_alternatif',
        'tautan', 'status', 'urutan',
    ];

    protected function casts(): array
    {
        return [
            'tanggal' => 'date:Y-m-d',
            'cocok_untuk' => 'array',
            'keunggulan' => 'array',
            'kebutuhan' => 'array',
            'urutan' => 'integer',
        ];
    }

    #[Scope]
    protected function terbit(Builder $kueri): void
    {
        $kueri->where('status', 'terbit');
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
            'foto' => $this->foto ? route('galeri.foto', ['slug' => $this->slug], absolute: false) : null,
            'punya_isi' => filled($this->isi),
            'isi' => $sertakanIsi ? $this->isi : null,
        ];
    }
}
