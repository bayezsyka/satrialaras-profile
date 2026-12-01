import { Link } from '@inertiajs/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { BagianPublik, BarisAgenda, DaftarWawasan, TataLetakPublik, TautanAksi, TautanKeBagian } from '../../komponen/publik';
import type { KontenPublik, PropertiPublik } from '../../tipe';

type Properti = PropertiPublik & { layanan: KontenPublik[]; agenda: KontenPublik[]; arsip: KontenPublik[]; wawasan: KontenPublik[] };

export default function Beranda({ layanan, agenda, arsip, wawasan, ...properti }: Properti) {
    const { halaman, sanggar } = properti;
    const kata = halaman.judul.match(/^(.+?,)\s+(.+)$/);

    return (
        <TataLetakPublik {...properti}>
            <section className="pembuka">
                <div className="wadah pembuka-isi">
                    <div className="pembuka-teks">
                        <h1>{kata ? <>{kata[1]} <em>{kata[2]}</em></> : halaman.judul}</h1>
                        {halaman.pengantar && <p>{halaman.pengantar}</p>}
                        <div className="pembuka-aksi">
                            <TautanAksi href="/wayang-santri" tombol>Kenali Wayang Santri</TautanAksi>
                            <TautanAksi href="/kontak">Hubungi Sanggar</TautanAksi>
                        </div>
                    </div>
                    <div className="panggung">
                        <div className="bidang-kelir" aria-hidden="true">
                            <span className="cahaya-kelir" />
                            <span className="bidang-gunungan" />
                            <span className="bidang-gunungan bidang-gunungan-dalam" />
                            <span className="bidang-gunungan bidang-gunungan-inti" />
                            <span className="tangkai-kelir" />
                        </div>
                        <div className="panggung-caption">
                            <Link href="/wayang-santri">Wayang Santri <ArrowRight size={16} aria-hidden="true" /></Link>
                            <span>{sanggar.kabupaten}</span>
                        </div>
                    </div>
                </div>
                <div className="wadah penanda-lokasi">
                    <span><MapPin size={17} aria-hidden="true" /> {sanggar.desa}, {sanggar.kecamatan}, {sanggar.kabupaten}</span>
                    <TautanKeBagian id="profil-sanggar">Jelajahi Sanggar</TautanKeBagian>
                </div>
            </section>

            <div id="profil-sanggar" className="wadah alur-editorial">
                {halaman.bagian.map((bagian, nomor) => (
                    <div key={nomor}>
                        <BagianPublik bagian={bagian} />
                        {nomor === 0 && (
                            <div className="sambungan-profil">
                                <TautanAksi href="/tentang">Profil Sanggar</TautanAksi>
                                <TautanAksi href="/ki-haryo">Profil Ki Haryo</TautanAksi>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {layanan.length > 0 && (
                <section className="bagian-pita">
                    <div className="wadah">
                        <div className="tajuk-bagian">
                            <h2>Pementasan dan Edukasi</h2>
                            <TautanAksi href="/layanan">Semua layanan</TautanAksi>
                        </div>
                        <ul className="daftar-layanan-ringkas">
                            {layanan.map((item) => (
                                <li key={item.slug}>
                                    <Link href={`/layanan#${item.slug}`}>
                                        <h3>{item.judul}</h3>
                                        <ArrowRight size={21} aria-hidden="true" />
                                        {item.ringkasan && <p>{item.ringkasan}</p>}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {(agenda.length > 0 || arsip.length > 0) && (
                <section className="wadah bagian-beranda">
                    <div className="tajuk-bagian">
                        <h2>{agenda.length ? 'Agenda Mendatang' : 'Arsip Pementasan'}</h2>
                        <TautanAksi href="/jadwal">Lihat jadwal</TautanAksi>
                    </div>
                    <BarisAgenda data={agenda.length ? agenda : arsip} />
                </section>
            )}

            {wawasan.length > 0 && (
                <section className="wadah bagian-beranda bagian-wawasan">
                    <div className="tajuk-bagian">
                        <h2>Wawasan Budaya</h2>
                        <TautanAksi href="/wawasan">Semua wawasan</TautanAksi>
                    </div>
                    <DaftarWawasan data={wawasan} />
                </section>
            )}
        </TataLetakPublik>
    );
}
