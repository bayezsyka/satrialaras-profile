import { router, useForm } from '@inertiajs/react';
import { ArrowUpRight, Bold, Heading2, Italic, List, Quote, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Isian, IsianTeks, Kembali, Kolom, StatusKonten, TataLetakPengelola } from '../../komponen/pengelola';
import { tanggalPanjang } from '../../komponen/publik';
import type { JenisKonten, Konten } from '../../tipe';

type Status = 'draf' | 'terbit';
type KontenKelola = Konten & { id: number; status: Status; penulis: string | null; tanggal_terbit: string | null };
type Properti = { jenis: JenisKonten; judul: string; konten: KontenKelola | null; kategori: string[] };

const namaKonten: Record<JenisKonten, string> = {
    program: 'program',
    jadwal: 'agenda',
    galeri: 'foto',
    video: 'video',
    wawasan: 'artikel',
};

const alatTulis = [
    { label: 'Subjudul', ikon: Heading2, awalan: '## ', blok: true },
    { label: 'Tebal', ikon: Bold, awalan: '**', akhiran: '**' },
    { label: 'Miring', ikon: Italic, awalan: '*', akhiran: '*' },
    { label: 'Daftar berpoin', ikon: List, awalan: '- ', blok: true },
    { label: 'Kutipan', ikon: Quote, awalan: '> ', blok: true },
];

function EditorArtikel({ isi, ubah, galat }: { isi: string; ubah: (isi: string) => void; galat?: string }) {
    const editor = useRef<HTMLTextAreaElement>(null);

    function format(alat: (typeof alatTulis)[number]) {
        const bidang = editor.current;
        if (!bidang) return;

        const { selectionStart, selectionEnd } = bidang;
        const awal = alat.blok ? isi.slice(0, selectionStart).lastIndexOf('\n') + 1 : selectionStart;
        const pilihan = isi.slice(awal, selectionEnd);
        const sisipan = alat.blok
            ? pilihan.split('\n').map((baris) => alat.awalan + baris).join('\n')
            : alat.awalan + pilihan + alat.akhiran;

        ubah(isi.slice(0, awal) + sisipan + isi.slice(selectionEnd));
        requestAnimationFrame(() => {
            bidang.focus();
            bidang.setSelectionRange(awal + alat.awalan.length, awal + sisipan.length - (alat.akhiran?.length ?? 0));
        });
    }

    return (
        <Kolom label="Isi artikel" galat={galat}>
            {(id, deskripsi) => (
                <div>
                    <div role="group" aria-label="Format tulisan" className="panel-batas panel-tabel-kepala flex flex-wrap rounded-t-lg border border-b-0 p-1">
                        {alatTulis.map((alat) => (
                            <button key={alat.label} type="button" title={alat.label} aria-label={alat.label}
                                className="panel-tombol-hantu inline-flex h-11 w-11 items-center justify-center rounded-md"
                                onClick={() => format(alat)}>
                                <alat.ikon size={18} aria-hidden="true" />
                            </button>
                        ))}
                    </div>
                    <textarea ref={editor} id={id} rows={15} maxLength={40000} value={isi}
                        onChange={(acara) => ubah(acara.target.value)} aria-invalid={!!galat} aria-describedby={deskripsi}
                        className="isian editor-artikel block" />
                </div>
            )}
        </Kolom>
    );
}

