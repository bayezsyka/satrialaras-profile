<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class BuatPengelola extends Command
{
    protected $signature = 'sanggar:buat-pengelola {username? : Username pengelola} {--email= : Alamat surel pengelola (opsional)} {--atur-ulang : Atur ulang kata sandi akun yang sudah ada}';

    protected $description = 'Buat akun pengelola situs Sanggar Putra Satria Laras';

    public function handle(): int
    {
        if (! $this->input->isInteractive()) {
            $this->error('Jalankan perintah ini dari terminal interaktif.');

            return self::FAILURE;
        }

        $username = Str::lower(trim((string) ($this->argument('username') ?? $this->ask('Username'))));
        $emailOption = $this->option('email');
        $email = is_string($emailOption) && trim($emailOption) !== '' ? Str::lower(trim($emailOption)) : null;
        $aturUlang = $this->option('atur-ulang');
        $aturan = $aturUlang ? Rule::exists('users', 'username') : Rule::unique('users', 'username');

        $aturanValidasi = [
            'username' => ['required', 'string', 'min:3', 'max:60', 'regex:/^[a-z0-9._-]+$/', $aturan],
        ];
        if (! $aturUlang && $email !== null) {
            $aturanValidasi['email'] = ['email', 'max:254', Rule::unique('users', 'email')];
        }

        $validasi = Validator::make(['username' => $username, 'email' => $email], $aturanValidasi);
        if ($validasi->fails()) {
            $this->error($validasi->errors()->first());

            return self::FAILURE;
        }

        $data = [
            'nama' => $aturUlang ? null : trim((string) $this->ask('Nama pengelola')),
            'password' => $this->secret('Kata sandi baru (minimal 8 karakter)'),
            'password_confirmation' => $this->secret('Ulangi kata sandi'),
        ];

        $validasi = Validator::make($data, [
            'nama' => [$aturUlang ? 'nullable' : 'required', 'string', 'max:120'],
            'password' => ['required', 'confirmed', 'min:8', 'max:72'],
        ]);

        if ($validasi->fails()) {
            foreach ($validasi->errors()->all() as $pesan) {
                $this->error($pesan);
            }

            return self::FAILURE;
        }

        if ($aturUlang) {
            DB::transaction(function () use ($username, $data): void {
                $akun = User::where('username', $username)->lockForUpdate()->firstOrFail();
                $akun->forceFill(['password' => $data['password'], 'remember_token' => null])->save();
                if (config('session.driver') === 'database') {
                    DB::connection(config('session.connection'))->table(config('session.table'))
                        ->where('user_id', $akun->id)->delete();
                }
            });
        } else {
            User::create([
                'nama' => $data['nama'],
                'username' => $username,
                'email' => $email,
                'password' => $data['password'],
            ]);
        }

        $this->info($aturUlang ? 'Kata sandi diperbarui.' : 'Akun pengelola dibuat. Masuk melalui /masuk.');

        return self::SUCCESS;
    }
}
