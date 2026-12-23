<?php

namespace App\Http\Controllers\Pengelola;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MediaController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'berkas' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120', 'dimensions:max_width=8000,max_height=8000'],
        ]);

        $jalur = $request->file('berkas')->store('sisipan', 'local');

        if ($jalur === false) {
            return response()->json([
                'message' => 'Foto gagal disimpan. Coba unggah kembali.',
            ], 422);
        }

        return response()->json([
            'url' => route('media.sisipan', ['berkas' => basename($jalur)], absolute: false),
            'path' => $jalur,
        ]);
    }
}
