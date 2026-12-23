<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->string('username', 60)->nullable()->after('nama');
        });

        $pengguna = DB::table('users')->orderBy('id')->get(['id', 'email', 'username']);
        $terpakai = [];

        foreach ($pengguna as $akun) {
            $dasar = Str::slug(Str::before((string) $akun->email, '@')) ?: 'pengelola';
            $dasar = Str::limit($dasar, 50, '');
            $kandidat = $dasar;
            $urutan = 1;

            while (in_array($kandidat, $terpakai, true)
                || DB::table('users')->where('username', $kandidat)->where('id', '!=', $akun->id)->exists()) {
                $kandidat = "{$dasar}-{$urutan}";
                $urutan++;
            }

            $terpakai[] = $kandidat;

            if (blank($akun->username)) {
                DB::table('users')->where('id', $akun->id)->update(['username' => $kandidat]);
            }
        }

        Schema::table('users', function (Blueprint $table): void {
            $table->string('username', 60)->nullable(false)->unique()->change();
            $table->string('email')->nullable()->change();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->dropUnique(['username']);
            $table->dropColumn('username');
        });
    }
};
