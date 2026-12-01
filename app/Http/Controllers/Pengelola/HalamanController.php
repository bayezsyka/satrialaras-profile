<?php

namespace App\Http\Controllers\Pengelola;

use App\Http\Controllers\Controller;
use App\Models\Halaman;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class HalamanController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('pengelola/daftar-halaman', [
            'halaman' => Halaman::all(['slug', 'judul'])->keyBy('slug'),
            'menu' => config('sanggar.halaman'),
        ]);
    }

    public function edit(Halaman $halaman): Response
    {
        return Inertia::render('pengelola/formulir-halaman', [
            'halaman' => $halaman->only(['slug', 'judul', 'pengantar', 'bagian']),
            'label' => config("sanggar.halaman.{$halaman->slug}"),
        ]);
    }

    public function update(Request $request, Halaman $halaman): RedirectResponse
    {
        $data = $request->validate([
            'judul' => ['required', 'string', 'max:200'],
            'pengantar' => ['nullable', 'string', 'max:1600'],
            'bagian' => ['present', 'array', 'max:20'],
            'bagian.*' => ['required', 'array:judul,jenis,entri'],
            'bagian.*.judul' => ['required', 'string', 'max:200'],
            'bagian.*.jenis' => ['required', Rule::in(['narasi', 'daftar', 'entri', 'linimasa'])],
            'bagian.*.entri' => ['required', 'array', 'max:30'],
            'bagian.*.entri.*' => ['required', 'array:judul,waktu,teks,butir'],
            'bagian.*.entri.*.judul' => ['nullable', 'string', 'max:200'],
            'bagian.*.entri.*.waktu' => ['nullable', 'string', 'max:100'],
            'bagian.*.entri.*.teks' => ['nullable', 'string', 'max:4000'],
            'bagian.*.entri.*.butir' => ['nullable', 'array', 'max:30'],
            'bagian.*.entri.*.butir.*' => ['nullable', 'string', 'max:300'],
        ], [
            'bagian.required' => 'Setiap bagian harus memiliki isi.',
            'bagian.*.entri.required' => 'Tambahkan isi pada bagian ini.',
        ], [
            'bagian.*.judul' => 'judul bagian',
            'bagian.*.entri.*.judul' => 'judul entri',
            'bagian.*.entri.*.waktu' => 'periode',
            'bagian.*.entri.*.teks' => 'teks entri',
            'bagian.*.entri.*.butir.*' => 'butir daftar',
        ]);

        $galat = [];
        foreach ($data['bagian'] as $indeks => $bagian) {
            $kolom = in_array($bagian['jenis'], ['narasi', 'daftar'], true) ? 'teks' : 'judul';
            foreach ($bagian['entri'] as $urutan => $entri) {
                if (blank($entri[$kolom] ?? null)) {
                    $galat["bagian.{$indeks}.entri.{$urutan}.{$kolom}"] = "Isi {$kolom} entri.";
                }
            }
        }

        if ($galat !== []) {
            throw ValidationException::withMessages($galat);
        }

        $halaman->update($data);

        return back()->with('pesan', 'Halaman diperbarui.');
    }
}
