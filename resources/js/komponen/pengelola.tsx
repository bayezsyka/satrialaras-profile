import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowUpRight,
    BookOpen,
    Calendar,
    Image,
    LayoutDashboard,
    LogOut,
    Menu,
    Moon,
    Settings,
    Sun,
    Theater,
    Video,
    X,
} from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import type { ComponentType, InputHTMLAttributes, ReactNode } from 'react';

type ItemNavigasi = {
    path: string;
    label: string;
    ikon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
};

type GrupNavigasi = {
    judul: string;
    item: ItemNavigasi[];
};

const grupNavigasi: GrupNavigasi[] = [
    {
        judul: 'Utama',
        item: [
            { path: '', label: 'Ringkasan', ikon: LayoutDashboard },
        ],
    },
    {
        judul: 'Kelola Situs',
        item: [
            { path: '/program', label: 'Program', ikon: Theater },
            { path: '/jadwal', label: 'Jadwal', ikon: Calendar },
            { path: '/galeri', label: 'Galeri', ikon: Image },
            { path: '/video', label: 'Video', ikon: Video },
            { path: '/wawasan', label: 'Artikel Wawasan', ikon: BookOpen },
        ],
    },
    {
        judul: 'Pengaturan',
        item: [
            { path: '/pengaturan', label: 'Kontak & Sanggar', ikon: Settings },
        ],
    },
];

const KUNCI_CIUT = 'sanggar.panel.ciut';
const KUNCI_TEMA = 'sanggar.panel.tema';

function bacaPenyimpanan(kunci: string): string | null {
    if (typeof window === 'undefined') {
        return null;
    }

    try {
        return window.localStorage.getItem(kunci);
    } catch {
        return null;
    }
}

function tulisPenyimpanan(kunci: string, nilai: string): void {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        window.localStorage.setItem(kunci, nilai);
    } catch {
        // Abaikan jika penyimpanan peramban dibatasi.
    }
}

function inisialNama(nama?: string): string {
    if (!nama) return 'P';
    return nama
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((kata) => kata[0]?.toUpperCase() ?? '')
        .join('') || 'P';
}

