import { Link, router } from '@inertiajs/react';
import { Pencil, Plus, RotateCcw, Search } from 'lucide-react';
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
};

type Properti = { jenis: JenisKonten; judul: string; katalog: Paginasi<Baris>; cari: string; status: string };

const opsiStatus = [
    { nilai: '', label: 'Semua' },
    { nilai: 'terbit', label: 'Terbit' },
    { nilai: 'draf', label: 'Draf' },
];

export default function DaftarKonten({ jenis, judul, katalog, cari, status }: Properti) {
    const alamat = `/pengelola/${jenis}`;
    const tersaring = cari !== '' || status !== '';

    function saring(acara: FormEvent<HTMLFormElement>) {
        acara.preventDefault();
        const isian = new FormData(acara.currentTarget);
        const kata = String(isian.get('cari') ?? '').trim();
        router.get(alamat, {
            ...(kata !== '' ? { cari: kata } : {}),
            ...(status !== '' ? { status } : {}),
        });
    }

    function pilihStatus(nilai: string) {
        router.get(alamat, {
            ...(cari !== '' ? { cari } : {}),
            ...(nilai !== '' ? { status: nilai } : {}),
        });
    }

    return (
        <TataLetakPengelola
            judul={judul}
            aksi={
                <Link href={`${alamat}/tambah`} className="tombol">
                    <Plus size={16} aria-hidden="true" /> Tambah {judul}
                </Link>
            }
        >
            <div className="panel-kartu overflow-hidden rounded-xl border">
                <div className="panel-batas flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="panel-segmen inline-flex w-fit rounded-lg border p-1" role="group" aria-label="Saring status">
                        {opsiStatus.map((opsi) => {
                            const aktif = status === opsi.nilai;

                            return (
                                <button
                                    key={opsi.label}
                                    type="button"
                                    onClick={() => pilihStatus(opsi.nilai)}
                                    aria-pressed={aktif}
                                    className={`min-h-9 rounded-md px-3 text-xs font-semibold transition sm:min-h-8 ${
                                        aktif ? 'panel-segmen-aktif shadow-xs' : 'panel-teks-muda hover:opacity-80'
                                    }`}
                                >
                                    {opsi.label}
                                </button>
                            );
                        })}
                    </div>

                    <form key={cari} onSubmit={saring} action={alamat} className="flex w-full items-center gap-2 sm:w-auto">
                        <div className="relative flex-1 sm:w-64">
                            <Search className="panel-teks-muda pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" aria-hidden="true" />
                            <input
                                type="search"
                                name="cari"
                                defaultValue={cari}
                                maxLength={100}
                                aria-label="Cari judul"
                                placeholder="Cari judul…"
                                className="isian pl-9"
                            />
                        </div>
                        <button type="submit" className="tombol-sekunder">Cari</button>
                        {tersaring && (
                            <Link href={alamat} className="tombol-sekunder" title="Atur ulang penyaringan" aria-label="Atur ulang penyaringan">
                                <RotateCcw size={15} aria-hidden="true" />
                            </Link>
                        )}
                    </form>
                </div>

                {katalog.data.length ? (
                    <>
                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full border-collapse text-left text-sm">
                                <thead>
                                    <tr className="panel-tabel-kepala panel-batas border-b text-xs font-semibold">
                                        <th className="px-5 py-3">Judul</th>
                                        <th className="px-4 py-3">{jenis === 'jadwal' ? 'Tanggal & Lokasi' : 'Kategori'}</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-5 py-3 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="panel-daftar-baris divide-y">
                                    {katalog.data.map((item) => (
                                        <tr key={item.id} className="panel-baris transition-colors">
                                            <td className="px-5 py-3.5">
                                                <Link href={`${alamat}/${item.id}/ubah`} className="flex items-center gap-3 font-semibold hover:underline">
                                                    {item.foto && (
                                                        <img
                                                            src={item.foto}
                                                            alt=""
                                                            className="h-10 w-14 shrink-0 rounded-md object-cover"
                                                        />
                                                    )}
                                                    <span className="line-clamp-2">{item.judul}</span>
                                                </Link>
                                            </td>
                                            <td className="panel-teks-muda px-4 py-3.5">
                                                {jenis === 'jadwal'
                                                    ? [item.tanggal && tanggalPanjang(item.tanggal), item.lokasi].filter(Boolean).join(' · ') || '-'
                                                    : item.kategori || 'Umum'}
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <StatusKonten status={item.status} />
                                            </td>
                                            <td className="px-5 py-3.5 text-right">
                                                <Link href={`${alamat}/${item.id}/ubah`} className="tombol-sekunder">
                                                    <Pencil size={14} aria-hidden="true" /> Ubah
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <ul className="panel-daftar-baris divide-y md:hidden">
                            {katalog.data.map((item) => {
                                const meta = jenis === 'jadwal'
                                    ? [item.tanggal && tanggalPanjang(item.tanggal), item.lokasi].filter(Boolean).join(' · ')
                                    : item.kategori;

                                return (
                                    <li key={item.id}>
                                        <Link
                                            href={`${alamat}/${item.id}/ubah`}
                                            className="panel-baris flex items-center justify-between gap-3 px-4 py-3.5 transition-colors"
                                        >
                                            <div className="flex min-w-0 items-center gap-3">
                                                {item.foto && (
                                                    <img src={item.foto} alt="" className="h-11 w-14 shrink-0 rounded-md object-cover" />
                                                )}
                                                <div className="min-w-0">
                                                    <p className="truncate font-semibold">{item.judul}</p>
                                                    {meta && <p className="panel-teks-muda mt-0.5 truncate text-xs">{meta}</p>}
                                                </div>
                                            </div>
                                            <StatusKonten status={item.status} />
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </>
                ) : (
                    <div className="px-5 py-12 text-center">
                        <p className="panel-teks-muda text-sm">
                            {tersaring
                                ? `Tidak ada ${judul.toLowerCase()} yang sesuai dengan penyaringan.`
                                : `Belum ada data ${judul.toLowerCase()}.`}
                        </p>
                        <div className="mt-4 flex justify-center gap-3">
                            {tersaring ? (
                                <Link href={alamat} className="tombol-sekunder">Atur ulang penyaringan</Link>
                            ) : (
                                <Link href={`${alamat}/tambah`} className="tombol">
                                    <Plus size={16} aria-hidden="true" /> Tambah {judul}
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </div>

            <NavigasiHalaman data={katalog} />
        </TataLetakPengelola>
    );
}
