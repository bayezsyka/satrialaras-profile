<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::dropIfExists('halaman');
    }

    public function down(): void
    {
        // Halaman profil dikelola sebagai konten statis di frontend.
    }
};
