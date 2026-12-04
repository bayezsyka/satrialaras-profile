<?php

namespace Tests\Feature;

use App\Models\Konten;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ProgramSanggarTest extends TestCase
{
    use RefreshDatabase;

    public function test_redirect_permanen_dari_layanan_ke_program(): void
    {
        $respons = $this->get('/layanan');

        $respons->assertStatus(301);
        $respons->assertRedirect('/program');
    }

    public function test_halaman_program_dan_beranda_menampilkan_program_sanggar(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->assertFileExists(resource_path('js/halaman/publik/beranda.tsx'));
        $this->assertFileExists(resource_path('js/halaman/publik/katalog.tsx'));

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $halaman) => $halaman
                ->component('publik/beranda', false)
                ->has('program', 4)
                ->missing('layanan')
            );

        $this->get('/program')
            ->assertOk()
            ->assertInertia(fn (Assert $halaman) => $halaman
                ->component('publik/katalog', false)
                ->where('jenis', 'program')
                ->where('seo.judul', 'Program Sanggar | '.config('sanggar.nama'))
                ->has('katalog.data', 7)
            );
    }

    public function test_sitemap_mencantumkan_program_dan_tidak_mencantumkan_layanan(): void
    {
        $this->seed(DatabaseSeeder::class);

        $respons = $this->get('/sitemap.xml');

        $respons->assertOk();
        $respons->assertSee(url('/program'), false);
        $respons->assertDontSee(url('/layanan'), false);
    }

    public function test_pengelola_dapat_mengelola_program_dan_rute_layanan_lama_tidak_aktif(): void
    {
        $this->seed(DatabaseSeeder::class);
        $pengelola = User::factory()->create();

        $this->actingAs($pengelola)
            ->get('/pengelola/layanan')
            ->assertNotFound();

        $this->assertFileExists(resource_path('js/halaman/pengelola/daftar-konten.tsx'));

        $this->actingAs($pengelola)
            ->get('/pengelola/program')
            ->assertOk()
            ->assertInertia(fn (Assert $halaman) => $halaman
                ->component('pengelola/daftar-konten', false)
                ->where('jenis', 'program')
                ->where('judul', 'Program Sanggar')
            );

        $this->actingAs($pengelola)
            ->post('/pengelola/program', [
                'judul' => 'Workshop Pedalangan Pemuda',
                'ringkasan' => 'Ruang belajar dalang bagi generasi muda Tegal.',
                'isi' => 'Pelatihan dasar olah vokal, sabet, dan pengenalan lakon.',
                'ajakan' => 'Diskusikan program ini',
                'status' => 'terbit',
                'urutan' => 10,
            ])
            ->assertRedirect('/pengelola/program');

        $program = Konten::where('jenis', 'program')->where('slug', 'workshop-pedalangan-pemuda')->first();
        $this->assertNotNull($program);

        $this->actingAs($pengelola)
            ->put("/pengelola/program/{$program->id}", [
                'judul' => 'Workshop Pedalangan Muda',
                'ringkasan' => 'Ruang belajar dalang bagi generasi muda.',
                'isi' => 'Pelatihan dasar olah vokal dan pengenalan lakon.',
                'ajakan' => 'Diskusikan workshop',
                'status' => 'terbit',
                'urutan' => 11,
            ])
            ->assertRedirect('/pengelola/program');

        $this->assertDatabaseHas('konten', [
            'id' => $program->id,
            'jenis' => 'program',
            'judul' => 'Workshop Pedalangan Muda',
        ]);

        $this->actingAs($pengelola)
            ->delete("/pengelola/program/{$program->id}")
            ->assertRedirect('/pengelola/program');

        $this->assertDatabaseMissing('konten', ['id' => $program->id]);
    }

    public function test_migrasi_mengubah_jenis_layanan_menjadi_program_tanpa_menghapus_data(): void
    {
        $id = DB::table('konten')->insertGetId([
            'jenis' => 'layanan',
            'slug' => 'program-uji-migrasi',
            'judul' => 'Program Uji Migrasi',
            'ajakan' => 'Tanyakan layanan ini',
            'status' => 'terbit',
            'urutan' => 0,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $migrasi = require database_path('migrations/2026_12_04_000002_ubah_jenis_layanan_ke_program.php');
        $migrasi->up();

        $this->assertDatabaseHas('konten', [
            'id' => $id,
            'jenis' => 'program',
            'slug' => 'program-uji-migrasi',
            'judul' => 'Program Uji Migrasi',
            'ajakan' => 'Diskusikan program ini',
        ]);
    }
}
