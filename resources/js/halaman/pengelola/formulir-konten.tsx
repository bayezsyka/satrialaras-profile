import { router, useForm } from '@inertiajs/react';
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
    const halaman = konten ? 'Ubah konten' : 'Tambah konten';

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
            <form className="formulir" onSubmit={simpan}>
                {isian('judul', 'Judul', true)}
                {jenis !== 'layanan' && (
                    <>
                        {isian('kategori', 'Kategori')}
                        <datalist id="kategori-konten">{kategori.map((item) => <option key={item} value={item} />)}</datalist>
                    </>
                )}
                {teks('ringkasan', jenis === 'galeri' ? 'Keterangan foto' : 'Ringkasan', jenis === 'wawasan' && terbit)}
                {jenis === 'layanan' && (
                    <>
                        {teks('isi', 'Deskripsi layanan', terbit, 5)}
                        <div className="formulir-ganda">
                            {teks('cocok_untuk', 'Cocok untuk (satu per baris)')}
                            {teks('keunggulan', 'Keunggulan (satu per baris)')}
                            {teks('kebutuhan', 'Kebutuhan umum (satu per baris)')}
                            {isian('ajakan', 'Teks tombol WhatsApp')}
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
                        {konten?.foto && <img src={konten.foto} alt={konten.teks_alternatif || konten.judul} className="foto-kelola" />}
                        <Isian label={konten?.foto ? 'Ganti foto (JPG, PNG, WebP)' : 'Foto (JPG, PNG, WebP)'} type="file"
                            required={terbit && !konten?.foto} accept="image/jpeg,image/png,image/webp"
                            galat={errors.berkas} onChange={(acara) => setData('berkas', acara.target.files?.[0] ?? null)} />
                        {formulir.progress && <progress aria-label="Progres unggah" value={formulir.progress.percentage ?? 0} max="100" />}
                        {isian('teks_alternatif', 'Teks alternatif foto')}
                    </>
                )}
                {jenis === 'video' && isian('tautan', 'Tautan video (HTTPS)', terbit)}
                {jenis === 'wawasan' && teks('isi', 'Isi lengkap tulisan', false, 12)}

                <div className="formulir-ganda">
                    <Kolom label="Status publikasi" galat={errors.status}>
                        {(id, deskripsi) => (
                            <select className="isian" id={id} value={data.status} aria-describedby={deskripsi}
                                onChange={(acara) => setData('status', acara.target.value === 'terbit' ? 'terbit' : 'draf')}>
                                <option value="draf">Simpan sebagai draf</option><option value="terbit">Terbitkan di situs</option>
                            </select>
                        )}
                    </Kolom>
                    {jenis !== 'jadwal' && (
                        <Isian label="Urutan tampil (0 paling awal)" type="number" min={0} max={10000} required
                            value={data.urutan} galat={errors.urutan} onChange={(acara) => setData('urutan', acara.target.value)} />
                    )}
                </div>
                <div className="aksi-formulir">
                    <Simpan sedang={formulir.processing}>{terbit ? 'Simpan dan terbitkan' : 'Simpan draf'}</Simpan>
                    {konten && (
                        <button className="tombol-hapus" type="button" onClick={hapusKonten} disabled={hapus || formulir.processing}>
                            {hapus ? 'Menghapus…' : 'Hapus konten'}
                        </button>
                    )}
                </div>
            </form>
        </TataLetakPengelola>
    );
}
