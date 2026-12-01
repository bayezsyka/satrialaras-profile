<?php

namespace App\Http\Controllers;

use App\Models\Halaman;
use App\Models\Konten;
use App\Models\PengaturanSanggar;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class PublikController extends Controller
{
    public function beranda(): Response
    {
        $halaman = $this->halaman('beranda');

        return $this->tampilkan('beranda', $halaman, [
            'layanan' => Konten::terbit()->where('jenis', 'layanan')->orderBy('urutan')->orderBy('id')->limit(4)
                ->get()->map(fn (Konten $konten) => $konten->dataPublik()),
            'agenda' => Konten::terbit()->where('jenis', 'jadwal')->where('tanggal', '>=', today()->toDateString())
                ->orderBy('tanggal')->orderBy('id')->limit(3)->get()->map(fn (Konten $konten) => $konten->dataPublik()),
            'arsip' => Konten::terbit()->where('jenis', 'jadwal')->where('tanggal', '<', today()->toDateString())
                ->orderByDesc('tanggal')->orderByDesc('id')->limit(3)->get()->map(fn (Konten $konten) => $konten->dataPublik()),
            'wawasan' => Konten::terbit()->where('jenis', 'wawasan')->orderBy('urutan')->orderBy('id')->limit(3)
                ->get()->map(fn (Konten $konten) => $konten->dataPublik()),
        ]);
    }

    public function profil(string $slug): Response
    {
        return $this->tampilkan('profil', $this->halaman($slug));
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
                ->orderByDesc('tanggal');
        } else {
            $kueri->orderBy('urutan');
        }

        $data = $kueri->orderBy('id')->paginate($jenis === 'layanan' ? 30 : 12)
            ->appends($aktif ? ['kategori' => $aktif] : [])
            ->through(fn (Konten $konten) => $konten->dataPublik($jenis === 'layanan'));

        return $this->tampilkan('katalog', $this->halaman($jenis), [
            'jenis' => $jenis,
            'katalog' => $data,
            'kategori' => $kategori,
            'kategori_aktif' => $aktif,
            'hari_ini' => $hariIni,
        ]);
    }

    public function wawasan(string $slug): Response
    {
        $konten = Konten::terbit()->where('jenis', 'wawasan')->where('slug', $slug)->whereNotNull('isi')->firstOrFail();
        $halaman = $this->halaman('wawasan');

        return $this->tampilkan('wawasan', $halaman, [
            'artikel' => $konten->dataPublik(true),
        ], $konten->judul, $konten->ringkasan, '/wawasan/'.$konten->slug);
    }

    public function kontak(): Response
    {
        return $this->tampilkan('kontak', $this->halaman('kontak'));
    }

    public function foto(Request $request, string $slug): StreamedResponse
    {
        $foto = Konten::where('jenis', 'galeri')->where('slug', $slug)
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
            ->concat(Konten::terbit()->where('jenis', 'wawasan')->whereNotNull('isi')
                ->orderBy('id')->pluck('slug')->map(fn (string $slug) => '/wawasan/'.$slug));

        return response()->view('sitemap', ['alamat' => $jalur->map(fn (string $path) => url($path))])
            ->header('Content-Type', 'application/xml; charset=UTF-8');
    }

    private function halaman(string $slug): Halaman
    {
        return Halaman::where('slug', $slug)->firstOrFail();
    }

    private function tampilkan(
        string $komponen,
        Halaman $halaman,
        array $properti = [],
        ?string $judul = null,
        ?string $deskripsi = null,
        ?string $jalur = null,
    ): Response {
        $nama = config('sanggar.nama');
        $slug = $halaman->slug;
        $seo = [
            'judul' => ($judul ?? ($slug === 'beranda' ? $nama : config("sanggar.halaman.{$slug}").' | '.$nama)),
            'deskripsi' => $deskripsi ?? $halaman->pengantar ?? config("sanggar.deskripsi.{$slug}"),
            'kanonis' => url($jalur ?? ($slug === 'beranda' ? '/' : '/'.$slug)),
        ];

        if ($judul !== null) {
            $seo['judul'] .= ' | '.$nama;
        }

        return Inertia::render('publik/'.$komponen, [
            'halaman' => $halaman->only(['slug', 'judul', 'pengantar', 'bagian']),
            'sanggar' => ['nama' => $nama, ...PengaturanSanggar::findOrFail(1)->informasi],
            'seo' => $seo,
            ...$properti,
        ])->withViewData(['seo' => $seo]);
    }
}
