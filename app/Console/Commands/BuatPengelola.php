<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

class BuatPengelola extends Command
{
    protected $signature = 'sanggar:buat-pengelola {email? : Alamat surel pengelola} {--atur-ulang : Atur ulang kata sandi akun yang sudah ada}';

    protected $description = 'Buat akun pengelola situs Sanggar Putra Satria Laras';

    public function handle(): int
    {
        if (! $this->input->isInteractive()) {
            $this->error('Jalankan perintah ini dari terminal interaktif.');

            return self::FAILURE;
        }

        $email = Str::lower(trim((string) ($this->argument('email') ?? $this->ask('Alamat surel'))));
        $aturUlang = $this->option('atur-ulang');
        $aturan = $aturUlang ? Rule::exists('users', 'email') : Rule::unique('users', 'email');

        $validasi = Validator::make(['email' => $email], ['email' => ['required', 'email', 'max:254', $aturan]]);
        if ($validasi->fails()) {
            $this->error($validasi->errors()->first());

            return self::FAILURE;
        }

        $data = [
            'nama' => $aturUlang ? null : trim((string) $this->ask('Nama pengelola')),
            'password' => $this->secret('Kata sandi baru (minimal 12 karakter)'),
            'password_confirmation' => $this->secret('Ulangi kata sandi'),
        ];

        $validasi = Validator::make($data, [
            'nama' => [$aturUlang ? 'nullable' : 'required', 'string', 'max:120'],
            'password' => ['required', 'confirmed', 'max:72', Password::defaults()],
        ]);

        if ($validasi->fails()) {
            foreach ($validasi->errors()->all() as $pesan) {
                $this->error($pesan);
            }

            return self::FAILURE;
        }

        if ($aturUlang) {
            DB::transaction(function () use ($email, $data): void {
                $akun = User::where('email', $email)->lockForUpdate()->firstOrFail();
                $akun->forceFill(['password' => $data['password'], 'remember_token' => null])->save();
                if (config('session.driver') === 'database') {
                    DB::connection(config('session.connection'))->table(config('session.table'))
                        ->where('user_id', $akun->id)->delete();
                }
            });
        } else {
            User::create(['nama' => $data['nama'], 'email' => $email, 'password' => $data['password']]);
        }

        $this->info($aturUlang ? 'Kata sandi diperbarui.' : 'Akun pengelola dibuat. Masuk melalui /masuk.');

        return self::SUCCESS;
    }
}
