import { router, useForm } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Isian, IsianTeks, Kembali, Kolom, Simpan, TataLetakPengelola } from '../../komponen/pengelola';
import type { JenisKonten, Konten } from '../../tipe';

type KontenKelola = Konten & { id: number; status: 'draf' | 'terbit'; urutan: number };
type Properti = { jenis: JenisKonten; judul: string; konten: KontenKelola | null; kategori: string[] };

export default function FormulirKonten({ jenis, judul, konten, kategori }: Properti) {
    const alamat = `/pengelola/${jenis}`;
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
        teks_alternatif: konten?.teks_alternatif ?? '',
        tautan: konten?.tautan ?? '',
        status: konten?.status ?? 'draf',
        urutan: konten?.urutan.toString() ?? '0',
    });
    const { data, errors, setData } = formulir;
    const terbit = data.status === 'terbit';
    const [hapus, aturHapus] = useState(false);
    const halaman = konten ? `Ubah ${judul}` : `Tambah ${judul}`;

    function simpan(acara: FormEvent) {
        acara.preventDefault();
        if (konten && jenis === 'galeri') {
            formulir.transform((isian) => ({ ...isian, _method: 'PUT' }));
            formulir.post(`${alamat}/${konten.id}`, { forceFormData: true });
        } else if (konten) {
            formulir.put(`${alamat}/${konten.id}`);
        } else {
            formulir.post(alamat, { forceFormData: jenis === 'galeri' });
        }
    }

    function hapusKonten() {
        if (!konten || !window.confirm(`Hapus “${konten.judul}”?`)) return;
        router.delete(`${alamat}/${konten.id}`, {
            onStart: () => aturHapus(true),
            onFinish: () => aturHapus(false),
        });
    }

    function isian(kolom: 'judul' | 'kategori' | 'lokasi' | 'format' | 'lakon' | 'ajakan' | 'teks_alternatif' | 'tautan', label: string, wajib = false) {
        return <Isian label={label} value={data[kolom]} galat={errors[kolom]} required={wajib}
            type={kolom === 'tautan' ? 'url' : 'text'} list={kolom === 'kategori' ? 'kategori-konten' : undefined}
            onChange={(acara) => setData(kolom, acara.target.value)} />;
    }

    function teks(kolom: 'ringkasan' | 'isi' | 'cocok_untuk' | 'keunggulan' | 'kebutuhan', label: string, wajib = false, baris = 4) {
        return <IsianTeks label={label} nilai={data[kolom]} galat={errors[kolom]} wajib={wajib} baris={baris}
            ubah={(nilai) => setData(kolom, nilai)} />;
    }

    return (
        <TataLetakPengelola judul={halaman} aksi={<Kembali href={alamat}>{judul}</Kembali>}>
            <form onSubmit={simpan} className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
                <div className="panel-kartu space-y-5 rounded-xl border p-5 sm:p-6">
                    {isian('judul', 'Judul', true)}
                    {jenis !== 'program' && (
                        <>
                            {isian('kategori', 'Kategori')}
                            <datalist id="kategori-konten">{kategori.map((item) => <option key={item} value={item} />)}</datalist>
                        </>
                    )}
                    {teks('ringkasan', jenis === 'galeri' ? 'Keterangan foto' : 'Ringkasan', jenis === 'wawasan' && terbit)}
                    {jenis === 'program' && (
                        <>
                            {teks('isi', 'Deskripsi program', terbit, 5)}
                            <div className="formulir-ganda">
                                {teks('cocok_untuk', 'Cocok untuk (satu per baris)')}
                                {teks('keunggulan', 'Keunggulan (satu per baris)')}
                                {teks('kebutuhan', 'Kebutuhan umum (satu per baris)')}
                                {isian('ajakan', 'Teks ajakan diskusi WhatsApp')}
                            </div>
                        </>
                    )}
                    {jenis === 'jadwal' && (
                        <div className="formulir-ganda">
                            <Isian label="Tanggal" type="date" min="1900-01-01" max="2099-12-31" required={terbit}
                                value={data.tanggal} galat={errors.tanggal} onChange={(acara) => setData('tanggal', acara.target.value)} />
                            {isian('lokasi', 'Lokasi', terbit)}
                            {isian('format', 'Format pementasan')}
                            {isian('lakon', 'Lakon')}
                        </div>
                    )}
                    {jenis === 'galeri' && (
                        <>
                            {konten?.foto && (
                                <div className="panel-batas overflow-hidden rounded-lg border p-2">
                                    <img src={konten.foto} alt={konten.teks_alternatif || konten.judul} className="foto-kelola rounded-md" />
                                </div>
                            )}
                            <Isian label={konten?.foto ? 'Ganti foto (JPG, PNG, WebP)' : 'Foto (JPG, PNG, WebP)'} type="file"
                                required={terbit && !konten?.foto} accept="image/jpeg,image/png,image/webp"
                                galat={errors.berkas} onChange={(acara) => setData('berkas', acara.target.files?.[0] ?? null)} />
                            {formulir.progress && <progress aria-label="Progres unggah" value={formulir.progress.percentage ?? 0} max="100" className="w-full" />}
                            {isian('teks_alternatif', 'Teks alternatif foto')}
                        </>
                    )}
                    {jenis === 'video' && isian('tautan', 'Tautan video (HTTPS)', terbit)}
                    {jenis === 'wawasan' && teks('isi', 'Isi lengkap tulisan', false, 14)}
                </div>

                <aside className="panel-kartu space-y-5 rounded-xl border p-5 lg:sticky lg:top-6">
                    <h2 className="panel-batas border-b pb-3 text-sm font-bold">Publikasi</h2>
                    <Kolom label="Status publikasi" galat={errors.status}>
                        {(id, deskripsi) => (
                            <select className="isian" id={id} value={data.status} aria-describedby={deskripsi}
                                onChange={(acara) => setData('status', acara.target.value === 'terbit' ? 'terbit' : 'draf')}>
                                <option value="draf">Simpan sebagai draf</option>
                                <option value="terbit">Terbitkan di situs</option>
                            </select>
                        )}
                    </Kolom>
                    {jenis !== 'jadwal' && (
                        <Isian label="Urutan tampil (0 paling awal)" type="number" min={0} max={10000} required
                            value={data.urutan} galat={errors.urutan} onChange={(acara) => setData('urutan', acara.target.value)} />
                    )}
                    <div className="panel-batas flex flex-col gap-2.5 border-t pt-4">
                        <Simpan sedang={formulir.processing} penuh>{terbit ? 'Simpan dan terbitkan' : 'Simpan draf'}</Simpan>
                        {konten && (
                            <button className="tombol-hapus w-full justify-center" type="button" onClick={hapusKonten} disabled={hapus || formulir.processing}>
                                <Trash2 size={15} aria-hidden="true" /> {hapus ? 'Menghapus…' : 'Hapus konten'}
                            </button>
                        )}
                    </div>
                </aside>
            </form>
        </TataLetakPengelola>
    );
}
