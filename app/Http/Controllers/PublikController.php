<?php

namespace App\Http\Controllers;

use App\Models\Konten;
use App\Models\PengaturanSanggar;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class PublikController extends Controller
{
    public function beranda(): Response
    {
        return $this->tampilkan('beranda', 'beranda', [
            'program' => Konten::terbit()->where('jenis', 'program')->orderBy('id')->limit(4)
                ->get()->map(fn (Konten $konten) => $konten->dataPublik()),
            'agenda' => Konten::terbit()->where('jenis', 'jadwal')->where('tanggal', '>=', today()->toDateString())
                ->orderBy('tanggal')->orderBy('id')->limit(3)->get()->map(fn (Konten $konten) => $konten->dataPublik()),
            'arsip' => Konten::terbit()->where('jenis', 'jadwal')->where('tanggal', '<', today()->toDateString())
                ->orderByDesc('tanggal')->orderByDesc('id')->limit(3)->get()->map(fn (Konten $konten) => $konten->dataPublik()),
            'wawasan' => Konten::terbit()->where('jenis', 'wawasan')->publikasiTerbaru()->limit(3)
                ->get()->map(fn (Konten $konten) => $konten->artikelPublik()),
        ]);
    }

    public function profil(string $slug): Response
    {
        return $this->tampilkan('profil', $slug);
    }

    public function katalog(Request $request, string $jenis): Response
    {
        $kueri = Konten::terbit()->where('jenis', $jenis);
        $hariIni = today()->toDateString();
        $kategori = (clone $kueri)->whereNotNull('kategori')->distinct()->orderBy('kategori')->pluck('kategori');
        $pilihan = $request->query('kategori');
        $aktif = is_string($pilihan) && $kategori->containsStrict($pilihan) ? $pilihan : null;

        if ($aktif) {
            $kueri->where(function ($kueri) use ($aktif, $jenis): void {
                $kueri->where('kategori', $aktif);
                if ($jenis === 'jadwal') {
                    $kueri->orWhere('format', $aktif);
                }
            });
        }

        if ($jenis === 'jadwal') {
            $kueri->orderByRaw('CASE WHEN tanggal >= ? THEN 0 ELSE 1 END', [$hariIni])
                ->orderByRaw('CASE WHEN tanggal >= ? THEN tanggal END ASC', [$hariIni])
                ->orderByDesc('tanggal')->orderBy('id');
        } elseif ($jenis === 'program') {
            $kueri->orderBy('id');
        } else {
            $kueri->publikasiTerbaru();
        }

        $data = $kueri->paginate($jenis === 'program' ? 30 : 12)
            ->appends($aktif ? ['kategori' => $aktif] : [])
            ->through(fn (Konten $konten) => $konten->dataPublik($jenis === 'program'));

        return $this->tampilkan('katalog', $jenis, [
            'jenis' => $jenis,
            'katalog' => $data,
            'kategori' => $kategori,
            'kategori_aktif' => $aktif,
            'hari_ini' => $hariIni,
        ]);
    }

    public function program(string $slug): Response
    {
        $kueri = Konten::terbit()->where('jenis', 'program');
        $konten = (clone $kueri)->where('slug', $slug)->firstOrFail();
        $programLain = $kueri->whereKeyNot($konten->id)
            ->orderBy('id')->limit(3)->get()
            ->map(fn (Konten $item) => $item->dataPublik());

        return $this->tampilkan('program', 'program', [
            'program' => $konten->dataPublik(true),
            'program_lain' => $programLain,
        ], $konten->judul, $konten->ringkasan, '/program/'.$konten->slug, [
            'gambar' => $konten->foto ? route('program.foto', ['slug' => $konten->slug]) : null,
        ]);
    }

    public function daftarWawasan(Request $request): Response
    {
        $kueri = Konten::terbit()->where('jenis', 'wawasan');
        $kategori = (clone $kueri)->whereNotNull('kategori')->distinct()->orderBy('kategori')->pluck('kategori');
        $pilihan = $request->query('kategori');
        $aktif = is_string($pilihan) && $kategori->containsStrict($pilihan) ? $pilihan : null;
        $kata = $request->query('cari');
        $cari = is_string($kata) ? Str::limit(trim($kata), 100, '') : '';

        $katalog = $kueri->when($aktif, fn ($kueri) => $kueri->where('kategori', $aktif))
            ->when($cari !== '', fn ($kueri) => $kueri->where(function ($kueri) use ($cari): void {
                $kueri->whereLike('judul', '%'.$cari.'%')->orWhereLike('ringkasan', '%'.$cari.'%');
            }))
            ->publikasiTerbaru()->paginate(10)
            ->appends(array_filter(['kategori' => $aktif, 'cari' => $cari], fn ($nilai) => filled($nilai)))
            ->through(fn (Konten $konten) => $konten->artikelPublik());

        return $this->tampilkan('daftar-wawasan', 'wawasan', [
            'katalog' => $katalog,
            'kategori' => $kategori,
            'kategori_aktif' => $aktif,
            'cari' => $cari,
        ]);
    }

    public function wawasan(string $slug): Response
    {
        $kueri = Konten::terbit()->where('jenis', 'wawasan');
        $konten = (clone $kueri)->where('slug', $slug)->firstOrFail();
        $isiHtml = $konten->isiArtikelHtml();
        $terkait = $kueri->whereKeyNot($konten->id)
            ->orderByRaw('CASE WHEN kategori = ? THEN 0 ELSE 1 END', [$konten->kategori])
            ->publikasiTerbaru()->limit(3)->get()->map(fn (Konten $artikel) => $artikel->artikelPublik());

        return $this->tampilkan('wawasan', 'wawasan', [
            'artikel' => [
                ...$konten->artikelPublik(),
                'isi' => $isiHtml === null ? $konten->isi : null,
                'isi_html' => $isiHtml,
            ],
            'terkait' => $terkait,
        ], $konten->judul, $konten->ringkasan, '/wawasan/'.$konten->slug, [
            'tipe' => 'article',
            'gambar' => $konten->foto ? route('wawasan.foto', ['slug' => $konten->slug]) : null,
            'tanggal_terbit' => $konten->diterbitkan_pada?->toIso8601String() ?? $konten->tanggalTerbit(),
        ]);
    }

    public function kontak(): Response
    {
        return $this->tampilkan('kontak', 'kontak');
    }

    public function foto(Request $request, string $slug): StreamedResponse
    {
        return $this->kirimFoto($request, 'galeri', $slug);
    }

    public function fotoWawasan(Request $request, string $slug): StreamedResponse
    {
        return $this->kirimFoto($request, 'wawasan', $slug);
    }

    public function fotoProgram(Request $request, string $slug): StreamedResponse
    {
        return $this->kirimFoto($request, 'program', $slug);
    }

    public function mediaSisipan(string $berkas): StreamedResponse
    {
        abort_unless(preg_match('/^[A-Za-z0-9._-]+$/', $berkas) === 1, 404);

        $jalur = "sisipan/{$berkas}";
        $penyimpanan = Storage::disk('local');
        abort_unless($penyimpanan->exists($jalur), 404);

        return $penyimpanan->response($jalur, headers: [
            'Cache-Control' => 'public, max-age=31536000, immutable',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }

    private function kirimFoto(Request $request, string $jenis, string $slug): StreamedResponse
    {
        $foto = Konten::where('jenis', $jenis)->where('slug', $slug)
            ->when(! $request->user(), fn ($kueri) => $kueri->terbit())
            ->value('foto');
        $penyimpanan = Storage::disk('local');

        abort_unless($foto && $penyimpanan->exists($foto), 404);

        return $penyimpanan->response($foto, headers: [
            'Cache-Control' => 'private, no-store',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }

    public function sitemap(): HttpResponse
    {
        $jalur = collect(array_keys(config('sanggar.halaman')))
            ->map(fn (string $slug) => $slug === 'beranda' ? '/' : '/'.$slug)
            ->concat(Konten::terbit()->where('jenis', 'program')
                ->orderBy('id')->pluck('slug')->map(fn (string $slug) => '/program/'.$slug))
            ->concat(Konten::terbit()->where('jenis', 'wawasan')
                ->orderBy('id')->pluck('slug')->map(fn (string $slug) => '/wawasan/'.$slug));

        return response()->view('sitemap', ['alamat' => $jalur->map(fn (string $path) => url($path))])
            ->header('Content-Type', 'application/xml; charset=UTF-8');
    }

    private function tampilkan(
        string $komponen,
        string $slug,
        array $properti = [],
        ?string $judul = null,
        ?string $deskripsi = null,
        ?string $jalur = null,
        array $metadata = [],
    ): Response {
        $nama = config('sanggar.nama');
        $seo = [
            'judul' => ($judul ?? ($slug === 'beranda' ? $nama : config("sanggar.halaman.{$slug}").' | '.$nama)),
            'deskripsi' => $deskripsi ?? config("sanggar.deskripsi.{$slug}") ?? config('sanggar.deskripsi.beranda'),
            'kanonis' => url($jalur ?? ($slug === 'beranda' ? '/' : '/'.$slug)),
            ...$metadata,
        ];
        $seo['gambar'] ??= asset('aset/sampul-sanggar.png');

        if ($judul !== null) {
            $seo['judul'] .= ' | '.$nama;
        }

        return Inertia::render('publik/'.$komponen, [
            'slug' => $slug,
            'sanggar' => ['nama' => $nama, ...PengaturanSanggar::findOrFail(1)->informasi],
            'seo' => $seo,
            ...$properti,
        ])->withViewData(['seo' => $seo]);
    }
}
