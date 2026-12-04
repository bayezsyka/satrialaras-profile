import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Calendar,
    ChevronDown,
    MapPin,
    Menu,
    X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { KontenPublik, LinimasaItem, Paginasi, PropertiPublik } from '../tipe';

const profil = [
    ['tentang', 'Tentang Sanggar'],
    ['ki-haryo', 'Ki Haryo'],
];
const media = [
    ['galeri', 'Galeri'],
    ['video', 'Video'],
    ['wawasan', 'Wawasan'],
];

function MenuPublik({ aktif, tutupSeluler }: { aktif: string; tutupSeluler?: () => void }) {
    function tautan([slug, label]: string[]) {
        return (
            <Link
                key={slug}
                href={`/${slug}`}
                aria-current={aktif === slug ? 'page' : undefined}
                onClick={(acara) => {
                    let rincian = acara.currentTarget.closest('details');
                    while (rincian) {
                        rincian.open = false;
                        rincian = rincian.parentElement?.closest('details') ?? null;
                    }
                    tutupSeluler?.();
                }}
            >
                {label}
            </Link>
        );
    }

    function kelompok(label: string, daftar: string[][]) {
        return (
            <details className="nav-kelompok" data-aktif={daftar.some(([slug]) => slug === aktif)}>
                <summary>{label}<ChevronDown size={14} aria-hidden="true" /></summary>
                <div>{daftar.map(tautan)}</div>
            </details>
        );
    }

    return (
        <>
            {kelompok('Profil', profil)}
            {tautan(['wayang-santri', 'Wayang Santri'])}
            {tautan(['layanan', 'Layanan'])}
            {tautan(['jadwal', 'Jadwal'])}
            {kelompok('Media', media)}
            {tautan(['kontak', 'Kontak'])}
        </>
    );
}

