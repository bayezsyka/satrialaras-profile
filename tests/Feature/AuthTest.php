<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
    }

    public function test_halaman_masuk_dapat_diakses(): void
    {
        $response = $this->get('/masuk');

        $response->assertOk();
    }

    public function test_seeder_tidak_membuat_akun_bawaan_permanen(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->assertDatabaseCount('users', 0);
    }

    public function test_perintah_buat_pengelola_membuat_akun_dengan_username_dan_dapat_masuk(): void
    {
        $this->artisan('sanggar:buat-pengelola', ['username' => 'admin'])
            ->expectsQuestion('Nama pengelola', 'Administrator')
            ->expectsQuestion('Kata sandi baru (minimal 8 karakter)', 'password')
            ->expectsQuestion('Ulangi kata sandi', 'password')
            ->assertSuccessful();

        $admin = User::where('username', 'admin')->first();
        $this->assertNotNull($admin);
        $this->assertNull($admin->email);

        $response = $this->post('/masuk', [
            'username' => 'admin',
            'password' => 'password',
        ]);

        $this->assertAuthenticatedAs($admin);
        $response->assertRedirect(route('pengelola.beranda', absolute: false));

        $this->get('/pengelola')->assertOk();
    }

    public function test_pengguna_dapat_masuk_menggunakan_username_tidak_peka_huruf_besar(): void
    {
        $user = User::factory()->create([
            'username' => 'pengelola1',
            'password' => Hash::make('rahasia-sanggar-123'),
        ]);

        $response = $this->post('/masuk', [
            'username' => '  PENGELOLA1 ',
            'password' => 'rahasia-sanggar-123',
        ]);

        $this->assertAuthenticatedAs($user);
        $response->assertRedirect(route('pengelola.beranda', absolute: false));
    }

    public function test_pengguna_lama_tetap_dapat_masuk_menggunakan_surel(): void
    {
        $user = User::factory()->create([
            'username' => 'pengelola2',
            'email' => 'lama@example.com',
            'password' => Hash::make('rahasia-sanggar-123'),
        ]);

        $response = $this->post('/masuk', [
            'username' => 'lama@example.com',
            'password' => 'rahasia-sanggar-123',
        ]);

        $this->assertAuthenticatedAs($user);
        $response->assertRedirect(route('pengelola.beranda', absolute: false));
    }

    public function test_masuk_gagal_jika_kata_sandi_salah(): void
    {
        User::factory()->create([
            'username' => 'admin',
            'password' => Hash::make('password'),
        ]);

        $response = $this->from('/masuk')->post('/masuk', [
            'username' => 'admin',
            'password' => 'salah-sandi',
        ]);

        $this->assertGuest();
        $response->assertRedirect('/masuk');
        $response->assertSessionHasErrors('username');
    }

    public function test_pengguna_dapat_keluar_dari_panel_pengelola(): void
    {
        $user = User::factory()->create([
            'username' => 'admin',
        ]);

        $response = $this->actingAs($user)->post('/pengelola/keluar');

        $this->assertGuest();
        $response->assertRedirect('/');
    }

    public function test_migrasi_mengisi_username_untuk_pengguna_yang_sudah_ada(): void
    {
        $this->artisan('migrate:rollback', ['--path' => 'database/migrations/2026_12_23_000000_tambah_username_pada_users.php'])->assertSuccessful();

        DB::table('users')->insert([
            'nama' => 'Pengelola Lama',
            'email' => 'budi.santoso@example.com',
            'password' => Hash::make('rahasia-sanggar-123'),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $this->artisan('migrate', ['--path' => 'database/migrations/2026_12_23_000000_tambah_username_pada_users.php'])->assertSuccessful();

        $user = User::where('email', 'budi.santoso@example.com')->first();
        $this->assertNotNull($user);
        $this->assertSame('budisantoso', $user->username);
    }
}
