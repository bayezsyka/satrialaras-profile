<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Konten extends Model
{
    protected $table = 'konten';

    protected $fillable = [
        'jenis', 'slug', 'judul', 'kategori', 'ringkasan', 'isi', 'tanggal', 'lokasi', 'format',
        'lakon', 'cocok_untuk', 'keunggulan', 'kebutuhan', 'ajakan', 'foto', 'teks_alternatif',
        'tautan', 'status', 'penulis',
    ];

    protected function casts(): array
    {
        return [
            'tanggal' => 'date:Y-m-d',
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
        if (! $this->foto || ! in_array($this->jenis, ['galeri', 'wawasan'], true)) {
            return null;
        }

        $rute = $this->jenis === 'wawasan' ? 'wawasan.foto' : 'galeri.foto';

        return route($rute, ['slug' => $this->slug], absolute: false);
    }

    public function tanggalTerbit(): ?string
    {
        return ($this->diterbitkan_pada ?? ($this->jenis === 'wawasan' ? $this->tanggal : null))?->format('Y-m-d');
    }

    public function isiArtikelHtml(): ?string
    {
        return $this->isi_berformat && filled($this->isi)
            ? Str::markdown($this->isi, ['html_input' => 'strip', 'allow_unsafe_links' => false, 'max_nesting_level' => 12])
            : null;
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
        ];
    }

    public function artikelPublik(): array
    {
        return [
            ...$this->only(['slug', 'judul', 'kategori', 'ringkasan', 'penulis', 'teks_alternatif']),
            'tanggal_terbit' => $this->tanggalTerbit(),
            'foto' => $this->alamatFoto(),
        ];
    }
}
