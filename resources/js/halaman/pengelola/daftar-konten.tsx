import { Link, router } from '@inertiajs/react';
import { ArrowRight, Plus, Search } from 'lucide-react';
import type { FormEvent } from 'react';
import { Isian, Kolom, StatusKonten, TataLetakPengelola } from '../../komponen/pengelola';
import { NavigasiHalaman, tanggalPanjang } from '../../komponen/publik';
import type { JenisKonten, Paginasi } from '../../tipe';

type Baris = { id: number; judul: string; kategori: string | null; status: 'draf' | 'terbit'; tanggal: string | null };
type Properti = { jenis: JenisKonten; judul: string; katalog: Paginasi<Baris>; cari: string; status: string };

export default function DaftarKonten({ jenis, judul, katalog, cari, status }: Properti) {
    const alamat = `/pengelola/${jenis}`;

    function saring(acara: FormEvent<HTMLFormElement>) {
        acara.preventDefault();
        const isian = new FormData(acara.currentTarget);
        const kueri = Object.fromEntries(Array.from(isian.entries()).filter(([, nilai]) => nilai !== ''));
        router.get(alamat, kueri);
    }

    return (
        <TataLetakPengelola judul={judul} aksi={
            <Link href={`${alamat}/tambah`} className="tombol"><Plus size={18} aria-hidden="true" /> Tambah</Link>
        }>
            <form key={`${cari}:${status}`} onSubmit={saring} action={alamat} className="penyaring-panel">
                <Isian label="Cari judul" name="cari" type="search" defaultValue={cari} maxLength={100} />
                <Kolom label="Status">
                    {(id) => <select className="isian" id={id} name="status" defaultValue={status}>
                        <option value="">Semua status</option><option value="draf">Draf</option><option value="terbit">Terbit</option>
                    </select>}
                </Kolom>
                <button type="submit" className="tombol-sekunder"><Search size={17} aria-hidden="true" /> Tampilkan</button>
            </form>
            {katalog.data.length ? (
                <ul className="daftar-panel daftar-konten">
                    {katalog.data.map((item) => (
                        <li key={item.id}>
                            <Link href={`${alamat}/${item.id}/ubah`}>
                                <div><strong>{item.judul}</strong>
                                    <span>{[item.kategori, item.tanggal && tanggalPanjang(item.tanggal)].filter(Boolean).join(' · ')}</span>
                                </div>
                                <StatusKonten status={item.status} />
                                <ArrowRight size={17} aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : <p className="keadaan-kosong">Tidak ada konten yang ditemukan.</p>}
            <NavigasiHalaman data={katalog} />
        </TataLetakPengelola>
    );
}
