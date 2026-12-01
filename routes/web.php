<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\PasswordController;
use App\Http\Controllers\Pengelola\BerandaController;
use App\Http\Controllers\Pengelola\HalamanController;
use App\Http\Controllers\Pengelola\KontenController;
use App\Http\Controllers\Pengelola\PengaturanController;
use App\Http\Controllers\PublikController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [PublikController::class, 'beranda'])->name('beranda');
Route::get('/kontak', [PublikController::class, 'kontak'])->name('kontak');
Route::get('/media/galeri/{slug}', [PublikController::class, 'foto'])->name('galeri.foto');
Route::get('/wawasan/{slug}', [PublikController::class, 'wawasan'])->name('wawasan.baca');
Route::get('/sitemap.xml', [PublikController::class, 'sitemap'])->name('sitemap');
Route::get('/robots.txt', fn () => response(
    "User-agent: *\nDisallow: /pengelola\nDisallow: /masuk\nSitemap: ".route('sitemap')."\n",
)->header('Content-Type', 'text/plain; charset=UTF-8'))->name('robots');

Route::get('/{slug}', [PublikController::class, 'profil'])
    ->whereIn('slug', ['tentang', 'ki-haryo', 'wayang-santri'])->name('publik.profil');
Route::get('/{jenis}', [PublikController::class, 'katalog'])
    ->whereIn('jenis', array_keys(config('sanggar.konten')))->name('publik.katalog');

Route::middleware('guest')->group(function (): void {
    Route::get('/masuk', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/masuk', [AuthenticatedSessionController::class, 'store']);
});

Route::middleware(['auth', 'auth.session'])->prefix('pengelola')->name('pengelola.')->group(function (): void {
    Route::get('/', BerandaController::class)->name('beranda');
    Route::post('/keluar', [AuthenticatedSessionController::class, 'destroy'])->name('keluar');
    Route::get('/akun', fn () => Inertia::render('pengelola/akun'))->name('akun');
    Route::put('/akun', [PasswordController::class, 'update'])->name('akun.perbarui');

    Route::get('/halaman', [HalamanController::class, 'index'])->name('halaman.index');
    Route::get('/halaman/{halaman:slug}', [HalamanController::class, 'edit'])->name('halaman.ubah');
    Route::put('/halaman/{halaman:slug}', [HalamanController::class, 'update'])->name('halaman.perbarui');
    Route::get('/pengaturan', [PengaturanController::class, 'edit'])->name('pengaturan.ubah');
    Route::put('/pengaturan', [PengaturanController::class, 'update'])->name('pengaturan.perbarui');

    Route::group([
        'prefix' => '{jenis}',
        'as' => 'konten.',
        'where' => ['jenis' => implode('|', array_keys(config('sanggar.konten'))), 'konten' => '[0-9]+'],
    ], function (): void {
        Route::get('/', [KontenController::class, 'index'])->name('index');
        Route::get('/tambah', [KontenController::class, 'create'])->name('tambah');
        Route::post('/', [KontenController::class, 'store'])->name('simpan');
        Route::get('/{konten}/ubah', [KontenController::class, 'edit'])->name('ubah');
        Route::put('/{konten}', [KontenController::class, 'update'])->name('perbarui');
        Route::delete('/{konten}', [KontenController::class, 'destroy'])->name('hapus');
    });
});
