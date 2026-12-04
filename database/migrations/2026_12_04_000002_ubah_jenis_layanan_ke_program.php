<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::transaction(function (): void {
            DB::table('konten')
                ->where('jenis', 'layanan')
                ->update(['jenis' => 'program']);

            DB::table('konten')
                ->where('jenis', 'program')
                ->where('ajakan', 'Tanyakan layanan ini')
                ->update(['ajakan' => 'Diskusikan program ini']);
        });
    }

    public function down(): void
    {
        DB::transaction(function (): void {
            DB::table('konten')
                ->where('jenis', 'program')
                ->where('ajakan', 'Diskusikan program ini')
                ->update(['ajakan' => 'Tanyakan layanan ini']);

            DB::table('konten')
                ->where('jenis', 'program')
                ->update(['jenis' => 'layanan']);
        });
    }
};