export default function FormulirKonten({ jenis, judul, konten, kategori }: Properti) {
    const alamat = `/pengelola/${jenis}`;
    const artikel = jenis === 'wawasan';
    const pakaiFoto = artikel || jenis === 'galeri';
    const status = konten?.status ?? 'draf';
    const nama = namaKonten[jenis];
    const formulir = useForm({
        judul: konten?.judul ?? '',
        kategori: konten?.kategori ?? '',
        ringkasan: konten?.ringkasan ?? '',
        isi: konten?.isi ?? '',
        tanggal: konten?.tanggal ?? '',
        lokasi: konten?.lokasi ?? '',
        format: konten?.format ?? '',
        lakon: konten?.lakon ?? '',
        cocok_untuk: konten?.cocok_untuk?.join('\n') ?? '',
        keunggulan: konten?.keunggulan?.join('\n') ?? '',
        kebutuhan: konten?.kebutuhan?.join('\n') ?? '',
        ajakan: konten?.ajakan ?? '',
        berkas: null as File | null,
        hapus_foto: false,
        teks_alternatif: konten?.teks_alternatif ?? '',
        tautan: konten?.tautan ?? '',
        penulis: konten?.penulis ?? '',
    });
    const { data, errors, setData } = formulir;
    const [hapus, aturHapus] = useState(false);
    const [pratinjau, aturPratinjau] = useState<string | null>(null);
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

        formulir.transform((isian) => ({
            ...isian,
            status: tujuan,
            ...(konten && pakaiFoto ? { _method: 'PUT' } : {}),
        }));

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

    function isian(kolom: 'judul' | 'kategori' | 'lokasi' | 'format' | 'lakon' | 'ajakan' | 'teks_alternatif' | 'tautan' | 'penulis', label: string, wajib = false) {
        return <Isian label={label} value={data[kolom]} galat={errors[kolom]} required={wajib}
            type={kolom === 'tautan' ? 'url' : 'text'} list={kolom === 'kategori' ? 'kategori-konten' : undefined}
            maxLength={kolom === 'judul' ? 200 : undefined} onChange={(acara) => setData(kolom, acara.target.value)} />;
    }

    function teks(kolom: 'ringkasan' | 'isi' | 'cocok_untuk' | 'keunggulan' | 'kebutuhan', label: string, baris = 4) {
        return <IsianTeks label={label} nilai={data[kolom]} galat={errors[kolom]} baris={baris}
            ubah={(nilai) => setData(kolom, nilai)} />;
    }

    const unggahan = pakaiFoto && (
        <div className="space-y-4">
            {foto && <img src={foto} alt={data.teks_alternatif || data.judul} className="foto-kelola rounded-md" />}
            <Isian label={artikel ? 'Foto sampul' : 'Berkas foto'} type="file" accept="image/jpeg,image/png,image/webp"
                galat={errors.berkas} onChange={(acara) => {
                    setData('hapus_foto', false);
                    setData('berkas', acara.target.files?.[0] ?? null);
                }} />
            {formulir.progress && (
                <progress aria-label="Progres unggah" value={formulir.progress.percentage ?? 0} max="100" className="w-full" />
            )}
            {artikel && konten?.foto && !data.berkas && (
                <label className="inline-flex min-h-11 items-center gap-2 text-sm">
                    <input type="checkbox" checked={data.hapus_foto} onChange={(acara) => setData('hapus_foto', acara.target.checked)} />
                    Hapus foto sampul
                </label>
            )}
            {isian('teks_alternatif', 'Teks alternatif foto')}
        </div>
    );

    return (
        <TataLetakPengelola judul={halaman} aksi={<Kembali href={alamat}>{artikel ? 'Daftar artikel' : judul}</Kembali>}>
            <form onSubmit={simpan} className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
                <div className="panel-kartu min-w-0 space-y-6 rounded-xl border p-4 sm:p-6">
                    {isian('judul', artikel ? 'Judul artikel' : 'Judul', true)}
                    {artikel && (
                        <>
                            {teks('ringkasan', 'Ringkasan artikel', 3)}
                            <EditorArtikel isi={data.isi} ubah={(nilai) => setData('isi', nilai)} galat={errors.isi} />
                        </>
                    )}
                    {jenis === 'program' && (
                        <>
                            {teks('ringkasan', 'Ringkasan program', 3)}
                            {teks('isi', 'Deskripsi program', 5)}
                            <section className="panel-batas space-y-5 border-t pt-5" aria-labelledby="rincian-program">
                                <h2 id="rincian-program" className="text-base font-bold">Rincian program</h2>
                                <div className="formulir-ganda">
                                    {teks('cocok_untuk', 'Cocok untuk (satu per baris)', 3)}
                                    {teks('keunggulan', 'Keunggulan (satu per baris)', 3)}
                                    {teks('kebutuhan', 'Kebutuhan umum (satu per baris)', 3)}
                                    {isian('ajakan', 'Label tombol WhatsApp')}
                                </div>
                            </section>
                        </>
                    )}
                    {jenis === 'jadwal' && (
                        <>
                            <div className="formulir-ganda">
                                <Isian label="Tanggal pementasan" type="date" min="1900-01-01" max="2099-12-31"
                                    value={data.tanggal} galat={errors.tanggal} onChange={(acara) => setData('tanggal', acara.target.value)} />
                                {isian('lokasi', 'Lokasi')}
                                {isian('format', 'Format pementasan')}
                                {isian('lakon', 'Lakon')}
                            </div>
                            {teks('ringkasan', 'Keterangan agenda', 3)}
                        </>
                    )}
                    {jenis === 'galeri' && <>{unggahan}{teks('ringkasan', 'Keterangan foto', 3)}</>}
                    {jenis === 'video' && <>{isian('tautan', 'Tautan video HTTPS')}{teks('ringkasan', 'Keterangan video', 3)}</>}
                    {jenis !== 'program' && !artikel && isian('kategori', 'Kategori')}
                    {jenis !== 'program' && (
                        <datalist id="kategori-konten">{kategori.map((item) => <option key={item} value={item} />)}</datalist>
                    )}
                </div>

                <aside className="min-w-0 space-y-5">
                    <section className="panel-kartu space-y-4 rounded-xl border p-4 sm:p-5" aria-labelledby="publikasi">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 id="publikasi" className="text-base font-bold">Publikasi</h2>
                            <StatusKonten status={status} />
                        </div>
                        {artikel && status === 'terbit' && (
                            <div className="text-sm">
                                {konten?.tanggal_terbit && (
                                    <time dateTime={konten.tanggal_terbit} className="panel-teks-muda">{tanggalPanjang(konten.tanggal_terbit)}</time>
                                )}
                                <a href={`/wawasan/${konten?.slug}`} target="_blank" rel="noopener noreferrer" className="tautan-aksi flex">
                                    Lihat artikel <ArrowUpRight size={15} aria-hidden="true" />
                                </a>
                            </div>
                        )}
                        <div className="panel-batas grid gap-2 border-t pt-4">
                            <button className="tombol w-full" type="submit" value={status} disabled={formulir.processing || hapus}>
                                {formulir.processing ? 'Menyimpan…' : status === 'terbit' ? 'Simpan perubahan' : 'Simpan draf'}
                            </button>
                            <button className="tombol-sekunder w-full" type="submit" value={status === 'terbit' ? 'draf' : 'terbit'}
                                disabled={formulir.processing || hapus}>
                                {status === 'terbit' ? 'Tarik ke draf' : 'Terbitkan'}
                            </button>
                            {konten && (
                                <button className="tombol-hapus w-full" type="button" onClick={hapusKonten} disabled={hapus || formulir.processing}>
                                    <Trash2 size={15} aria-hidden="true" /> {hapus ? 'Menghapus…' : `Hapus ${nama}`}
                                </button>
                            )}
                        </div>
                    </section>
                    {artikel && (
                        <section className="panel-kartu space-y-4 rounded-xl border p-4 sm:p-5" aria-labelledby="identitas-artikel">
                            <h2 id="identitas-artikel" className="text-base font-bold">Detail artikel</h2>
                            {isian('penulis', 'Nama penulis')}
                            {isian('kategori', 'Topik')}
                            {unggahan}
                        </section>
                    )}
                </aside>
            </form>
        </TataLetakPengelola>
    );
}
