import { Link } from '@inertiajs/react';
import { Check, ExternalLink, Maximize2, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { tajukKatalog } from '../../data/halaman-statis';
import {
    BarisAgenda, DaftarWawasan, JudulPublik, NavigasiHalaman, TataLetakPublik,
    TautanLuar, whatsapp,
} from '../../komponen/publik';
import type { JenisKonten, KontenPublik, Paginasi, PropertiPublik } from '../../tipe';

type Properti = PropertiPublik & {
    jenis: JenisKonten;
    katalog: Paginasi<KontenPublik>;
    kategori: string[];
    kategori_aktif: string | null;
    hari_ini: string;
};

const pesanKosong: Record<JenisKonten, string> = {
    jadwal: 'Belum ada agenda yang diumumkan.',
    program: 'Belum ada program sanggar yang ditampilkan.',
    galeri: 'Belum ada foto yang diterbitkan.',
    video: 'Belum ada video yang diterbitkan.',
    wawasan: 'Belum ada tulisan yang diterbitkan.',
};

function idYoutube(tautan: string): string | null {
    try {
        const url = new URL(tautan);
        if (url.hostname === 'youtu.be') {
            return url.pathname.slice(1) || null;
        }
        if (url.hostname.includes('youtube.com')) {
            if (url.pathname.startsWith('/shorts/')) {
                return url.pathname.split('/')[2] || null;
            }
            return url.searchParams.get('v');
        }
    } catch {
        return null;
    }

    return null;
}

function Program({ data, nomor, nama }: { data: KontenPublik[]; nomor: string; nama: string }) {
    return (
        <div className="space-y-6">
            {data.map((item) => {
                const rincian = [
                    { label: 'Cocok untuk', nilai: item.cocok_untuk },
                    { label: 'Keunggulan', nilai: item.keunggulan },
                    { label: 'Kebutuhan umum', nilai: item.kebutuhan },
                ].filter(({ nilai }) => nilai?.length);

                return (
                    <article
                        key={item.slug}
                        id={item.slug}
                        className="rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6 sm:p-8"
                    >
                        <div className="flex flex-col justify-between gap-4 border-b border-[#ded3c4] pb-6 md:flex-row md:items-start">
                            <div className="max-w-2xl">
                                <h2 className="font-tajuk text-3xl font-medium text-[#202924] sm:text-4xl">{item.judul}</h2>
                                {item.ringkasan && (
                                    <p className="mt-2.5 text-base leading-relaxed font-semibold text-[#202924]">{item.ringkasan}</p>
                                )}
                                {item.isi && (
                                    <p className="mt-2.5 text-sm leading-relaxed text-[#4b554d] sm:text-base">{item.isi}</p>
                                )}
                            </div>
                            <div className="shrink-0">
                                <TautanLuar
                                    href={whatsapp(nomor, `Halo ${nama}, saya ingin berdiskusi mengenai program ${item.judul} bersama Sanggar.`)}
                                    tombol
                                >
                                    {item.ajakan || 'Diskusikan program ini'}
                                </TautanLuar>
                            </div>
                        </div>

                        {rincian.length > 0 && (
                            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                                {rincian.map(({ label, nilai }) => (
                                    <div key={label} className="rounded-xl border border-[#ded3c4] bg-[#f1e9da]/55 p-4">
                                        <h3 className="text-sm font-bold text-[#9b462b]">{label}</h3>
                                        <ul className="mt-3 space-y-2">
                                            {nilai?.map((x, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm leading-snug text-[#202924]">
                                                    <Check size={15} className="mt-0.5 shrink-0 text-[#203830]" aria-hidden="true" />
                                                    <span>{x}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        )}
                    </article>
                );
            })}
        </div>
    );
}

export default function Katalog({ jenis, katalog, kategori, kategori_aktif, hari_ini, ...properti }: Properti) {
    const { sanggar } = properti;
    const tajuk = tajukKatalog[jenis];
    const data = katalog.data;
    const mendatang = jenis === 'jadwal' ? data.filter((item) => item.tanggal && item.tanggal >= hari_ini) : [];
    const arsip = jenis === 'jadwal' ? data.filter((item) => item.tanggal && item.tanggal < hari_ini) : [];
    const [fotoAktif, aturFotoAktif] = useState<KontenPublik | null>(null);

    useEffect(() => {
        if (!fotoAktif) {
            return;
        }

        function saatTombol(acara: KeyboardEvent) {
            if (acara.key === 'Escape') {
                aturFotoAktif(null);
            }
        }

        window.addEventListener('keydown', saatTombol);
        return () => window.removeEventListener('keydown', saatTombol);
    }, [fotoAktif]);

    return (
        <TataLetakPublik {...properti}>
            <JudulPublik judul={tajuk.judul} pengantar={tajuk.pengantar} />
            <div className="wadah py-10 sm:py-14">
                {kategori.length > 1 && (
                    <nav className="mb-8 flex flex-wrap items-center gap-2" aria-label="Kategori">
                        <Link
                            href={`/${jenis}`}
                            aria-current={!kategori_aktif ? 'page' : undefined}
                            preserveScroll
                            className={`inline-flex min-h-11 items-center rounded-lg border px-4 text-sm font-semibold transition ${
                                !kategori_aktif
                                    ? 'border-[#203830] bg-[#203830] text-[#fcf9f2]'
                                    : 'border-[#ded3c4] bg-[#fffdf8] text-[#202924] hover:border-[#203830]'
                            }`}
                        >
                            Semua
                        </Link>
                        {kategori.map((item) => {
                            const aktif = kategori_aktif === item;

                            return (
                                <Link
                                    key={item}
                                    href={`/${jenis}?kategori=${encodeURIComponent(item)}`}
                                    aria-current={aktif ? 'page' : undefined}
                                    preserveScroll
                                    className={`inline-flex min-h-11 items-center rounded-lg border px-4 text-sm font-semibold transition ${
                                        aktif
                                            ? 'border-[#203830] bg-[#203830] text-[#fcf9f2]'
                                            : 'border-[#ded3c4] bg-[#fffdf8] text-[#202924] hover:border-[#203830]'
                                    }`}
                                >
                                    {item}
                                </Link>
                            );
                        })}
                    </nav>
                )}

                {data.length === 0 && (
                    <p className="rounded-xl border border-[#ded3c4] bg-[#fffdf8] p-6 text-sm text-[#4b554d]">
                        {pesanKosong[jenis]}
                    </p>
                )}

                {jenis === 'program' && data.length > 0 && (
                    <Program data={data} nomor={sanggar.nomor_whatsapp} nama={sanggar.nama} />
                )}

                {jenis === 'jadwal' && data.length > 0 && (
                    <div className="space-y-12">
                        {(katalog.current_page === 1 || mendatang.length > 0) && (
                            <section>
                                <h2 className="font-tajuk mb-4 text-3xl font-medium text-[#202924]">Agenda Mendatang</h2>
                                {mendatang.length > 0 ? (
                                    <BarisAgenda data={mendatang} />
                                ) : (
                                    <p className="rounded-xl border border-[#ded3c4] bg-[#fffdf8] p-6 text-sm text-[#4b554d]">
                                        Belum ada agenda mendatang yang diumumkan.
                                    </p>
                                )}
                            </section>
                        )}
                        {arsip.length > 0 && (
                            <section>
                                <h2 className="font-tajuk mb-4 text-3xl font-medium text-[#202924]">Arsip Kegiatan</h2>
                                <BarisAgenda data={arsip} />
                            </section>
                        )}
                    </div>
                )}

                {jenis === 'galeri' && data.length > 0 && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {data.map((item) => item.foto && (
                            <figure key={item.slug} className="overflow-hidden rounded-2xl border border-[#ded3c4] bg-[#fffdf8]">
                                <button
                                    type="button"
                                    onClick={() => aturFotoAktif(item)}
                                    aria-label={`Perbesar foto ${item.judul}`}
                                    className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#f1e9da] text-left"
                                >
                                    <img
                                        src={item.foto}
                                        alt={item.teks_alternatif || item.judul}
                                        loading="lazy"
                                        decoding="async"
                                        className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                                    />
                                    <span className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#fcf9f2]/95 text-[#202924] shadow-sm">
                                        <Maximize2 size={16} aria-hidden="true" />
                                    </span>
                                </button>
                                <figcaption className="p-5">
                                    {item.kategori && <p className="text-xs font-semibold text-[#9b462b]">{item.kategori}</p>}
                                    <h2 className="font-tajuk mt-1 text-2xl font-medium text-[#202924]">{item.judul}</h2>
                                    {item.ringkasan && <p className="mt-2 text-sm leading-relaxed text-[#4b554d]">{item.ringkasan}</p>}
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                )}

                {jenis === 'video' && data.length > 0 && (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {data.map((item) => {
                            if (!item.tautan) return null;
                            const yt = idYoutube(item.tautan);

                            return (
                                <article key={item.slug} className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ded3c4] bg-[#fffdf8]">
                                    <div>
                                        {yt && (
                                            <a
                                                href={item.tautan}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Tonton ${item.judul}`}
                                                className="group relative block aspect-video overflow-hidden bg-[#203830]"
                                            >
                                                <img
                                                    src={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`}
                                                    alt={item.judul}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                                                />
                                                <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/35">
                                                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#fcf9f2] text-[#9b462b] shadow-md">
                                                        <Play size={20} aria-hidden="true" />
                                                    </span>
                                                </span>
                                            </a>
                                        )}
                                        <div className="p-5">
                                            {item.kategori && <p className="text-xs font-semibold text-[#9b462b]">{item.kategori}</p>}
                                            <h2 className="font-tajuk mt-1 text-2xl font-medium text-[#202924]">{item.judul}</h2>
                                            {item.ringkasan && <p className="mt-2 text-sm leading-relaxed text-[#4b554d]">{item.ringkasan}</p>}
                                        </div>
                                    </div>
                                    <div className="px-5 pb-5">
                                        <TautanLuar href={item.tautan}>Tonton video</TautanLuar>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}

                {jenis === 'wawasan' && data.length > 0 && <DaftarWawasan data={data} tingkat="h2" />}
                <NavigasiHalaman data={katalog} />
            </div>

            {fotoAktif?.foto && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={fotoAktif.judul}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
                    onClick={() => aturFotoAktif(null)}
                >
                    <div
                        className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-[#fcf9f2] text-[#202924] shadow-2xl"
                        onClick={(acara) => acara.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-4 border-b border-[#ded3c4] px-5 py-3.5">
                            <div className="min-w-0">
                                <p className="truncate font-semibold">{fotoAktif.judul}</p>
                                {fotoAktif.kategori && <p className="text-xs text-[#9b462b]">{fotoAktif.kategori}</p>}
                            </div>
                            <div className="flex shrink-0 items-center gap-2">
                                <a
                                    href={fotoAktif.foto}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Buka berkas asli di tab baru"
                                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#ded3c4] text-[#202924] transition hover:bg-[#f1e9da]"
                                >
                                    <ExternalLink size={17} aria-hidden="true" />
                                </a>
                                <button
                                    type="button"
                                    onClick={() => aturFotoAktif(null)}
                                    aria-label="Tutup pratinjau foto"
                                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#ded3c4] text-[#202924] transition hover:bg-[#f1e9da]"
                                >
                                    <X size={18} aria-hidden="true" />
                                </button>
                            </div>
                        </div>
                        <div className="max-h-[70vh] overflow-auto bg-[#202924] p-2">
                            <img
                                src={fotoAktif.foto}
                                alt={fotoAktif.teks_alternatif || fotoAktif.judul}
                                className="mx-auto max-h-[65vh] w-auto object-contain"
                            />
                        </div>
                        {fotoAktif.ringkasan && (
                            <p className="border-t border-[#ded3c4] px-5 py-3.5 text-sm leading-relaxed text-[#4b554d]">
                                {fotoAktif.ringkasan}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </TataLetakPublik>
    );
}
