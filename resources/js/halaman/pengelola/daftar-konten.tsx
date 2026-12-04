import { Link, router } from '@inertiajs/react';
import { ChevronRight, Plus, RotateCcw, Search } from 'lucide-react';
import type { FormEvent } from 'react';
import { StatusKonten, TataLetakPengelola } from '../../komponen/pengelola';
import { NavigasiHalaman, tanggalPanjang } from '../../komponen/publik';
import type { JenisKonten, Paginasi } from '../../tipe';

type Baris = {
    id: number;
    judul: string;
    kategori: string | null;
    status: 'draf' | 'terbit';
    tanggal: string | null;
    lokasi: string | null;
    foto: string | null;
    penulis: string | null;
    tanggal_terbit: string | null;
};

type Properti = { jenis: JenisKonten; judul: string; katalog: Paginasi<Baris>; cari: string; status: string };

const opsiStatus = [
    { nilai: '', label: 'Semua' },
    { nilai: 'terbit', label: 'Terbit' },
    { nilai: 'draf', label: 'Draf' },
];

const aksiTambah: Record<JenisKonten, string> = {
    program: 'Tambah program',
    jadwal: 'Tambah agenda',
    galeri: 'Tambah foto',
    video: 'Tambah video',
    wawasan: 'Tulis artikel',
};

export default function DaftarKonten({ jenis, judul, katalog, cari, status }: Properti) {
    const alamat = `/pengelola/${jenis}`;
    const tersaring = cari !== '' || status !== '';
    const tajuk = jenis === 'wawasan' ? 'Artikel Wawasan' : judul;

    function saring(acara: FormEvent<HTMLFormElement>) {
        acara.preventDefault();
        const isian = new FormData(acara.currentTarget);
        const kata = String(isian.get('cari') ?? '').trim();
        router.get(alamat, { ...(kata && { cari: kata }), ...(status && { status }) });
    }

    return (
        <TataLetakPengelola
            judul={tajuk}
            aksi={<Link href={`${alamat}/tambah`} className="tombol"><Plus size={16} aria-hidden="true" /> {aksiTambah[jenis]}</Link>}
        >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
                <nav className="panel-batas flex flex-wrap items-center gap-1 border-b" aria-label="Status publikasi">
                    {opsiStatus.map((opsi) => {
                        const aktif = status === opsi.nilai;
                        const parameter = new URLSearchParams();
                        if (cari) parameter.set('cari', cari);
                        if (opsi.nilai) parameter.set('status', opsi.nilai);
                        const kueri = parameter.toString();

                        return (
                            <Link key={opsi.label} href={alamat + (kueri ? `?${kueri}` : '')} aria-current={aktif ? 'page' : undefined}
                                className={`inline-flex min-h-11 items-center border-b-2 px-3 text-sm font-semibold ${aktif
                                    ? 'panel-tautan border-current'
                                    : 'panel-teks-muda border-transparent hover:underline'}`}>
                                {opsi.label}
                            </Link>
                        );
                    })}
                </nav>

                <form key={cari} onSubmit={saring} action={alamat} role="search" aria-label="Cari konten"
                    className="flex w-full min-w-0 items-center gap-2 sm:w-auto">
                    <input type="hidden" name="status" value={status} />
                    <div className="relative min-w-0 flex-1 sm:w-56">
                        <Search className="panel-teks-muda pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" aria-hidden="true" />
                        <input type="search" name="cari" defaultValue={cari} maxLength={100} aria-label="Cari judul"
                            placeholder="Cari judul…" className="isian pl-9" />
                    </div>
                    <button type="submit" className="tombol-sekunder">Cari</button>
                    {tersaring && (
                        <Link href={alamat} className="tombol-sekunder" title="Hapus penyaringan" aria-label="Hapus penyaringan">
                            <RotateCcw size={15} aria-hidden="true" />
                        </Link>
                    )}
                </form>
            </div>

            <div className="panel-kartu overflow-hidden rounded-xl border">
                {katalog.data.length > 0 ? (
                    <ul className="panel-daftar-baris divide-y">
                        {katalog.data.map((item) => {
                            const tanggal = jenis === 'wawasan' ? item.tanggal_terbit : jenis === 'jadwal' ? item.tanggal : null;
                            const keterangan = jenis === 'jadwal'
                                ? [tanggal && tanggalPanjang(tanggal), item.lokasi]
                                : [item.kategori, item.penulis, tanggal && tanggalPanjang(tanggal)];
                            const meta = keterangan.filter(Boolean).join(' · ');

                            return (
                                <li key={item.id}>
                                    <Link href={`${alamat}/${item.id}/ubah`}
                                        className="panel-baris group flex items-center justify-between gap-3 px-4 py-3.5 sm:gap-5 sm:px-5">
                                        <div className="flex min-w-0 items-center gap-3">
                                            {item.foto && (
                                                <img src={item.foto} alt="" loading="lazy" className="hidden h-11 w-16 shrink-0 rounded-md object-cover sm:block" />
                                            )}
                                            <div className="min-w-0">
                                                <p className="font-semibold group-hover:underline">{item.judul}</p>
                                                {meta && <p className="panel-teks-muda mt-0.5 text-sm">{meta}</p>}
                                            </div>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
                                            <StatusKonten status={item.status} />
                                            <ChevronRight size={16} className="panel-teks-muda hidden sm:block" aria-hidden="true" />
                                        </div>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                ) : (
                    <div className="px-5 py-10">
                        <p className="panel-teks-muda text-sm">
                            {tersaring ? 'Tidak ada hasil yang cocok.' : `Belum ada ${tajuk.toLowerCase()}.`}
                        </p>
                    </div>
                )}
                {katalog.total > 0 && (
                    <p className="panel-batas panel-teks-muda border-t px-4 py-3 text-sm sm:px-5">
                        {katalog.total} {jenis === 'wawasan' ? 'artikel' : 'entri'}
                    </p>
                )}
            </div>

            <NavigasiHalaman data={katalog} />
        </TataLetakPengelola>
    );
}
