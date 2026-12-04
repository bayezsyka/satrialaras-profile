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

        $hariIni = today()->toDateString();
        $labelJenis = config('sanggar.konten');

        $agendaMendatang = Konten::query()
            ->where('jenis', 'jadwal')
            ->where('tanggal', '>=', $hariIni)
            ->orderBy('tanggal')
            ->orderBy('id')
            ->limit(5)
            ->get(['id', 'judul', 'tanggal', 'lokasi', 'status'])
            ->map(fn (Konten $item): array => [
                'id' => $item->id,
                'judul' => $item->judul,
                'tanggal' => $item->tanggal?->format('Y-m-d'),
                'lokasi' => $item->lokasi,
                'status' => $item->status,
            ]);

        $pembaruanTerakhir = Konten::query()
            ->orderByDesc('updated_at')
            ->orderByDesc('id')
            ->limit(6)
            ->get(['id', 'jenis', 'judul', 'status', 'updated_at'])
            ->map(fn (Konten $item): array => [
                'id' => $item->id,
                'jenis' => $item->jenis,
                'label_jenis' => $labelJenis[$item->jenis] ?? $item->jenis,
                'judul' => $item->judul,
                'status' => $item->status,
                'diperbarui' => $item->updated_at?->toIso8601String(),
            ]);

        return Inertia::render('pengelola/beranda', [
            'ringkasan' => collect($labelJenis)->map(function ($label, $jenis) use ($jumlah): array {
                $status = $jumlah->get($jenis, collect())->pluck('jumlah', 'status');

                return [
                    'jenis' => $jenis,
                    'label' => $label,
                    'terbit' => (int) $status->get('terbit', 0),
                    'draf' => (int) $status->get('draf', 0),
                ];
            })->values(),
            'agenda_mendatang' => $agendaMendatang,
            'pembaruan_terakhir' => $pembaruanTerakhir,
        ]);
    }
}
