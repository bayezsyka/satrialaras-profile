<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('halaman', function (Blueprint $tabel): void {
            $tabel->id();
            $tabel->string('slug')->unique();
            $tabel->string('judul');
            $tabel->text('pengantar')->nullable();
            $tabel->json('bagian');
            $tabel->timestamps();
        });

        Schema::create('pengaturan_sanggar', function (Blueprint $tabel): void {
            $tabel->id();
            $tabel->json('informasi');
            $tabel->timestamps();
        });

        Schema::create('konten', function (Blueprint $tabel): void {
            $tabel->id();
            $tabel->string('jenis', 24);
            $tabel->string('slug', 220);
            $tabel->string('judul', 200);
            $tabel->string('kategori', 100)->nullable();
            $tabel->text('ringkasan')->nullable();
            $tabel->longText('isi')->nullable();
            $tabel->date('tanggal')->nullable();
            $tabel->string('lokasi')->nullable();
            $tabel->string('format')->nullable();
            $tabel->string('lakon')->nullable();
            $tabel->json('cocok_untuk')->nullable();
            $tabel->json('keunggulan')->nullable();
            $tabel->json('kebutuhan')->nullable();
            $tabel->string('ajakan', 100)->nullable();
            $tabel->string('foto')->nullable();
            $tabel->string('teks_alternatif')->nullable();
            $tabel->string('tautan', 2048)->nullable();
            $tabel->string('status', 16)->default('draf');
            $tabel->unsignedInteger('urutan')->default(0);
            $tabel->timestamps();
            $tabel->unique(['jenis', 'slug']);
            $tabel->index(['jenis', 'status', 'urutan']);
            $tabel->index(['jenis', 'status', 'tanggal']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('konten');
        Schema::dropIfExists('pengaturan_sanggar');
        Schema::dropIfExists('halaman');
    }
};
