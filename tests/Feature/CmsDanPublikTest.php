<?php

namespace Tests\Feature;

use App\Models\Konten;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class CmsDanPublikTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
    }

    public function test_pengelola_dapat_membuat_program_dengan_blok_fleksibel_dan_halaman_publik_tampil(): void
    {
        $this->seed(DatabaseSeeder::class);
        $pengelola = User::factory()->create();

        $blok = [
            [
                'uid' => 'text-1',
                'type' => 'text',
                'is_active' => true,
                'payload' => [
                    'content' => '<h2>Gambaran Program</h2><p>Program fleksibel tanpa batas.</p><script>alert(1)</script>',
                    'width' => 'normal',
                ],
            ],
            [
                'uid' => 'list-2',
                'type' => 'list',
                'is_active' => true,
                'payload' => [
                    'title' => 'Materi Utama',
                    'description' => 'Disiapkan sesuai kebutuhan.',
                    'style' => 'check',
                    'items' => ['Diskusi budaya', 'Pentas ringkas', ''],
                ],
            ],
            [
                'uid' => 'cards-3',
                'type' => 'cards',
                'is_active' => true,
                'payload' => [
                    'title' => 'Pilihan Format',
                    'description' => '',
                    'columns' => 2,
                    'items' => [
                        ['title' => 'Sesi Ruang', 'description' => 'Cocok untuk kampus dan sekolah.'],
                    ],
                ],
            ],
            [
                'uid' => 'stats-4',
                'type' => 'stats',
                'is_active' => true,
                'payload' => [
                    'title' => 'Ringkas',
                    'items' => [
                        ['value' => '90 Menit', 'label' => 'Durasi fleksibel'],
                    ],
                ],
            ],
        ];

        $this->actingAs($pengelola)
            ->post('/pengelola/program', [
                'judul' => 'Ngaji Sastra Pesisir',
                'ringkasan' => 'Forum santai membahas sastra dan tradisi lisan Tegal.',
                'ajakan' => 'Diskusikan forum ini',
                'status' => 'terbit',
                'blok' => $blok,
            ])
            ->assertRedirect('/pengelola/program');

        $program = Konten::where('jenis', 'program')->where('slug', 'ngaji-sastra-pesisir')->first();
        $this->assertNotNull($program);
        $this->assertStringNotContainsString('<script>', $program->blok[0]['payload']['content']);
        $this->assertSame(['Diskusi budaya', 'Pentas ringkas'], $program->blok[1]['payload']['items']);

        $this->get('/program/ngaji-sastra-pesisir')
            ->assertOk()
            ->assertInertia(fn (Assert $halaman) => $halaman
                ->component('publik/program', false)
                ->where('program.slug', 'ngaji-sastra-pesisir')
                ->has('program.blok', 4)
            );

        $this->get('/sitemap.xml')
            ->assertOk()
            ->assertSee(url('/program/ngaji-sastra-pesisir'), false);
    }

    public function test_pengelola_dapat_membuat_jadwal_tanpa_lakon_atau_format(): void
    {
        $this->seed(DatabaseSeeder::class);
        $pengelola = User::factory()->create();

        $this->actingAs($pengelola)
            ->post('/pengelola/jadwal', [
                'judul' => 'Dialog Kebudayaan Kampus',
                'tanggal' => '2027-02-14',
                'lokasi' => 'Auditorium Universitas Tegal',
                'kategori' => 'Seminar',
                'ringkasan' => 'Diskusi santai tanpa pementasan wayang.',
                'status' => 'terbit',
            ])
            ->assertRedirect('/pengelola/jadwal');

        $this->assertDatabaseHas('konten', [
            'jenis' => 'jadwal',
            'judul' => 'Dialog Kebudayaan Kampus',
            'kategori' => 'Seminar',
            'lakon' => null,
            'format' => null,
        ]);
    }

    public function test_artikel_tiptap_disanitasi_dan_ringkasan_otomatis_terisi(): void
    {
        $this->seed(DatabaseSeeder::class);
        $pengelola = User::factory()->create();

        $htmlKotor = '<h2 style="text-align: center">Subjudul Rapi</h2>'
            .'<p onclick="alert(1)">Paragraf pertama artikel budaya yang membahas nilai kearifan lokal.</p>'
            .'<blockquote><p>Kutipan penting dari Ki Haryo.</p></blockquote>'
            .'<script>evil()</script>';

        $this->actingAs($pengelola)
            ->post('/pengelola/wawasan', [
                'judul' => 'Catatan Baru Wayang Santri',
                'isi' => $htmlKotor,
                'kategori' => 'Esai Budaya',
                'penulis' => 'Ki Haryo',
                'status' => 'terbit',
            ])
            ->assertRedirect('/pengelola/wawasan');

        $artikel = Konten::where('jenis', 'wawasan')->where('slug', 'catatan-baru-wayang-santri')->first();
        $this->assertNotNull($artikel);
        $this->assertStringNotContainsString('<script>', (string) $artikel->isi);
        $this->assertStringNotContainsString('onclick', (string) $artikel->isi);
        $this->assertStringContainsString('text-align: center', (string) $artikel->isi);
        $this->assertNotEmpty($artikel->ringkasan);

        $this->get('/wawasan/catatan-baru-wayang-santri')
            ->assertOk()
            ->assertInertia(fn (Assert $halaman) => $halaman
                ->component('publik/wawasan', false)
                ->where('artikel.judul', 'Catatan Baru Wayang Santri')
                ->where('artikel.penulis', 'Ki Haryo')
            );
    }

    public function test_pengelola_dapat_mengunggah_gambar_sisipan_dan_dapat_diakses(): void
    {
        Storage::fake('local');
        $pengelola = User::factory()->create();

        $berkas = UploadedFile::fake()->image('ilustrasi.png', 400, 300);

        $respons = $this->actingAs($pengelola)
            ->postJson('/pengelola/media/unggah', [
                'berkas' => $berkas,
            ]);

        $respons->assertOk()->assertJsonStructure(['url', 'path']);
        $path = $respons->json('path');
        Storage::disk('local')->assertExists($path);

        $this->get($respons->json('url'))->assertOk();
    }

    public function test_migrasi_blok_mengubah_data_program_lama_menjadi_blok_fleksibel(): void
    {
        $id = DB::table('konten')->insertGetId([
            'jenis' => 'program',
            'slug' => 'program-lama-uji',
            'judul' => 'Program Lama Uji',
            'isi' => 'Paragraf pertama program lama.',
            'cocok_untuk' => json_encode(['Pesantren', 'Sekolah']),
            'keunggulan' => json_encode(['Fleksibel']),
            'kebutuhan' => json_encode(['Audio dasar']),
            'status' => 'terbit',
            'urutan' => 0,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $program = Konten::findOrFail($id);
        $blok = $program->blokTersusun(true);

        $this->assertCount(4, $blok);
        $this->assertSame('text', $blok[0]['type']);
        $this->assertSame('list', $blok[1]['type']);
        $this->assertSame('Cocok untuk', $blok[1]['payload']['title']);
    }
}
