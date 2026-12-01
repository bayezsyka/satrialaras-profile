import { Link } from '@inertiajs/react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import {
    BarisAgenda, DaftarWawasan, JudulPublik, NavigasiHalaman, TataLetakPublik,
    TautanLuar, whatsapp,
} from '../../komponen/publik';
import type { KontenPublik, JenisKonten, Paginasi, PropertiPublik } from '../../tipe';

type Properti = PropertiPublik & {
    jenis: JenisKonten;
    katalog: Paginasi<KontenPublik>;
    kategori: string[];
    kategori_aktif: string | null;
    hari_ini: string;
};

const pesanKosong: Record<JenisKonten, string> = {
    jadwal: 'Belum ada agenda yang diumumkan.',
    layanan: 'Belum ada layanan yang ditampilkan.',
    galeri: 'Belum ada foto yang diterbitkan.',
    video: 'Belum ada video yang diterbitkan.',
    wawasan: 'Belum ada tulisan yang diterbitkan.',
};

function Layanan({ data, nomor, nama }: { data: KontenPublik[]; nomor: string; nama: string }) {
    return (
        <div className="susun-layanan">
            {data.map((item) => {
                const rincian = [
                    { label: 'Cocok untuk', nilai: item.cocok_untuk },
                    { label: 'Keunggulan', nilai: item.keunggulan },
                    { label: 'Kebutuhan umum', nilai: item.kebutuhan },
                ].filter(({ nilai }) => nilai?.length);

                return (
                    <article key={item.slug} id={item.slug}>
                        <h2>{item.judul}</h2>
                        {item.ringkasan && <p className="ringkasan-layanan">{item.ringkasan}</p>}
                        {item.isi && <p>{item.isi}</p>}
                        {rincian.length > 0 && (
                            <details className="rincian-layanan">
                                <summary>Rincian layanan <ChevronDown size={17} aria-hidden="true" /></summary>
                                <div>
                                    {rincian.map(({ label, nilai }) => (
                                        <div key={label}>
                                            <h3>{label}</h3>
                                            <ul className="butir-budaya">{nilai?.map((x, i) => <li key={i}>{x}</li>)}</ul>
                                        </div>
                                    ))}
                                </div>
                            </details>
                        )}
                        <TautanLuar href={whatsapp(nomor, `Halo ${nama}, saya ingin bertanya tentang layanan ${item.judul} untuk acara saya.`)}>
                            {item.ajakan || 'Tanyakan layanan ini'}
                        </TautanLuar>
                    </article>
                );
            })}
        </div>
    );
}

export default function Katalog({ jenis, katalog, kategori, kategori_aktif, hari_ini, ...properti }: Properti) {
    const { halaman, sanggar } = properti;
    const data = katalog.data;
    const mendatang = jenis === 'jadwal' ? data.filter((item) => item.tanggal && item.tanggal >= hari_ini) : [];
    const arsip = jenis === 'jadwal' ? data.filter((item) => item.tanggal && item.tanggal < hari_ini) : [];

    return (
        <TataLetakPublik {...properti}>
            <JudulPublik judul={halaman.judul} pengantar={halaman.pengantar} />
            <div className="wadah isi-katalog">
                {kategori.length > 1 && (
                    <nav className="penyaring-publik" aria-label="Kategori">
                        <Link href={`/${jenis}`} aria-current={!kategori_aktif ? 'page' : undefined} preserveScroll>Semua</Link>
                        {kategori.map((item) => (
                            <Link key={item} href={`/${jenis}?kategori=${encodeURIComponent(item)}`} aria-current={kategori_aktif === item ? 'page' : undefined} preserveScroll>
                                {item}
                            </Link>
                        ))}
                    </nav>
                )}

                {data.length === 0 && <p className="keadaan-kosong">{pesanKosong[jenis]}</p>}

                {jenis === 'layanan' && <Layanan data={data} nomor={sanggar.nomor_whatsapp} nama={sanggar.nama} />}
                {jenis === 'jadwal' && data.length > 0 && (
                    <>
                        {(katalog.current_page === 1 || mendatang.length > 0) && (
                            <section className="kelompok-agenda">
                                <h2>Agenda Mendatang</h2>
                                {mendatang.length > 0 ? <BarisAgenda data={mendatang} /> : <p className="keadaan-kosong">Belum ada agenda mendatang yang diumumkan.</p>}
                            </section>
                        )}
                        {arsip.length > 0 && <section className="kelompok-agenda"><h2>Arsip Kegiatan</h2><BarisAgenda data={arsip} /></section>}
                    </>
                )}

                {jenis === 'galeri' && (
                    <div className="susun-galeri">
                        {data.map((item) => item.foto && (
                            <figure key={item.slug}>
                                <a className="tautan-foto" href={item.foto} target="_blank" rel="noopener noreferrer" aria-label={`Buka foto ${item.judul}`}>
                                    <img src={item.foto} alt={item.teks_alternatif || item.judul} loading="lazy" decoding="async" />
                                    <ExternalLink size={17} aria-hidden="true" />
                                </a>
                                <figcaption>
                                    {item.kategori && <p className="teks-meta">{item.kategori}</p>}
                                    <h2>{item.judul}</h2>
                                    {item.ringkasan && <p>{item.ringkasan}</p>}
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                )}

                {jenis === 'video' && (
                    <div className="susun-wawasan">
                        {data.map((item) => item.tautan && (
                            <article key={item.slug}>
                                {item.kategori && <p className="teks-meta">{item.kategori}</p>}
                                <h2>{item.judul}</h2>
                                {item.ringkasan && <p>{item.ringkasan}</p>}
                                <TautanLuar href={item.tautan}>Tonton video</TautanLuar>
                            </article>
                        ))}
                    </div>
                )}
                {jenis === 'wawasan' && <DaftarWawasan data={data} tingkat="h2" />}
                <NavigasiHalaman data={katalog} />
            </div>
        </TataLetakPublik>
    );
}
