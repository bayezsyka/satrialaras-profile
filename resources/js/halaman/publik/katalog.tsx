import { Link } from '@inertiajs/react';
import { ArrowRight, ExternalLink, Maximize2, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { tajukKatalog } from '../../data/halaman-statis';
import {
    BarisAgenda, JudulPublik, NavigasiHalaman, TataLetakPublik,
    TautanLuar, whatsapp,
} from '../../komponen/publik';
import type { JenisKonten, KontenPublik, Paginasi, PropertiPublik } from '../../tipe';

type JenisKatalog = Exclude<JenisKonten, 'wawasan'>;

type Properti = PropertiPublik & {
    jenis: JenisKatalog;
    katalog: Paginasi<KontenPublik>;
    kategori: string[];
    kategori_aktif: string | null;
    hari_ini: string;
};

const pesanKosong: Record<JenisKatalog, string> = {
    jadwal: 'Belum ada agenda yang diumumkan.',
    program: 'Belum ada program sanggar yang ditampilkan.',
    galeri: 'Belum ada foto yang diterbitkan.',
    video: 'Belum ada video yang diterbitkan.',
};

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

function Program({ data, nomor, nama }: { data: KontenPublik[]; nomor: string; nama: string }) {
    return (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {data.map((item) => {
                const sorotanList = item.blok?.find((b) => b.type === 'list' && b.is_active !== false);
                const sorotanButir = sorotanList && sorotanList.type === 'list'
                    ? sorotanList.payload.items.slice(0, 3)
                    : (item.cocok_untuk?.slice(0, 3) ?? []);

                return (
                    <article
                        key={item.slug}
                        id={item.slug}
                        className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ded3c4] bg-[#fffdf8] transition hover:border-[#9b462b]/50"
                    >
                        <div>
                            {item.foto && (
                                <Link href={`/program/${item.slug}`} className="block aspect-[16/9] overflow-hidden bg-[#f1e9da]">
                                    <img
                                        src={item.foto}
                                        alt={item.teks_alternatif || item.judul}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                                    />
                                </Link>
                            )}
                            <div className="p-6 sm:p-7">
                                <Link href={`/program/${item.slug}`} className="group block">
                                    <h2 className="font-tajuk text-3xl font-medium text-[#202924] transition group-hover:text-[#9b462b]">
                                        {item.judul}
                                    </h2>
                                </Link>
                                {item.ringkasan && (
                                    <p className="mt-3 text-sm leading-relaxed text-[#4b554d] sm:text-base">{item.ringkasan}</p>
                                )}
                                {sorotanButir.length > 0 && (
                                    <div className="mt-4 flex flex-wrap gap-1.5">
                                        {sorotanButir.map((butir, i) => (
                                            <span key={i} className="rounded-full border border-[#ded3c4] bg-[#f1e9da]/60 px-3 py-1 text-xs font-medium text-[#202924]">
                                                {butir}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ded3c4] bg-[#fcf9f2] px-6 py-4 sm:px-7">
                            <Link
                                href={`/program/${item.slug}`}
                                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#9b462b] hover:underline"
                            >
                                <span>Selengkapnya</span>
                                <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                            <TautanLuar
                                href={whatsapp(nomor, `Halo ${nama}, saya ingin berdiskusi mengenai program ${item.judul} bersama Sanggar.`)}
                                tombol
                            >
                                {item.ajakan || 'Diskusikan program'}
                            </TautanLuar>
                        </div>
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
                    <p className="border-t border-garis py-6 text-tinta-muda">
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
                                    <p className="border-t border-garis py-6 text-tinta-muda">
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
                            <figure key={item.slug} className="min-w-0">
                                <button
                                    type="button"
                                    onClick={() => aturFotoAktif(item)}
                                    aria-label={`Perbesar foto ${item.judul}`}
                                    className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-kertas-tua text-left"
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
                                <figcaption className="mt-3">
                                    <h2 className="font-tajuk text-2xl font-medium text-tinta">{item.judul}</h2>
                                    {item.kategori && <p className="mt-1 text-sm font-semibold text-tembaga">{item.kategori}</p>}
                                    {item.ringkasan && <p className="mt-2 text-sm leading-relaxed text-[#4b554d]">{item.ringkasan}</p>}
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                )}

                {jenis === 'video' && data.length > 0 && (
                    <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                        {data.map((item) => {
                            if (!item.tautan) return null;
                            const yt = idYoutube(item.tautan);

                            return (
                                <article key={item.slug} className={yt ? 'min-w-0' : 'border-t border-garis pt-4'}>
                                    <a href={item.tautan} target="_blank" rel="noopener noreferrer" className="group block hover:text-tembaga">
                                        {yt && (
                                            <span className="relative mb-3 block aspect-video overflow-hidden rounded-lg bg-rimba">
                                                <img src={`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`} alt="" loading="lazy" decoding="async"
                                                    className="h-full w-full object-cover" />
                                                <span className="absolute bottom-3 left-3 inline-flex h-11 w-11 items-center justify-center rounded-md bg-kertas text-rimba">
                                                    <Play size={19} aria-hidden="true" />
                                                </span>
                                            </span>
                                        )}
                                        <h2 className="font-tajuk text-2xl font-medium">
                                            <span className="sr-only">Tonton </span>{item.judul}
                                            <ExternalLink size={14} className="ml-2 inline text-tembaga" aria-hidden="true" />
                                        </h2>
                                    </a>
                                    {item.kategori && <p className="mt-1 text-sm font-semibold text-tembaga">{item.kategori}</p>}
                                    {item.ringkasan && <p className="mt-2 text-sm leading-relaxed text-tinta-muda">{item.ringkasan}</p>}
                                </article>
                            );
                        })}
                    </div>
                )}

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
