<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <link rel="icon" href="{{ asset('aset/tanda-sanggar.svg') }}" type="image/svg+xml">
    @if (isset($seo))
        <meta property="og:site_name" content="{{ config('sanggar.nama') }}">
        <meta property="og:locale" content="id_ID">
        <meta name="twitter:card" content="summary_large_image">
    @endif
    @inertiaHead
    @unless ($__inertiaSsrResponse ?? null)
        @if (isset($seo))
            <title inertia>{{ $seo['judul'] }}</title>
            <meta inertia="deskripsi" name="description" content="{{ $seo['deskripsi'] }}">
            <link inertia="kanonis" rel="canonical" href="{{ $seo['kanonis'] }}">
            <meta inertia="og-judul" property="og:title" content="{{ $seo['judul'] }}">
            <meta inertia="og-deskripsi" property="og:description" content="{{ $seo['deskripsi'] }}">
            <meta inertia="og-url" property="og:url" content="{{ $seo['kanonis'] }}">
            <meta inertia="og-tipe" property="og:type" content="{{ $seo['tipe'] ?? 'website' }}">
            <meta inertia="og-gambar" property="og:image" content="{{ $seo['gambar'] }}">
            @if (! empty($seo['tanggal_terbit']))
                <meta inertia="tanggal-terbit" property="article:published_time" content="{{ $seo['tanggal_terbit'] }}">
            @endif
        @else
            <title inertia>Pengelola Sanggar Putra Satria Laras</title>
            <meta name="robots" content="noindex, nofollow">
        @endif
    @endunless
    @viteReactRefresh
    @vite('resources/js/aplikasi.tsx')
</head>
<body>
    @inertia
</body>
</html>
