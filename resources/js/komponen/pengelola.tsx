import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, ArrowUpRight, LogOut } from 'lucide-react';
import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';

const navigasi = [
    ['', 'Ringkasan'],
    ['/halaman', 'Halaman'],
    ['/layanan', 'Layanan'],
    ['/jadwal', 'Jadwal'],
    ['/galeri', 'Galeri'],
    ['/video', 'Video'],
    ['/wawasan', 'Wawasan'],
    ['/pengaturan', 'Informasi Sanggar'],
    ['/akun', 'Akun'],
];

export function TataLetakPengelola({ judul, children, aksi }: { judul: string; children: ReactNode; aksi?: ReactNode }) {
    const { props, url } = usePage<{ pesan?: string; pengelola?: { nama: string } }>();
    const jalur = url.split('?')[0];

    return (
        <div className="panel">
            <Head title={`${judul} | Pengelola Sanggar`}>
                <meta head-key="robots" name="robots" content="noindex, nofollow" />
            </Head>
            <a className="lewati" href="#isi-panel">Lewati ke isi utama</a>
            <header className="panel-kepala">
                <div className="wadah">
                    <Link href="/pengelola" className="identitas">
                        <img src="/aset/tanda-sanggar.svg" alt="" width="36" height="36" />
                        <span>Pengelola Sanggar</span>
                    </Link>
                    <div className="panel-akun">
                        {props.pengelola && <span>{props.pengelola.nama}</span>}
                        <a className="tautan-aksi" href="/" target="_blank" rel="noopener noreferrer">Situs <ArrowUpRight size={16} aria-hidden="true" /></a>
                        <Link className="tombol-sekunder" href="/pengelola/keluar" as="button" method="post"><LogOut size={16} aria-hidden="true" /> Keluar</Link>
                    </div>
                </div>
            </header>
            <div className="wadah panel-isi">
                <nav className="panel-nav" aria-label="Navigasi pengelola">
                    {navigasi.map(([path, label]) => {
                        const href = `/pengelola${path}`;
                        const aktif = jalur === href || (path !== '' && jalur.startsWith(`${href}/`));

                        return <Link key={href} href={href} aria-current={aktif ? 'page' : undefined}>{label}</Link>;
                    })}
                </nav>
                <main id="isi-panel" tabIndex={-1} className="panel-utama">
                    <div className="panel-tajuk"><h1>{judul}</h1>{aksi}</div>
                    {props.pesan && <p className="pesan-simpan" role="status">{props.pesan}</p>}
                    {children}
                </main>
            </div>
        </div>
    );
}

export function Kembali({ href, children }: { href: string; children: ReactNode }) {
    return <Link href={href} className="tautan-aksi"><ArrowLeft size={16} aria-hidden="true" />{children}</Link>;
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

export function Simpan({ sedang, children = 'Simpan' }: { sedang: boolean; children?: ReactNode }) {
    return <button type="submit" className="tombol" disabled={sedang}>{sedang ? 'Menyimpan…' : children}</button>;
}

export function StatusKonten({ status }: { status: 'draf' | 'terbit' }) {
    return <span className="status-konten" data-status={status}>{status === 'terbit' ? 'Terbit' : 'Draf'}</span>;
}
