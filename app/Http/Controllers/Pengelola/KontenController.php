<?php

namespace App\Http\Controllers\Pengelola;

use App\Http\Controllers\Controller;
use App\Models\Konten;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class KontenController extends Controller
{
    public function index(Request $request, string $jenis): Response
    {
        $kueri = Konten::where('jenis', $jenis);
        $kata = $request->query('cari');
        $cari = is_string($kata) ? Str::limit(trim($kata), 100, '') : '';
        $pilihan = $request->query('status');
        $status = in_array($pilihan, ['draf', 'terbit'], true) ? $pilihan : '';

        $kueri->when($cari !== '', fn ($kueri) => $kueri->whereLike('judul', '%'.$cari.'%'))
            ->when($status !== '', fn ($kueri) => $kueri->where('status', $status));

        return Inertia::render('pengelola/daftar-konten', [
            'jenis' => $jenis,
            'judul' => config("sanggar.konten.{$jenis}"),
            'cari' => $cari,
            'status' => $status,
            'katalog' => $kueri->orderByDesc('updated_at')->orderByDesc('id')
                ->paginate(15, ['id', 'jenis', 'slug', 'judul', 'kategori', 'status', 'tanggal', 'lokasi', 'foto', 'penulis', 'diterbitkan_pada'])
                ->through(fn (Konten $item): array => [
                    'id' => $item->id,
                    'judul' => $item->judul,
                    'kategori' => $item->kategori,
                    'status' => $item->status,
                    'tanggal' => $item->tanggal?->format('Y-m-d'),
                    'lokasi' => $item->lokasi,
                    'foto' => $item->alamatFoto(),
                    'penulis' => $item->penulis,
                    'tanggal_terbit' => $item->tanggalTerbit(),
                ])
                ->appends(array_filter(['cari' => $cari, 'status' => $status], fn ($nilai) => $nilai !== '')),
        ]);
    }

    public function create(string $jenis): Response
    {
        return $this->formulir($jenis);
    }

    public function edit(string $jenis, int $konten): Response
    {
        return $this->formulir($jenis, $this->kueriKonten($jenis, $konten)->firstOrFail());
    }

    public function store(Request $request, string $jenis): RedirectResponse
    {
        $this->simpan($request, $jenis);

        return $this->kembali($jenis, 'Konten disimpan.');
    }

    public function update(Request $request, string $jenis, int $konten): RedirectResponse
    {
        $this->simpan($request, $jenis, $konten);

        return $this->kembali($jenis, 'Perubahan disimpan.');
    }

    public function destroy(string $jenis, int $konten): RedirectResponse
    {
        $foto = DB::transaction(function () use ($jenis, $konten): ?string {
            $data = $this->kueriKonten($jenis, $konten)->lockForUpdate()->firstOrFail();
            $data->delete();

            return $data->foto;
        });

        if ($foto) {
            Storage::disk('local')->delete($foto);
        }

        return $this->kembali($jenis, 'Konten dihapus.');
    }

    private function formulir(string $jenis, ?Konten $konten = null): Response
    {
        $data = $konten?->toArray();

        return Inertia::render('pengelola/formulir-konten', [
            'jenis' => $jenis,
            'judul' => config("sanggar.konten.{$jenis}"),
            'konten' => $data === null ? null : [
                ...Arr::except($data, ['foto', 'urutan', 'isi_berformat', 'diterbitkan_pada', 'created_at', 'updated_at']),
                'foto' => $konten->alamatFoto(),
                'tanggal_terbit' => $konten->tanggalTerbit(),
            ],
            'kategori' => Konten::where('jenis', $jenis)->whereNotNull('kategori')->distinct()->orderBy('kategori')->pluck('kategori'),
        ]);
    }

    private function simpan(Request $request, string $jenis, ?int $id = null): void
    {
        $draf = $request->input('status') !== 'terbit';
        $aturan = [
            'judul' => ['required', 'string', 'max:200'],
            'ringkasan' => [$jenis === 'wawasan' && ! $draf ? 'required' : 'nullable', 'string', 'max:1600'],
            'status' => ['required', Rule::in(['draf', 'terbit'])],
            ...($jenis === 'program' ? [] : ['kategori' => ['nullable', 'string', 'max:100']]),
        ];

        if (in_array($jenis, ['galeri', 'wawasan'], true)) {
            $aturan += [
                'berkas' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120', 'dimensions:max_width=8000,max_height=8000'],
                'teks_alternatif' => ['nullable', 'string', 'max:255'],
            ];
        }

        $aturan += match ($jenis) {
            'program' => [
                'isi' => [$draf ? 'nullable' : 'required', 'string', 'max:12000'],
                'cocok_untuk' => ['nullable', 'string', 'max:4000'],
                'keunggulan' => ['nullable', 'string', 'max:4000'],
                'kebutuhan' => ['nullable', 'string', 'max:4000'],
                'ajakan' => ['nullable', 'string', 'max:100'],
            ],
            'jadwal' => [
                'tanggal' => [$draf ? 'nullable' : 'required', 'date_format:Y-m-d', 'after_or_equal:1900-01-01', 'before_or_equal:2099-12-31'],
                'lokasi' => [$draf ? 'nullable' : 'required', 'string', 'max:255'],
                'format' => ['nullable', 'string', 'max:255'],
                'lakon' => ['nullable', 'string', 'max:255'],
            ],
            'galeri' => [],
            'video' => ['tautan' => [$draf ? 'nullable' : 'required', 'url:https', 'max:2048']],
            'wawasan' => [
                'isi' => ['nullable', 'string', 'max:40000'],
                'penulis' => ['nullable', 'string', 'max:120'],
                'hapus_foto' => ['sometimes', 'boolean'],
            ],
        };

        $data = $request->validate($aturan);
        foreach (['cocok_untuk', 'keunggulan', 'kebutuhan'] as $kolom) {
            if (array_key_exists($kolom, $data)) {
                $data[$kolom] = array_values(array_filter(
                    array_map('trim', preg_split('/\R/u', $data[$kolom] ?? '') ?: []),
                    fn (string $nilai) => $nilai !== '',
                ));
            }
        }

        $berkas = Arr::pull($data, 'berkas');
        $hapusFoto = (bool) Arr::pull($data, 'hapus_foto', false);
        $fotoBaru = $berkas?->store($jenis, 'local');

        if ($fotoBaru === false) {
            throw ValidationException::withMessages(['berkas' => 'Foto gagal disimpan. Coba unggah kembali.']);
        }

        try {
            $fotoLama = DB::transaction(function () use ($data, $jenis, $id, $fotoBaru, $hapusFoto): ?string {
                $konten = $id === null ? new Konten : $this->kueriKonten($jenis, $id)->lockForUpdate()->firstOrFail();
                $terbit = $data['status'] === 'terbit';

                if ($jenis === 'galeri' && $terbit && ! $fotoBaru && ! $konten->foto) {
                    throw ValidationException::withMessages(['berkas' => 'Unggah foto sebelum menerbitkan galeri.']);
                }

                if ($jenis === 'wawasan') {
                    $isi = array_key_exists('isi', $data) ? $data['isi'] : $konten->isi;
                    // Ringkasan lama tetap bisa diperbarui sebelum naskah lengkap tersedia.
                    $ringkasanLama = $konten->status === 'terbit' && blank($konten->isi);
                    if ($terbit && blank($isi) && ! $ringkasanLama) {
                        throw ValidationException::withMessages(['isi' => 'Tulis isi artikel sebelum menerbitkannya.']);
                    }
                    if ($isi !== $konten->isi) {
                        $konten->isi_berformat = true;
                    }
                }

                if ($terbit && $konten->status !== 'terbit' && $konten->diterbitkan_pada === null) {
                    $konten->diterbitkan_pada = now();
                }

                if ($id === null) {
                    $dasar = Str::slug($data['judul']) ?: 'konten';
                    $slug = Konten::where('jenis', $jenis)->where('slug', $dasar)->exists()
                        ? $dasar.'-'.Str::lower(Str::random(8))
                        : $dasar;
                    $konten->fill(['jenis' => $jenis, 'slug' => $slug]);
                }

                $fotoLama = $fotoBaru || $hapusFoto ? $konten->foto : null;
                $konten->fill($data);
                if ($fotoBaru || $hapusFoto) {
                    $konten->foto = $fotoBaru ?: null;
                }
                $konten->save();

                return $fotoLama;
            });
        } catch (\Throwable $galat) {
            if ($fotoBaru) {
                Storage::disk('local')->delete($fotoBaru);
            }

            throw $galat;
        }

        if ($fotoLama) {
            Storage::disk('local')->delete($fotoLama);
        }
    }

    private function kueriKonten(string $jenis, int $id): Builder
    {
        return Konten::where('jenis', $jenis)->whereKey($id);
    }

    private function kembali(string $jenis, string $pesan): RedirectResponse
    {
        return to_route('pengelola.konten.index', ['jenis' => $jenis])->with('pesan', $pesan);
    }
}
