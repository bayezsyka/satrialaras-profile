<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'pesan' => fn () => $request->session()->get('pesan'),
            'pengelola' => fn () => $request->is('pengelola', 'pengelola/*')
                ? $request->user()?->only(['nama', 'username', 'email'])
                : null,
        ];
    }
}