export function TataLetakPublik({ slug, sanggar, seo, children }: PropertiPublik & { children: ReactNode }) {
    const kepalaRef = useRef<HTMLElement>(null);
    const [menuTerbuka, aturMenuTerbuka] = useState(false);

    useEffect(() => {
        function tutupDropdown() {
            kepalaRef.current?.querySelectorAll('details.nav-kelompok[open]').forEach((el) => {
                (el as HTMLDetailsElement).open = false;
            });
        }

        function saatKlikLuar(acara: MouseEvent) {
            if (kepalaRef.current && !kepalaRef.current.contains(acara.target as Node)) {
                tutupDropdown();
            }
        }

        function saatTombol(acara: KeyboardEvent) {
            if (acara.key === 'Escape') {
                tutupDropdown();
                aturMenuTerbuka(false);
            }
        }

        document.addEventListener('click', saatKlikLuar);
        window.addEventListener('keydown', saatTombol);
        return () => {
            document.removeEventListener('click', saatKlikLuar);
            window.removeEventListener('keydown', saatTombol);
        };
    }, []);

    return (
        <div className="flex min-h-screen flex-col bg-[#fcf9f2] text-[#202924]">
            <Head title={seo.judul}>
                <meta head-key="deskripsi" name="description" content={seo.deskripsi} />
                <link head-key="kanonis" rel="canonical" href={seo.kanonis} />
                <meta head-key="og-judul" property="og:title" content={seo.judul} />
                <meta head-key="og-deskripsi" property="og:description" content={seo.deskripsi} />
                <meta head-key="og-url" property="og:url" content={seo.kanonis} />
            </Head>
            <a className="lewati" href="#isi-utama">Lewati ke isi utama</a>
            <header ref={kepalaRef} className="kepala-publik sticky top-0 z-30 border-b border-[#ded3c4] bg-[#fcf9f2]/92 backdrop-blur-md">
                <div className="wadah kepala-publik-isi">
                    <Link href="/" className="identitas" aria-current={slug === 'beranda' ? 'page' : undefined}>
                        <img src="/aset/tanda-sanggar.svg" alt="" width="40" height="40" className="rounded-xl" />
                        <span>Sanggar Putra<br /><strong>Satria Laras</strong></span>
                    </Link>
                    <nav className="nav-publik" aria-label="Navigasi utama">
                        <MenuPublik aktif={slug} />
                    </nav>
                    <button
                        type="button"
                        onClick={() => aturMenuTerbuka((sebelum) => !sebelum)}
                        aria-label={menuTerbuka ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                        aria-expanded={menuTerbuka}
                        className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#ded3c4] bg-[#fcf9f2] px-3 text-sm font-semibold text-[#202924] transition hover:bg-[#f1e9da] md:hidden"
                    >
                        {menuTerbuka ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
                        <span>Menu</span>
                    </button>
                </div>
                {menuTerbuka && (
                    <nav
                        aria-label="Navigasi seluler"
                        className="nav-seluler-panel border-t border-[#ded3c4] bg-[#fcf9f2] px-4 py-3 md:hidden"
                    >
                        <div className="wadah flex flex-col divide-y divide-[#ded3c4]">
                            <MenuPublik aktif={slug} tutupSeluler={() => aturMenuTerbuka(false)} />
                        </div>
                    </nav>
                )}
            </header>
            <main id="isi-utama" tabIndex={-1} className="flex-1">{children}</main>
            <footer className="kaki-publik mt-auto">
                <div className="wadah py-12 sm:py-14">
                    <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 md:grid-cols-[1.35fr_1fr_auto]">
                        <div>
                            <Link href="/" className="identitas">
                                <img src="/aset/tanda-sanggar.svg" alt="" width="40" height="40" className="rounded-xl" />
                                <span>{sanggar.nama}</span>
                            </Link>
                            <p className="font-tajuk mt-4 max-w-md text-2xl italic text-[#f5e8d2]">{sanggar.semboyan}</p>
                        </div>
                        <div className="space-y-3 text-sm text-[#e7e8dd]">
                            <p className="font-semibold text-[#f5e8d2]">Alamat Sanggar</p>
                            <div className="flex items-start gap-2.5">
                                <MapPin size={17} className="mt-0.5 shrink-0 text-[#f0c58f]" aria-hidden="true" />
                                <address className="leading-relaxed">{sanggar.alamat}</address>
                            </div>
                        </div>
                        <nav aria-label="Tautan kaki halaman" className="flex flex-col gap-1 text-sm">
                            <p className="mb-1 font-semibold text-[#f5e8d2]">Tautan</p>
                            <Link href="/tentang" className="inline-flex min-h-10 items-center text-[#e7e8dd] hover:text-[#f0c58f]">Tentang Sanggar</Link>
                            <Link href="/wayang-santri" className="inline-flex min-h-10 items-center text-[#e7e8dd] hover:text-[#f0c58f]">Wayang Santri</Link>
                            <Link href="/layanan" className="inline-flex min-h-10 items-center text-[#e7e8dd] hover:text-[#f0c58f]">Layanan</Link>
                            <Link href="/jadwal" className="inline-flex min-h-10 items-center text-[#e7e8dd] hover:text-[#f0c58f]">Jadwal</Link>
                            <Link href="/kontak" className="inline-flex min-h-10 items-center text-[#e7e8dd] hover:text-[#f0c58f]">Kontak</Link>
                        </nav>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#c7cfc8]">
                        <p>{sanggar.nama} · {sanggar.kabupaten}</p>
                        <p>{sanggar.email}</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export function JudulPublik({ judul, pengantar, children }: { judul: string; pengantar?: string | null; children?: ReactNode }) {
    return (
        <header className="tajuk-halaman border-b border-[#ded3c4] bg-[#f1e9da]/75 py-12 sm:py-16">
            <div className="wadah">
                <h1 className="font-tajuk max-w-3xl text-4xl leading-[1.04] font-medium tracking-tight text-[#202924] sm:text-5xl lg:text-6xl">
                    {judul}
                </h1>
                {pengantar && (
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4b554d] sm:text-lg">
                        {pengantar}
                    </p>
                )}
                {children && <div className="mt-6 flex flex-wrap items-center gap-3">{children}</div>}
            </div>
        </header>
    );
}

export function TautanAksi({ href, children, tombol = false }: { href: string; children: ReactNode; tombol?: boolean }) {
    return (
        <Link className={tombol ? 'tombol' : 'tautan-aksi'} href={href}>
            {children}<ArrowRight size={17} aria-hidden="true" />
        </Link>
    );
}

export function TautanLuar({ href, children, tombol = false }: { href: string; children: ReactNode; tombol?: boolean }) {
    return (
        <a className={tombol ? 'tombol' : 'tautan-aksi'} href={href} target="_blank" rel="noopener noreferrer">
            {children}<ArrowUpRight size={17} aria-hidden="true" />
        </a>
    );
}

export function whatsapp(nomor: string, pesan: string) {
    return `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
}

export function tanggalPanjang(tanggal: string) {
    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${tanggal}T00:00:00Z`));
}

function bagianTanggal(tanggal: string) {
    const d = new Date(`${tanggal}T00:00:00Z`);
    return {
        hari: new Intl.DateTimeFormat('id-ID', { day: '2-digit', timeZone: 'UTC' }).format(d),
        bulanTahun: new Intl.DateTimeFormat('id-ID', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d),
    };
}

export function BarisAgenda({ data }: { data: KontenPublik[] }) {
    return (
        <ul className="divide-y divide-[#ded3c4] overflow-hidden rounded-2xl border border-[#ded3c4] bg-[#fffdf8]">
            {data.map((acara) => {
                const tgl = acara.tanggal ? bagianTanggal(acara.tanggal) : null;
                const tag = [acara.kategori, acara.format, acara.lakon].filter(
                    (nilai, i, daftar) => nilai && daftar.indexOf(nilai) === i,
                );

                return (
                    <li key={acara.slug} className="grid grid-cols-1 gap-4 p-5 transition-colors hover:bg-[#f7f2e7] sm:grid-cols-[96px_minmax(0,1fr)] sm:items-start sm:gap-6 sm:p-6">
                        {tgl ? (
                            <time
                                dateTime={acara.tanggal ?? undefined}
                                className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#ded3c4] bg-[#f1e9da] px-3.5 py-2 text-[#202924] sm:w-full sm:flex-col sm:gap-0.5 sm:py-3 sm:text-center"
                            >
                                <span className="font-tajuk text-2xl leading-none font-semibold text-[#9b462b] sm:text-3xl">{tgl.hari}</span>
                                <span className="text-xs font-semibold text-[#4b554d]">{tgl.bulanTahun}</span>
                            </time>
                        ) : (
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#ded3c4] bg-[#f1e9da] text-[#9b462b]">
                                <Calendar size={18} aria-hidden="true" />
                            </div>
                        )}
                        <div className="min-w-0">
                            <h3 className="font-tajuk text-xl leading-snug font-medium text-[#202924] sm:text-2xl">{acara.judul}</h3>
                            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-medium text-[#4b554d]">
                                {acara.lokasi && (
                                    <span className="inline-flex items-center gap-1.5 text-sm text-[#4b554d]">
                                        <MapPin size={14} className="text-[#9b462b]" aria-hidden="true" /> {acara.lokasi}
                                    </span>
                                )}
                                {tag.map((nilai) => (
                                    <span key={nilai} className="rounded-md border border-[#ded3c4] bg-[#f1e9da]/70 px-2.5 py-0.5 text-xs font-semibold text-[#202924]">
                                        {nilai}
                                    </span>
                                ))}
                            </div>
                            {acara.ringkasan && (
                                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#4b554d]">{acara.ringkasan}</p>
                            )}
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}

export function DaftarWawasan({ data, tingkat: Tajuk = 'h3' }: { data: KontenPublik[]; tingkat?: 'h2' | 'h3' }) {
    return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.map((artikel) => (
                <article
                    key={artikel.slug}
                    className="flex flex-col justify-between rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6 transition hover:border-[#9b462b]/60"
                >
                    <div>
                        {artikel.kategori && (
                            <p className="text-xs font-semibold text-[#9b462b]">{artikel.kategori}</p>
                        )}
                        <Tajuk className="font-tajuk mt-2 text-2xl leading-snug font-medium text-[#202924]">
                            {artikel.judul}
                        </Tajuk>
                        {artikel.ringkasan && (
                            <p className="mt-3 text-sm leading-relaxed text-[#4b554d]">{artikel.ringkasan}</p>
                        )}
                    </div>
                    {artikel.punya_isi && (
                        <div className="mt-5 pt-3">
                            <TautanAksi href={`/wawasan/${artikel.slug}`}>Baca tulisan</TautanAksi>
                        </div>
                    )}
                </article>
            ))}
        </div>
    );
}

export function LinimasaPublik({ item }: { item: LinimasaItem[] }) {
    return (
        <ol className="relative space-y-6 border-l border-[#ded3c4] pl-6">
            {item.map((entri, indeks) => (
                <li key={indeks} className="relative">
                    <span
                        aria-hidden="true"
                        className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-[#fcf9f2] bg-[#9b462b]"
                    />
                    <p className="text-xs font-semibold text-[#9b462b]">{entri.periode}</p>
                    <h3 className="font-tajuk mt-1 text-xl font-medium text-[#202924] sm:text-2xl">{entri.judul}</h3>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4b554d] sm:text-base">{entri.keterangan}</p>
                </li>
            ))}
        </ol>
    );
}

export function NavigasiHalaman({ data }: { data: Paginasi<unknown> }) {
    if (data.last_page < 2 && !data.prev_page_url) return null;

    return (
        <nav className="paginasi" aria-label="Navigasi halaman">
            {data.prev_page_url && <Link href={data.prev_page_url}><ArrowLeft size={16} aria-hidden="true" /> Sebelumnya</Link>}
            <span>Halaman {data.current_page} dari {data.last_page}</span>
            {data.next_page_url && <Link href={data.next_page_url}>Berikutnya <ArrowRight size={16} aria-hidden="true" /></Link>}
        </nav>
    );
}
