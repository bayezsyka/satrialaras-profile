import { Head, Link } from '@inertiajs/react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, MapPin, Menu } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Bagian, KontenPublik, Paginasi, PropertiPublik } from '../tipe';

const profil = [
    ['tentang', 'Tentang Sanggar'],
    ['ki-haryo', 'Ki Haryo'],
];
const media = [
    ['galeri', 'Galeri'],
    ['video', 'Video'],
    ['wawasan', 'Wawasan'],
];

function MenuPublik({ aktif }: { aktif: string }) {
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

export function TataLetakPublik({ halaman, sanggar, seo, children }: PropertiPublik & { children: ReactNode }) {
    return (
        <>
            <Head title={seo.judul}>
                <meta head-key="deskripsi" name="description" content={seo.deskripsi} />
                <link head-key="kanonis" rel="canonical" href={seo.kanonis} />
                <meta head-key="og-judul" property="og:title" content={seo.judul} />
                <meta head-key="og-deskripsi" property="og:description" content={seo.deskripsi} />
                <meta head-key="og-url" property="og:url" content={seo.kanonis} />
            </Head>
            <a className="lewati" href="#isi-utama">Lewati ke isi utama</a>
            <header className="kepala-publik">
                <div className="wadah kepala-publik-isi">
                    <Link href="/" className="identitas" aria-current={halaman.slug === 'beranda' ? 'page' : undefined}>
                        <img src="/aset/tanda-sanggar.svg" alt="" width="40" height="40" />
                        <span>Sanggar Putra<br /><strong>Satria Laras</strong></span>
                    </Link>
                    <nav className="nav-publik" aria-label="Navigasi utama">
                        <MenuPublik aktif={halaman.slug} />
                    </nav>
                    <details className="nav-seluler">
                        <summary><Menu size={19} aria-hidden="true" /> Menu</summary>
                        <nav aria-label="Navigasi seluler"><MenuPublik aktif={halaman.slug} /></nav>
                    </details>
                </div>
            </header>
            <main id="isi-utama" tabIndex={-1}>{children}</main>
            <footer className="kaki-publik">
                <div className="wadah kaki-isi">
                    <div>
                        <Link href="/" className="identitas">
                            <img src="/aset/tanda-sanggar.svg" alt="" width="40" height="40" />
                            <span>{sanggar.nama}</span>
                        </Link>
                        <p className="font-tajuk mt-5 text-2xl italic">{sanggar.semboyan}</p>
                    </div>
                    <div className="kaki-alamat">
                        <MapPin size={18} aria-hidden="true" />
                        <address>{sanggar.alamat}</address>
                    </div>
                    <nav aria-label="Tautan kaki halaman" className="kaki-tautan">
                        <Link href="/tentang">Tentang Sanggar</Link>
                        <Link href="/layanan">Layanan</Link>
                        <Link href="/kontak">Kontak</Link>
                    </nav>
                </div>
            </footer>
        </>
    );
}

export function JudulPublik({ judul, pengantar, children }: { judul: string; pengantar?: string | null; children?: ReactNode }) {
    return (
        <header className="tajuk-halaman">
            <div className="wadah">
                <h1>{judul}</h1>
                {pengantar && <p>{pengantar}</p>}
                {children}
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

export function BarisAgenda({ data }: { data: KontenPublik[] }) {
    return (
        <ul className="baris-agenda">
            {data.map((acara) => (
                <li key={acara.slug}>
                    {acara.tanggal && <time dateTime={acara.tanggal}>{tanggalPanjang(acara.tanggal)}</time>}
                    <div>
                        <h3>{acara.judul}</h3>
                        <div className="meta-agenda">
                            {acara.lokasi && <span><MapPin size={15} aria-hidden="true" /> {acara.lokasi}</span>}
                            {[acara.kategori, acara.format, acara.lakon].filter((nilai, i, daftar) =>
                                nilai && daftar.indexOf(nilai) === i,
                            ).map((nilai) => <span key={nilai}>{nilai}</span>)}
                        </div>
                        {acara.ringkasan && <p>{acara.ringkasan}</p>}
                    </div>
                </li>
            ))}
        </ul>
    );
}

export function DaftarWawasan({ data, tingkat: Tajuk = 'h3' }: { data: KontenPublik[]; tingkat?: 'h2' | 'h3' }) {
    return (
        <div className="susun-wawasan">
            {data.map((artikel) => (
                <article key={artikel.slug}>
                    {artikel.kategori && <p className="teks-meta">{artikel.kategori}</p>}
                    <Tajuk>{artikel.judul}</Tajuk>
                    {artikel.ringkasan && <p>{artikel.ringkasan}</p>}
                    {artikel.punya_isi && <TautanAksi href={`/wawasan/${artikel.slug}`}>Baca tulisan</TautanAksi>}
                </article>
            ))}
        </div>
    );
}

export function BagianPublik({ bagian }: { bagian: Bagian }) {
    return (
        <section className="bagian-editorial">
            <h2>{bagian.judul}</h2>
            {bagian.jenis === 'narasi' && (
                <div className="alur-teks">{bagian.entri.map(({ teks }, urutan) => teks && <p key={urutan}>{teks}</p>)}</div>
            )}
            {bagian.jenis === 'daftar' && (
                <ul className="butir-budaya">{bagian.entri.map(({ teks }, urutan) => teks && <li key={urutan}>{teks}</li>)}</ul>
            )}
            {(bagian.jenis === 'linimasa' || bagian.jenis === 'entri') && (
                <div className={bagian.jenis === 'linimasa' ? 'susun-linimasa' : 'susun-entri'}>
                    {bagian.entri.map(({ judul, waktu, teks, butir }, urutan) => (
                        <article key={urutan}>
                            {waktu && <p className="teks-meta">{waktu}</p>}
                            {judul && <h3>{judul}</h3>}
                            {teks && <p>{teks}</p>}
                            {!!butir?.length && <ul className="butir-budaya">{butir.filter(Boolean).map((nilai, i) => <li key={i}>{nilai}</li>)}</ul>}
                        </article>
                    ))}
                </div>
            )}
        </section>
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

export function TautanKeBagian({ id, children }: { id: string; children: ReactNode }) {
    return <a className="tautan-aksi" href={`#${id}`}>{children}<ArrowDown size={16} aria-hidden="true" /></a>;
}
