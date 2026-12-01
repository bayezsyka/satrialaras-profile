<?php

namespace App\Http\Controllers\Pengelola;

use App\Http\Controllers\Controller;
use App\Models\PengaturanSanggar;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PengaturanController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('pengelola/pengaturan', [
            'informasi' => PengaturanSanggar::findOrFail(1)->informasi,
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'semboyan' => ['required', 'string', 'max:200'],
            'alamat' => ['required', 'string', 'max:500'],
            'desa' => ['required', 'string', 'max:100'],
            'kecamatan' => ['required', 'string', 'max:100'],
            'kabupaten' => ['required', 'string', 'max:100'],
            'narahubung' => ['required', 'string', 'max:120'],
            'nomor_whatsapp' => ['required', 'regex:/^[1-9][0-9]{7,14}$/'],
            'tampilan_whatsapp' => ['required', 'string', 'max:35'],
            'email' => ['required', 'email', 'max:254'],
            'instagram' => ['nullable', 'string', 'max:120', 'required_with:tautan_instagram'],
            'tautan_instagram' => ['nullable', 'url:https', 'max:2048'],
            'twitter' => ['nullable', 'string', 'max:120', 'required_with:tautan_twitter'],
            'tautan_twitter' => ['nullable', 'url:https', 'max:2048'],
            'facebook' => ['nullable', 'string', 'max:120', 'required_with:tautan_facebook'],
            'tautan_facebook' => ['nullable', 'url:https', 'max:2048'],
            'keperluan' => ['nullable', 'string', 'max:2000'],
        ], [
            'nomor_whatsapp.regex' => 'Gunakan kode negara di awal dan tulis nomor tanpa tanda tambah atau spasi.',
        ]);

        $data['keperluan'] = array_values(array_filter(
            array_map('trim', preg_split('/\R/u', $data['keperluan'] ?? '') ?: []),
            fn (string $nilai) => $nilai !== '',
        ));

        PengaturanSanggar::findOrFail(1)->update(['informasi' => $data]);

        return back()->with('pesan', 'Informasi sanggar diperbarui.');
    }
}