function SidebarPengelola({
    terbuka,
    tutup,
    ciut,
    ubahCiut,
    jalur,
    pengelola,
    temaGelap,
    ubahTema,
}: {
    terbuka: boolean;
    tutup: () => void;
    ciut: boolean;
    ubahCiut: () => void;
    jalur: string;
    pengelola?: { nama: string; email?: string };
    temaGelap: boolean;
    ubahTema: () => void;
}) {
    const [disorot, aturDisorot] = useState(false);
    const [grupTertutup, aturGrupTertutup] = useState<Record<string, boolean>>({});
    const ciutVisual = ciut && !disorot;
    const akunAktif = jalur === '/pengelola/akun';

    function tutupSaatPilih() {
        if (terbuka) {
            tutup();
        }
    }

    return (
        <>
            <div
                aria-hidden="true"
                onClick={tutup}
                className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity lg:hidden ${
                    terbuka ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
            />

            <aside
                aria-label="Navigasi pengelola"
                onMouseEnter={() => ciut && aturDisorot(true)}
                onMouseLeave={() => ciut && aturDisorot(false)}
                className={`panel-sidebar fixed inset-y-0 left-0 z-50 flex flex-col border-r transition-all duration-300 ease-in-out lg:translate-x-0 ${
                    terbuka ? 'translate-x-0 shadow-xl' : '-translate-x-full'
                } ${ciutVisual ? 'w-16' : 'w-64'} ${ciut && disorot ? 'shadow-2xl' : ''}`}
            >
                <div className="panel-batas flex h-14 shrink-0 items-center border-b px-2">
                    <div className="flex h-full w-full items-center">
                        <Link
                            href="/pengelola"
                            onClick={tutupSaatPilih}
                            className={`flex items-center gap-2.5 overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out ${
                                ciutVisual ? 'pointer-events-none max-w-0 pl-0 opacity-0' : 'max-w-[176px] pl-2 opacity-100'
                            }`}
                        >
                            <img src="/aset/tanda-sanggar.svg" alt="" width="28" height="28" className="h-7 w-7 shrink-0 rounded-lg" />
                            <span className="truncate text-sm font-bold tracking-tight">Satria Laras</span>
                        </Link>
                        <div className={`flex items-center ${ciutVisual ? 'w-12 justify-center' : 'ml-auto'}`}>
                            <button
                                type="button"
                                onClick={() => {
                                    aturDisorot(false);
                                    ubahCiut();
                                }}
                                aria-label={ciut ? 'Perluas sidebar' : 'Ciutkan sidebar'}
                                aria-expanded={!ciut}
                                title={ciut ? 'Perluas sidebar' : 'Ciutkan sidebar'}
                                className="panel-tombol-hantu hidden h-9 w-9 items-center justify-center rounded-lg transition lg:flex"
                            >
                                <Menu className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                onClick={tutup}
                                aria-label="Tutup navigasi"
                                className="panel-tombol-hantu flex h-11 w-11 items-center justify-center rounded-lg transition lg:hidden"
                            >
                                <X className="h-4 w-4" aria-hidden="true" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-x-hidden overflow-y-auto px-2 py-3.5">
                    <nav className="space-y-4" aria-label="Menu utama pengelola">
                        {grupNavigasi.map((grup) => {
                            const tertutup = !!grupTertutup[grup.judul];

                            return (
                                <section key={grup.judul}>
                                    <button
                                        type="button"
                                        tabIndex={ciutVisual ? -1 : undefined}
                                        aria-expanded={!tertutup}
                                        onClick={() =>
                                            aturGrupTertutup((sebelum) => ({
                                                ...sebelum,
                                                [grup.judul]: !sebelum[grup.judul],
                                            }))
                                        }
                                        className="panel-grup-tajuk mb-1 flex h-5 w-full items-center px-2 text-left text-xs font-semibold transition"
                                    >
                                        <span
                                            className={`overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out ${
                                                ciutVisual ? 'pointer-events-none max-w-0 opacity-0' : 'max-w-[160px] opacity-100'
                                            }`}
                                        >
                                            {grup.judul}
                                        </span>
                                        {!ciutVisual && (
                                            <span className="ml-auto font-mono text-xs" aria-hidden="true">
                                                {tertutup ? '+' : '−'}
                                            </span>
                                        )}
                                    </button>

                                    {!tertutup && (
                                        <div className="space-y-0.5">
                                            {grup.item.map((item) => {
                                                const href = `/pengelola${item.path}`;
                                                const aktif = jalur === href || (item.path !== '' && jalur.startsWith(`${href}/`));
                                                const Ikon = item.ikon;

                                                return (
                                                    <Link
                                                        key={href}
                                                        href={href}
                                                        onClick={tutupSaatPilih}
                                                        aria-current={aktif ? 'page' : undefined}
                                                        title={ciutVisual ? item.label : undefined}
                                                        className={`group relative flex h-11 items-center rounded-lg transition-colors lg:h-10 ${
                                                            aktif ? 'panel-nav-aktif' : 'panel-nav-item'
                                                        }`}
                                                    >
                                                        <span className="flex h-11 w-12 shrink-0 items-center justify-center lg:h-10">
                                                            <Ikon className="h-[18px] w-[18px]" aria-hidden={true} />
                                                        </span>
                                                        <span
                                                            className={`overflow-hidden pr-2.5 text-sm whitespace-nowrap transition-all duration-300 ease-in-out ${
                                                                aktif ? 'font-semibold' : 'font-medium'
                                                            } ${
                                                                ciutVisual ? 'pointer-events-none max-w-0 opacity-0' : 'max-w-[160px] opacity-100'
                                                            }`}
                                                        >
                                                            {item.label}
                                                        </span>
                                                    </Link>
                                                );
                                            })}
                                        </div>
                                    )}
                                </section>
                            );
                        })}
                    </nav>
                </div>

                <div className="panel-footer shrink-0 space-y-0.5 border-t p-2">
                    <button
                        type="button"
                        onClick={ubahTema}
                        aria-pressed={temaGelap}
                        title={ciutVisual ? (temaGelap ? 'Mode Terang' : 'Mode Gelap') : undefined}
                        className="panel-utilitas-hantu flex h-11 w-full items-center rounded-lg text-sm font-medium transition lg:h-9"
                    >
                        <span className="flex h-11 w-12 shrink-0 items-center justify-center lg:h-9">
                            {temaGelap ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
                        </span>
                        <span
                            className={`overflow-hidden pr-2.5 whitespace-nowrap transition-all duration-300 ease-in-out ${
                                ciutVisual ? 'pointer-events-none max-w-0 opacity-0' : 'max-w-[160px] opacity-100'
                            }`}
                        >
                            {temaGelap ? 'Mode Terang' : 'Mode Gelap'}
                        </span>
                    </button>

                    <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        title={ciutVisual ? 'Lihat Situs' : undefined}
                        className="panel-utilitas-hantu flex h-11 items-center rounded-lg text-sm font-medium transition lg:h-9"
                    >
                        <span className="flex h-11 w-12 shrink-0 items-center justify-center lg:h-9">
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span
                            className={`overflow-hidden pr-2.5 whitespace-nowrap transition-all duration-300 ease-in-out ${
                                ciutVisual ? 'pointer-events-none max-w-0 opacity-0' : 'max-w-[160px] opacity-100'
                            }`}
                        >
                            Lihat Situs
                        </span>
                    </a>

                    <Link
                        href="/pengelola/keluar"
                        as="button"
                        method="post"
                        title={ciutVisual ? 'Keluar' : undefined}
                        className="panel-keluar-hantu flex h-11 w-full items-center rounded-lg text-sm font-medium transition lg:h-9"
                    >
                        <span className="flex h-11 w-12 shrink-0 items-center justify-center lg:h-9">
                            <LogOut className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span
                            className={`overflow-hidden pr-2.5 whitespace-nowrap transition-all duration-300 ease-in-out ${
                                ciutVisual ? 'pointer-events-none max-w-0 opacity-0' : 'max-w-[160px] opacity-100'
                            }`}
                        >
                            Keluar
                        </span>
                    </Link>

                    <div className="panel-batas mt-1.5 border-t pt-1.5">
                        <Link
                            href="/pengelola/akun"
                            onClick={tutupSaatPilih}
                            aria-current={akunAktif ? 'page' : undefined}
                            title={ciutVisual ? (pengelola?.nama || 'Akun') : undefined}
                            className={`flex h-11 items-center rounded-lg transition lg:h-11 ${
                                akunAktif ? 'panel-nav-aktif' : 'panel-utilitas-hantu'
                            }`}
                        >
                            <span className="flex h-11 w-12 shrink-0 items-center justify-center">
                                <span className="panel-avatar inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold">
                                    {inisialNama(pengelola?.nama)}
                                </span>
                            </span>
                            <div
                                className={`flex flex-col justify-center overflow-hidden pr-2.5 text-left whitespace-nowrap transition-all duration-300 ease-in-out ${
                                    ciutVisual ? 'pointer-events-none max-w-0 opacity-0' : 'max-w-[160px] opacity-100'
                                }`}
                            >
                                <span className="truncate text-xs font-semibold leading-tight">{pengelola?.nama || 'Pengelola'}</span>
                                <span className={`truncate text-[11px] leading-tight ${akunAktif ? 'opacity-85' : 'panel-teks-muda'}`}>
                                    {pengelola?.email || 'Pengaturan akun'}
                                </span>
                            </div>
                        </Link>
                    </div>
                </div>
            </aside>
        </>
    );
}

function TopbarSeluler({
    judul,
    terbuka,
    bukaMenu,
}: {
    judul: string;
    terbuka: boolean;
    bukaMenu: () => void;
}) {
    return (
        <header className="panel-topbar sticky top-0 z-30 border-b backdrop-blur-md transition-colors lg:hidden">
            <div className="flex h-14 items-center justify-between gap-4 px-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                    <button
                        type="button"
                        onClick={bukaMenu}
                        aria-label="Buka navigasi"
                        aria-expanded={terbuka}
                        className="panel-tombol-hantu flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-transparent transition active:scale-95"
                    >
                        <Menu className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <div className="panel-teks-muda flex min-w-0 items-center gap-2 text-xs">
                        <span className="shrink-0 font-semibold">Pengelola</span>
                        <span aria-hidden="true">/</span>
                        <span className="panel-teks-utama truncate font-bold">
                            {judul || 'Ringkasan'}
                        </span>
                    </div>
                </div>
            </div>
        </header>
    );
}

function TajukHalaman({ judul, aksi }: { judul: string; aksi?: ReactNode }) {
    return (
        <div className="panel-tajuk panel-batas mb-6 flex flex-col gap-3 border-b pb-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <h1 className="text-2xl font-bold tracking-tight">{judul}</h1>
            {aksi && (
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {aksi}
                </div>
            )}
        </div>
    );
}

export function TataLetakPengelola({ judul, children, aksi }: { judul: string; children: ReactNode; aksi?: ReactNode }) {
    const { props, url } = usePage<{ pesan?: string; pengelola?: { nama: string; email?: string } }>();
    const jalur = url.split('?')[0];
    const [terbukaSeluler, aturTerbukaSeluler] = useState(false);

    // Inisialisasi sinkron dari localStorage agar bebas kedip saat muat ulang.
    const [ciut, aturCiut] = useState(() => bacaPenyimpanan(KUNCI_CIUT) === 'true');
    const [temaGelap, aturTemaGelap] = useState(() => bacaPenyimpanan(KUNCI_TEMA) === 'gelap');

    function ubahCiut() {
        aturCiut((sebelum) => {
            const berikut = !sebelum;
            tulisPenyimpanan(KUNCI_CIUT, String(berikut));
            return berikut;
        });
    }

    function ubahTema() {
        aturTemaGelap((sebelum) => {
            const berikut = !sebelum;
            tulisPenyimpanan(KUNCI_TEMA, berikut ? 'gelap' : 'terang');
            return berikut;
        });
    }

    useEffect(() => {
        if (!terbukaSeluler) {
            return;
        }

        function tanganiTombol(acara: KeyboardEvent) {
            if (acara.key === 'Escape') {
                aturTerbukaSeluler(false);
            }
        }

        window.addEventListener('keydown', tanganiTombol);
        return () => window.removeEventListener('keydown', tanganiTombol);
    }, [terbukaSeluler]);

    return (
        <div className="panel min-h-screen antialiased transition-colors duration-200" data-tema={temaGelap ? 'gelap' : 'terang'}>
            <Head title={`${judul} | Pengelola Sanggar`}>
                <meta head-key="robots" name="robots" content="noindex, nofollow" />
            </Head>
            <a className="lewati" href="#isi-panel">Lewati ke isi utama</a>

            <SidebarPengelola
                terbuka={terbukaSeluler}
                tutup={() => aturTerbukaSeluler(false)}
                ciut={ciut}
                ubahCiut={ubahCiut}
                jalur={jalur}
                pengelola={props.pengelola}
                temaGelap={temaGelap}
                ubahTema={ubahTema}
            />

            <div className={`flex min-h-screen flex-col transition-[padding] duration-300 ${ciut ? 'lg:pl-16' : 'lg:pl-64'}`}>
                <TopbarSeluler judul={judul} terbuka={terbukaSeluler} bukaMenu={() => aturTerbukaSeluler(true)} />

                <main id="isi-panel" tabIndex={-1} className="panel-utama flex-1 px-4 py-6 sm:px-6 lg:px-8">
                    <div className="mx-auto w-full max-w-6xl">
                        <TajukHalaman judul={judul} aksi={aksi} />
                        {props.pesan && <p className="pesan-simpan" role="status">{props.pesan}</p>}
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}

export function Kembali({ href, children }: { href: string; children: ReactNode }) {
    return (
        <Link href={href} className="tombol-sekunder">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{children}</span>
        </Link>
    );
}

export function Kolom({ label, galat, children }: { label: string; galat?: string; children: (id: string, deskripsi?: string) => ReactNode }) {
    const id = useId();
    const deskripsi = galat ? `${id}-galat` : undefined;

    return (
        <div className="kolom-formulir">
            <label htmlFor={id}>{label}</label>
            {children(id, deskripsi)}
            {galat && <p id={deskripsi} className="pesan-galat">{galat}</p>}
        </div>
    );
}

type PropertiInput = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
    label: string;
    galat?: string;
};

export function Isian({ label, galat, ...input }: PropertiInput) {
    return (
        <Kolom label={label} galat={galat}>
            {(id, deskripsi) => (
                <input {...input} className="isian" id={id} aria-invalid={!!galat} aria-describedby={deskripsi}
                    onWheel={input.type === 'number' ? (acara) => acara.currentTarget.blur() : undefined} />
            )}
        </Kolom>
    );
}

export function IsianTeks({ label, nilai, ubah, galat, baris = 4, wajib = false }: {
    label: string; nilai: string; ubah: (nilai: string) => void; galat?: string; baris?: number; wajib?: boolean;
}) {
    return (
        <Kolom label={label} galat={galat}>
            {(id, deskripsi) => (
                <textarea className="isian" id={id} value={nilai} onChange={(acara) => ubah(acara.target.value)}
                    rows={baris} required={wajib} aria-invalid={!!galat} aria-describedby={deskripsi} />
            )}
        </Kolom>
    );
}

export function Simpan({ sedang, children = 'Simpan', penuh = false }: { sedang: boolean; children?: ReactNode; penuh?: boolean }) {
    return (
        <button type="submit" className={`tombol ${penuh ? 'w-full justify-center' : ''}`} disabled={sedang}>
            {sedang ? 'Menyimpan…' : children}
        </button>
    );
}

export function StatusKonten({ status }: { status: 'draf' | 'terbit' }) {
    const terbit = status === 'terbit';

    return (
        <span className="status-konten inline-flex items-center gap-1.5" data-status={status}>
            <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${terbit ? 'bg-current' : 'bg-current opacity-80'}`} />
            {terbit ? 'Terbit' : 'Draf'}
        </span>
    );
}
