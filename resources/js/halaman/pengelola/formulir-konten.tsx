import { router, useForm } from '@inertiajs/react';
import {
    ArrowUpRight,
    BookOpen,
    Calendar,
    ChevronDown,
    ChevronUp,
    Image as ImageIcon,
    Layers,
    Sparkles,
    Trash2,
    Video,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { EditorTeks } from '../../komponen/editor-teks';
import { BidangUnggahFoto, Isian, IsianTeks, Kembali, StatusKonten, TataLetakPengelola } from '../../komponen/pengelola';
import { PenyusunBlokProgram, buatBlokProgram } from '../../komponen/penyusun-blok-program';
import { tanggalPanjang } from '../../komponen/publik';
import type { BlokProgram, JenisKonten, Konten } from '../../tipe';

type Status = 'draf' | 'terbit';
type KontenKelola = Konten & {
    id: number;
    status: Status;
    penulis: string | null;
    tanggal_terbit: string | null;
    blok?: BlokProgram[] | null;
};
type Properti = { jenis: JenisKonten; judul: string; konten: KontenKelola | null; kategori: string[] };

const namaKonten: Record<JenisKonten, string> = {
    program: 'program',
    jadwal: 'agenda',
    galeri: 'foto',
    video: 'video',
    wawasan: 'artikel',
};

const saranJadwal = ['Wayang Santri', 'Ngaji Budaya', 'Seminar', 'Workshop', 'Festival', 'Kolaborasi'];

function idYoutube(tautan: string): string | null {
    try {
        const url = new URL(tautan);
        const [, jalur, video] = url.pathname.split('/');
        let id = null;

        if (url.hostname === 'youtu.be') {
            id = jalur;
        } else if (url.hostname === 'youtube.com' || url.hostname.endsWith('.youtube.com')) {
            id = ['shorts', 'live', 'embed'].includes(jalur) ? video : url.searchParams.get('v');
        }

        return id && /^[\w-]{11}$/.test(id) ? id : null;
    } catch {
        return null;
    }
}

export default function FormulirKonten({ jenis, judul, konten, kategori }: Properti) {
    const alamat = `/pengelola/${jenis}`;
    const artikel = jenis === 'wawasan';
    const program = jenis === 'program';
    const pakaiFoto = artikel || program || jenis === 'galeri';
    const status = konten?.status ?? 'draf';
    const nama = namaKonten[jenis];

    const blokAwal: BlokProgram[] = program
        ? (konten?.blok && konten.blok.length > 0 ? konten.blok : (konten ? [] : [buatBlokProgram('text')]))
        : [];

    const formulir = useForm({
        judul: konten?.judul ?? '',
        slug: konten?.slug ?? '',
        kategori: konten?.kategori ?? '',
        ringkasan: konten?.ringkasan ?? '',
        isi: konten?.isi ?? '',
        blok: blokAwal,
        tanggal: konten?.tanggal ?? '',
        lokasi: konten?.lokasi ?? '',
        ajakan: konten?.ajakan ?? '',
        berkas: null as File | null,
        hapus_foto: false,
        teks_alternatif: konten?.teks_alternatif ?? '',
        tautan: konten?.tautan ?? '',
        penulis: konten?.penulis ?? '',
    });

    const { data, errors, setData } = formulir;
    const galat = errors as Record<string, string | undefined>;
    const [hapus, aturHapus] = useState(false);
    const [pratinjau, aturPratinjau] = useState<string | null>(null);
    const [bukaSeoRingkasan, aturBukaSeoRingkasan] = useState(() => Boolean(galat.ringkasan || galat.slug));

    const foto = pratinjau ?? (data.hapus_foto ? null : konten?.foto);
    const halaman = artikel
        ? (konten ? 'Sunting artikel' : 'Tulis artikel')
        : `${konten ? 'Ubah' : 'Tambah'} ${nama}`;

    useEffect(() => {
        if (!data.berkas) {
            aturPratinjau(null);
            return;
        }

        const url = URL.createObjectURL(data.berkas);
        aturPratinjau(url);
        return () => URL.revokeObjectURL(url);
    }, [data.berkas]);

    function simpan(acara: FormEvent<HTMLFormElement>) {
        acara.preventDefault();
        const elemen = acara.currentTarget;
        const tombol = (acara.nativeEvent as SubmitEvent).submitter;
        const tujuan = tombol instanceof HTMLButtonElement ? tombol.value : status;
        if (status === 'terbit' && tujuan === 'draf' && !window.confirm('Tarik konten ini dari situs dan simpan sebagai draf?')) return;

        formulir.transform((isian) => {
            const dasar = {
                ...isian,
                status: tujuan,
                ...(konten && pakaiFoto ? { _method: 'PUT' } : {}),
            };

            if (!program) {
                const { blok: _blok, ...tanpaBlok } = dasar;
                return tanpaBlok;
            }

            return dasar;
        });

        const saatGalat = () => requestAnimationFrame(() => elemen.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
        if (konten && !pakaiFoto) {
            formulir.put(`${alamat}/${konten.id}`, { onError: saatGalat });
        } else {
            formulir.post(konten ? `${alamat}/${konten.id}` : alamat, { forceFormData: pakaiFoto, onError: saatGalat });
        }
    }

    function hapusKonten() {
        if (!konten || !window.confirm(`Hapus “${konten.judul}”?`)) return;
        router.delete(`${alamat}/${konten.id}`, {
            onStart: () => aturHapus(true),
            onFinish: () => aturHapus(false),
        });
    }

    const blokFoto = pakaiFoto && (
        <div className="space-y-4">
            <BidangUnggahFoto
                label={artikel ? 'Foto sampul' : program ? 'Foto sampul (opsional)' : 'Berkas foto'}
                fotoSaatIni={foto}
                altText={data.teks_alternatif || data.judul}
                dapatDihapus={artikel || program}
                progress={formulir.progress?.percentage ?? null}
                galat={galat.berkas}
                onPilihBerkas={(berkas) => {
                    setData('hapus_foto', false);
                    setData('berkas', berkas);
                }}
                onHapus={() => {
                    setData('berkas', null);
                    setData('hapus_foto', true);
                }}
            />
            <Isian
                label="Teks alternatif foto"
                placeholder="Deskripsi singkat gambar untuk aksesibilitas"
                value={data.teks_alternatif}
                galat={galat.teks_alternatif}
                onChange={(acara) => setData('teks_alternatif', acara.target.value)}
            />
        </div>
    );

    const ytId = jenis === 'video' && data.tautan ? idYoutube(data.tautan) : null;

    return (
        <TataLetakPengelola judul={halaman} aksi={<Kembali href={alamat}>{artikel ? 'Daftar artikel' : judul}</Kembali>}>
            <form onSubmit={simpan} className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
                <div className="min-w-0 space-y-6">
                    {artikel && (
                        <>
                            <section className="panel-kartu space-y-5 rounded-2xl border p-5 sm:p-6">
                                <div className="panel-batas flex items-center gap-2.5 border-b pb-3.5">
                                    <span className="panel-ikon-wadah inline-flex h-8 w-8 items-center justify-center rounded-lg">
                                        <BookOpen size={16} aria-hidden="true" />
                                    </span>
                                    <h2 className="text-base font-bold">Konten Naskah</h2>
                                </div>

                                <Isian
                                    label="Judul artikel"
                                    required
                                    maxLength={200}
                                    placeholder="Tulis judul artikel yang kuat dan jelas…"
                                    value={data.judul}
                                    galat={galat.judul}
                                    kanan={
                                        <span className={`font-mono text-xs ${data.judul.length > 160 ? 'text-[#9b462b]' : 'panel-teks-muda'}`}>
                                            {data.judul.length}/200
                                        </span>
                                    }
                                    onChange={(acara) => setData('judul', acara.target.value)}
                                />

                                <EditorTeks
                                    label="Isi artikel lengkap"
                                    nilai={data.isi}
                                    ubah={(nilai) => setData('isi', nilai)}
                                    galat={galat.isi}
                                    placeholder="Mulai menulis naskah artikel di sini…"
                                    tampilkanStatistik
                                />
                            </section>

                            <section className="panel-kartu overflow-hidden rounded-2xl border">
                                <button
                                    type="button"
                                    onClick={() => aturBukaSeoRingkasan((v) => !v)}
                                    aria-expanded={bukaSeoRingkasan}
                                    className="panel-baris flex w-full items-center justify-between gap-4 p-5 text-left transition"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="panel-ikon-wadah inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                                            <Sparkles size={16} aria-hidden="true" />
                                        </span>
                                        <div>
                                            <h2 className="text-sm font-bold">Ringkasan &amp; Tautan URL</h2>
                                            <p className="panel-teks-muda mt-0.5 text-xs">
                                                {data.ringkasan.trim()
                                                    ? 'Ringkasan kustom aktif'
                                                    : 'Otomatis diambil dari paragraf awal jika dikosongkan'}
                                            </p>
                                        </div>
                                    </div>
                                    {bukaSeoRingkasan ? <ChevronUp size={18} aria-hidden="true" /> : <ChevronDown size={18} aria-hidden="true" />}
                                </button>

                                {bukaSeoRingkasan && (
                                    <div className="panel-batas space-y-5 border-t p-5 sm:p-6">
                                        <IsianTeks
                                            label="Ringkasan / Teras Artikel"
                                            baris={3}
                                            placeholder="Ringkasan singkat yang tampil di daftar wawasan dan meta deskripsi…"
                                            nilai={data.ringkasan}
                                            galat={galat.ringkasan}
                                            petunjuk="Opsional saat terbit: bila dikosongkan, ringkasan akan dirangkum otomatis dari awal naskah."
                                            ubah={(nilai) => setData('ringkasan', nilai)}
                                        />
                                        <Isian
                                            label="Slug tautan URL (opsional)"
                                            placeholder="otomatis-dari-judul-artikel"
                                            value={data.slug}
                                            galat={galat.slug}
                                            petunjuk={`Pratinjau: /wawasan/${(data.slug || data.judul || 'judul-artikel').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`}
                                            onChange={(acara) => setData('slug', acara.target.value)}
                                        />
                                    </div>
                                )}
                            </section>
                        </>
                    )}

                    {program && (
                        <>
                            <section className="panel-kartu space-y-5 rounded-2xl border p-5 sm:p-6">
                                <div className="panel-batas flex items-center gap-2.5 border-b pb-3.5">
                                    <span className="panel-ikon-wadah inline-flex h-8 w-8 items-center justify-center rounded-lg">
                                        <Layers size={16} aria-hidden="true" />
                                    </span>
                                    <div>
                                        <h2 className="text-base font-bold">Identitas Program</h2>
                                        <p className="panel-teks-muda text-xs">Judul, ringkasan, dan ajakan kontak utama program.</p>
                                    </div>
                                </div>

                                <Isian
                                    label="Judul program"
                                    required
                                    maxLength={200}
                                    placeholder="Misal: Wayang Santri / Ngaji Budaya / Workshop Pedalangan"
                                    value={data.judul}
                                    galat={galat.judul}
                                    onChange={(acara) => setData('judul', acara.target.value)}
                                />

                                <IsianTeks
                                    label="Ringkasan program"
                                    baris={3}
                                    placeholder="Kalimat singkat yang menjelaskan inti program di halaman daftar…"
                                    nilai={data.ringkasan}
                                    galat={galat.ringkasan}
                                    ubah={(nilai) => setData('ringkasan', nilai)}
                                />

                                <Isian
                                    label="Label tombol WhatsApp (opsional)"
                                    placeholder="Diskusikan program ini"
                                    value={data.ajakan}
                                    galat={galat.ajakan}
                                    onChange={(acara) => setData('ajakan', acara.target.value)}
                                />
                            </section>

                            <section className="space-y-3">
                                <div>
                                    <h2 className="text-base font-bold">Susunan Konten Fleksibel</h2>
                                    <p className="panel-teks-muda mt-0.5 text-xs">
                                        Tambahkan, urutkan, atau sembunyikan bagian konten sesuai kebutuhan program—bebas tanpa kolom kaku.
                                    </p>
                                </div>
                                {galat.blok && <p className="pesan-galat">{galat.blok}</p>}
                                <PenyusunBlokProgram
                                    blok={data.blok}
                                    ubah={(blokBaru) => setData('blok', blokBaru)}
                                />
                            </section>
                        </>
                    )}

                    {jenis === 'jadwal' && (
                        <section className="panel-kartu space-y-5 rounded-2xl border p-5 sm:p-6">
                            <div className="panel-batas flex items-center gap-2.5 border-b pb-3.5">
                                <span className="panel-ikon-wadah inline-flex h-8 w-8 items-center justify-center rounded-lg">
                                    <Calendar size={16} aria-hidden="true" />
                                </span>
                                <div>
                                    <h2 className="text-base font-bold">Detail Agenda</h2>
                                    <p className="panel-teks-muda text-xs">Cocok untuk pementasan, ngaji budaya, seminar, maupun kolaborasi santai.</p>
                                </div>
                            </div>

                            <Isian
                                label="Judul acara"
                                required
                                maxLength={200}
                                placeholder="Misal: Ngaji Budaya di Pondok Pesantren / Pentas Wayang Santri"
                                value={data.judul}
                                galat={galat.judul}
                                onChange={(acara) => setData('judul', acara.target.value)}
                            />

                            <div className="formulir-ganda">
                                <Isian
                                    label="Tanggal acara"
                                    type="date"
                                    min="1900-01-01"
                                    max="2099-12-31"
                                    value={data.tanggal}
                                    galat={galat.tanggal}
                                    onChange={(acara) => setData('tanggal', acara.target.value)}
                                />
                                <Isian
                                    label="Lokasi"
                                    placeholder="Misal: Balai Desa Bengle, Tegal"
                                    value={data.lokasi}
                                    galat={galat.lokasi}
                                    onChange={(acara) => setData('lokasi', acara.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Isian
                                    label="Kategori / Jenis kegiatan (opsional)"
                                    placeholder="Pilih saran atau ketik bebas…"
                                    list="kategori-konten"
                                    value={data.kategori}
                                    galat={galat.kategori}
                                    onChange={(acara) => setData('kategori', acara.target.value)}
                                />
                                <div className="flex flex-wrap gap-1.5">
                                    {saranJadwal.map((saran) => (
                                        <button
                                            key={saran}
                                            type="button"
                                            onClick={() => setData('kategori', saran)}
                                            className={`panel-batas rounded-full border px-3 py-1 text-xs font-medium transition ${
                                                data.kategori === saran ? 'panel-nav-aktif border-current' : 'panel-teks-muda panel-baris'
                                            }`}
                                        >
                                            {saran}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <IsianTeks
                                label="Keterangan acara (opsional)"
                                baris={3}
                                placeholder="Catatan singkat acara, tamu, atau informasi tambahan…"
                                nilai={data.ringkasan}
                                galat={galat.ringkasan}
                                ubah={(nilai) => setData('ringkasan', nilai)}
                            />
                        </section>
                    )}

                    {jenis === 'galeri' && (
                        <section className="panel-kartu space-y-5 rounded-2xl border p-5 sm:p-6">
                            <div className="panel-batas flex items-center gap-2.5 border-b pb-3.5">
                                <span className="panel-ikon-wadah inline-flex h-8 w-8 items-center justify-center rounded-lg">
                                    <ImageIcon size={16} aria-hidden="true" />
                                </span>
                                <h2 className="text-base font-bold">Foto Galeri</h2>
                            </div>

                            {blokFoto}

                            <div className="formulir-ganda">
                                <Isian
                                    label="Judul foto"
                                    required
                                    maxLength={200}
                                    value={data.judul}
                                    galat={galat.judul}
                                    onChange={(acara) => setData('judul', acara.target.value)}
                                />
                                <Isian
                                    label="Kategori (opsional)"
                                    list="kategori-konten"
                                    value={data.kategori}
                                    galat={galat.kategori}
                                    onChange={(acara) => setData('kategori', acara.target.value)}
                                />
                            </div>

                            <IsianTeks
                                label="Keterangan foto (opsional)"
                                baris={3}
                                nilai={data.ringkasan}
                                galat={galat.ringkasan}
                                ubah={(nilai) => setData('ringkasan', nilai)}
                            />
                        </section>
                    )}

                    {jenis === 'video' && (
                        <section className="panel-kartu space-y-5 rounded-2xl border p-5 sm:p-6">
                            <div className="panel-batas flex items-center gap-2.5 border-b pb-3.5">
                                <span className="panel-ikon-wadah inline-flex h-8 w-8 items-center justify-center rounded-lg">
                                    <Video size={16} aria-hidden="true" />
                                </span>
                                <h2 className="text-base font-bold">Video Dokumentasi</h2>
                            </div>

                            <Isian
                                label="Judul video"
                                required
                                maxLength={200}
                                value={data.judul}
                                galat={galat.judul}
                                onChange={(acara) => setData('judul', acara.target.value)}
                            />

                            <Isian
                                label="Tautan video HTTPS"
                                type="url"
                                placeholder="https://www.youtube.com/watch?v=…"
                                value={data.tautan}
                                galat={galat.tautan}
                                onChange={(acara) => setData('tautan', acara.target.value)}
                            />

                            {ytId && (
                                <div className="panel-batas overflow-hidden rounded-xl border">
                                    <img
                                        src={`https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`}
                                        alt="Pratinjau video YouTube"
                                        className="aspect-video w-full object-cover"
                                    />
                                </div>
                            )}

                            <Isian
                                label="Kategori (opsional)"
                                list="kategori-konten"
                                value={data.kategori}
                                galat={galat.kategori}
                                onChange={(acara) => setData('kategori', acara.target.value)}
                            />

                            <IsianTeks
                                label="Keterangan video (opsional)"
                                baris={3}
                                nilai={data.ringkasan}
                                galat={galat.ringkasan}
                                ubah={(nilai) => setData('ringkasan', nilai)}
                            />
                        </section>
                    )}

                    {!program && (
                        <datalist id="kategori-konten">
                            {kategori.map((item) => <option key={item} value={item} />)}
                        </datalist>
                    )}
                </div>

                <aside className="min-w-0 space-y-5 lg:sticky lg:top-6">
                    <section className="panel-kartu space-y-4 rounded-2xl border p-5" aria-labelledby="publikasi">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 id="publikasi" className="text-sm font-bold tracking-wide uppercase">Status &amp; Publikasi</h2>
                            <StatusKonten status={status} />
                        </div>

                        {program && (
                            <p className="panel-teks-muda text-xs">
                                {data.blok.filter((b) => b.is_active !== false).length} bagian aktif di halaman program
                            </p>
                        )}

                        {status === 'terbit' && (artikel || program) && konten?.slug && (
                            <div className="space-y-1 text-sm">
                                {artikel && konten.tanggal_terbit && (
                                    <time dateTime={konten.tanggal_terbit} className="panel-teks-muda block text-xs">
                                        Terbit {tanggalPanjang(konten.tanggal_terbit)}
                                    </time>
                                )}
                                <a
                                    href={artikel ? `/wawasan/${konten.slug}` : `/program/${konten.slug}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="tautan-aksi flex text-xs"
                                >
                                    Lihat di situs <ArrowUpRight size={14} aria-hidden="true" />
                                </a>
                            </div>
                        )}

                        <div className="panel-batas grid gap-2.5 border-t pt-4">
                            <button className="tombol w-full justify-center" type="submit" value={status} disabled={formulir.processing || hapus}>
                                {formulir.processing ? 'Menyimpan…' : status === 'terbit' ? 'Simpan perubahan' : 'Simpan draf'}
                            </button>
                            <button
                                className="tombol-sekunder w-full justify-center"
                                type="submit"
                                value={status === 'terbit' ? 'draf' : 'terbit'}
                                disabled={formulir.processing || hapus}
                            >
                                {status === 'terbit' ? 'Tarik ke draf' : 'Terbitkan sekarang'}
                            </button>
                            {konten && (
                                <button
                                    className="tombol-hapus mt-1 w-full justify-center"
                                    type="button"
                                    onClick={hapusKonten}
                                    disabled={hapus || formulir.processing}
                                >
                                    <Trash2 size={15} aria-hidden="true" /> {hapus ? 'Menghapus…' : `Hapus ${nama}`}
                                </button>
                            )}
                        </div>
                    </section>

                    {artikel && (
                        <>
                            <section className="panel-kartu space-y-4 rounded-2xl border p-5" aria-labelledby="identitas-artikel">
                                <h2 id="identitas-artikel" className="text-sm font-bold tracking-wide uppercase">Topik &amp; Penulis</h2>
                                <div className="space-y-2">
                                    <Isian
                                        label="Topik"
                                        list="kategori-konten"
                                        placeholder="Misal: Filsafat Budaya"
                                        value={data.kategori}
                                        galat={galat.kategori}
                                        onChange={(acara) => setData('kategori', acara.target.value)}
                                    />
                                    {kategori.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5">
                                            {kategori.slice(0, 6).map((topik) => (
                                                <button
                                                    key={topik}
                                                    type="button"
                                                    onClick={() => setData('kategori', topik)}
                                                    className={`panel-batas rounded-full border px-2.5 py-0.5 text-xs transition ${
                                                        data.kategori === topik ? 'panel-nav-aktif border-current font-semibold' : 'panel-teks-muda panel-baris'
                                                    }`}
                                                >
                                                    {topik}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <Isian
                                    label="Nama penulis"
                                    placeholder="Misal: Ki Haryo / Redaksi Sanggar"
                                    value={data.penulis}
                                    galat={galat.penulis}
                                    onChange={(acara) => setData('penulis', acara.target.value)}
                                />
                            </section>

                            <section className="panel-kartu rounded-2xl border p-5" aria-labelledby="sampul-artikel">
                                <h2 id="sampul-artikel" className="mb-3 text-sm font-bold tracking-wide uppercase">Foto Sampul</h2>
                                {blokFoto}
                            </section>
                        </>
                    )}

                    {program && (
                        <section className="panel-kartu rounded-2xl border p-5" aria-labelledby="sampul-program">
                            <h2 id="sampul-program" className="mb-3 text-sm font-bold tracking-wide uppercase">Foto Sampul</h2>
                            {blokFoto}
                        </section>
                    )}
                </aside>
            </form>
        </TataLetakPengelola>
    );
}
