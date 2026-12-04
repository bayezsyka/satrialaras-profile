<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('konten', function (Blueprint $tabel): void {
            $tabel->string('penulis', 120)->nullable();
            $tabel->boolean('isi_berformat')->default(false);
            $tabel->timestamp('diterbitkan_pada')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('konten', function (Blueprint $tabel): void {
            $tabel->dropColumn(['penulis', 'isi_berformat', 'diterbitkan_pada']);
        });
    }
};
