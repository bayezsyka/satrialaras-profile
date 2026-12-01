<?php

namespace App\Http\Controllers\Pengelola;

use App\Http\Controllers\Controller;
use App\Models\Konten;
use Inertia\Inertia;
use Inertia\Response;

class BerandaController extends Controller
{
    public function __invoke(): Response
    {
        $jumlah = Konten::query()->selectRaw('jenis, status, COUNT(*) as jumlah')
            ->groupBy('jenis', 'status')->get()->groupBy('jenis');

        return Inertia::render('pengelola/beranda', [
            'ringkasan' => collect(config('sanggar.konten'))->map(function ($label, $jenis) use ($jumlah): array {
                $status = $jumlah->get($jenis, collect())->pluck('jumlah', 'status');

                return ['jenis' => $jenis, 'label' => $label, 'terbit' => (int) $status->get('terbit', 0), 'draf' => (int) $status->get('draf', 0)];
            })->values(),
        ]);
    }
}
