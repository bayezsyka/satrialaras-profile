import { Link } from '@inertiajs/react';
import {
    BookOpen,
    Calendar,
    ChevronRight,
    Image,
    Plus,
    Theater,
    Video,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { StatusKonten, TataLetakPengelola } from '../../komponen/pengelola';
import { tanggalPanjang } from '../../komponen/publik';
import type { JenisKonten } from '../../tipe';

type Ringkasan = { jenis: JenisKonten; label: string; terbit: number; draf: number };
type AgendaMendatang = { id: number; judul: string; tanggal: string | null; lokasi: string | null; status: 'draf' | 'terbit' };
type PembaruanTerakhir = {
    id: number;
    jenis: JenisKonten;
    label_jenis: string;
    judul: string;
    status: 'draf' | 'terbit';
    diperbarui: string | null;
};

type Properti = {
    ringkasan: Ringkasan[];
    agenda_mendatang: AgendaMendatang[];
    pembaruan_terakhir: PembaruanTerakhir[];
};

const ikonJenis: Record<JenisKonten, ComponentType<{ className?: string; 'aria-hidden'?: boolean }>> = {
    program: Theater,
    jadwal: Calendar,
    galeri: Image,
    video: Video,
    wawasan: BookOpen,
};

function chipTanggal(tanggal: string) {
    const d = new Date(`${tanggal}T00:00:00Z`);
    return {
        hari: new Intl.DateTimeFormat('id-ID', { day: '2-digit', timeZone: 'UTC' }).format(d),
        bulan: new Intl.DateTimeFormat('id-ID', { month: 'short', timeZone: 'UTC' }).format(d),
    };
}

export default function Beranda({ ringkasan, agenda_mendatang, pembaruan_terakhir }: Properti) {
    return (
        <TataLetakPengelola
            judul="Ringkasan"
            aksi={
                <Link href="/pengelola/wawasan/tambah" className="tombol">
                    <Plus size={16} aria-hidden="true" /> Tulis artikel
                </Link>
            }
        >
            <section aria-labelledby="isi-situs">
                <h2 id="isi-situs" className="mb-3 text-base font-bold">Isi situs</h2>
                <ul className="panel-kartu panel-daftar-baris grid divide-y rounded-xl border px-4 sm:grid-cols-2 sm:divide-y-0 xl:grid-cols-5 xl:px-2">
                    {ringkasan.map((item) => {
                        const Ikon = ikonJenis[item.jenis];

                        return (
                            <li key={item.jenis} className="min-w-0">
                                <Link href={`/pengelola/${item.jenis}`}
                                    className="panel-baris group flex items-start gap-3 px-2 py-4 sm:px-3">
                                    <Ikon className="panel-tautan mt-0.5 h-4 w-4 shrink-0" aria-hidden={true} />
                                    <div className="min-w-0">
                                        <span className="block text-sm font-semibold group-hover:underline">
                                            {item.jenis === 'wawasan' ? 'Artikel Wawasan' : item.label}
                                        </span>
                                        <span className="panel-teks-muda mt-1 block text-xs tabular-nums">
                                            {item.terbit} terbit · {item.draf} draf
                                        </span>
                                    </div>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </section>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <section className="panel-kartu overflow-hidden rounded-xl border lg:col-span-7">
                    <div className="panel-batas flex items-center justify-between gap-3 border-b px-5 py-3.5">
                        <h2 className="text-sm font-bold">Agenda Mendatang</h2>
                        <Link href="/pengelola/jadwal" className="panel-tautan text-xs font-semibold hover:underline">
                            Kelola jadwal
                        </Link>
                    </div>
                    {agenda_mendatang.length > 0 ? (
                        <ul className="panel-daftar-baris divide-y">
                            {agenda_mendatang.map((item) => {
                                const tgl = item.tanggal ? chipTanggal(item.tanggal) : null;

                                return (
                                    <li key={item.id}>
                                        <Link
                                            href={`/pengelola/jadwal/${item.id}/ubah`}
                                            className="panel-baris flex items-center justify-between gap-4 px-5 py-3.5 transition-colors"
                                        >
                                            <div className="flex min-w-0 items-center gap-3.5">
                                                {tgl ? (
                                                    <div className="panel-chip-tanggal flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg border text-center">
                                                        <span className="text-sm leading-none font-bold tabular-nums">{tgl.hari}</span>
                                                        <span className="panel-teks-muda mt-0.5 text-[10px] font-semibold">{tgl.bulan}</span>
                                                    </div>
                                                ) : (
                                                    <span className="panel-ikon-wadah inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg">
                                                        <Calendar className="h-4 w-4" aria-hidden="true" />
                                                    </span>
                                                )}
                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-semibold">{item.judul}</p>
                                                    <p className="panel-teks-muda mt-0.5 truncate text-xs">
                                                        {[item.tanggal && tanggalPanjang(item.tanggal), item.lokasi].filter(Boolean).join(' · ')}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex shrink-0 items-center gap-2.5">
                                                <StatusKonten status={item.status} />
                                                <ChevronRight className="panel-teks-muda h-4 w-4" aria-hidden="true" />
                                            </div>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <div className="px-5 py-10 text-center">
                            <p className="panel-teks-muda text-sm">Belum ada agenda pementasan mendatang.</p>
                            <Link href="/pengelola/jadwal/tambah" className="tombol mt-4">
                                <Plus size={15} aria-hidden="true" /> Tambah jadwal
                            </Link>
                        </div>
                    )}
                </section>

                <section className="panel-kartu overflow-hidden rounded-xl border lg:col-span-5">
                    <div className="panel-batas flex items-center justify-between gap-3 border-b px-5 py-3.5">
                        <h2 className="text-sm font-bold">Pembaruan Terakhir</h2>
                    </div>
                    {pembaruan_terakhir.length > 0 ? (
                        <ul className="panel-daftar-baris divide-y">
                            {pembaruan_terakhir.map((item) => (
                                <li key={`${item.jenis}-${item.id}`}>
                                    <Link
                                        href={`/pengelola/${item.jenis}/${item.id}/ubah`}
                                        className="panel-baris flex items-center justify-between gap-3 px-5 py-3 transition-colors"
                                    >
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold">{item.judul}</p>
                                            <p className="panel-teks-muda mt-0.5 text-xs">{item.label_jenis}</p>
                                        </div>
                                        <StatusKonten status={item.status} />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="px-5 py-10 text-center">
                            <p className="panel-teks-muda text-sm">Belum ada konten yang ditambahkan.</p>
                        </div>
                    )}
                </section>
            </div>
        </TataLetakPengelola>
    );
}
