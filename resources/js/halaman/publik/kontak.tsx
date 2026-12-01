import { Mail, MapPin } from 'lucide-react';
import { BagianPublik, JudulPublik, TataLetakPublik, TautanLuar, whatsapp } from '../../komponen/publik';
import type { PropertiPublik } from '../../tipe';

export default function Kontak(properti: PropertiPublik) {
    const { halaman, sanggar } = properti;
    const peta = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sanggar.alamat)}`;
    const media = [
        ['Instagram', sanggar.instagram, sanggar.tautan_instagram],
        ['Twitter', sanggar.twitter, sanggar.tautan_twitter],
        ['Facebook', sanggar.facebook, sanggar.tautan_facebook],
    ].filter(([, akun]) => akun);

    return (
        <TataLetakPublik {...properti}>
            <JudulPublik judul={halaman.judul} pengantar={halaman.pengantar} />
            <div className="wadah isi-katalog">
                <div className="susun-kontak">
                    <section>
                        <h2>Narahubung</h2>
                        <dl className="daftar-kontak">
                            <div><dt>Nama</dt><dd>{sanggar.narahubung}</dd></div>
                            <div>
                                <dt>WhatsApp</dt>
                                <dd>
                                    <TautanLuar href={whatsapp(sanggar.nomor_whatsapp, `Halo ${sanggar.nama}, saya ingin bertanya tentang kerja sama atau pementasan.`)}>{sanggar.tampilan_whatsapp}</TautanLuar>
                                </dd>
                            </div>
                            <div>
                                <dt>Surel</dt>
                                <dd><a className="tautan-aksi" href={`mailto:${sanggar.email}`}><Mail size={17} aria-hidden="true" />{sanggar.email}</a></dd>
                            </div>
                        </dl>
                        {sanggar.keperluan.length > 0 && (
                            <div className="keperluan-kontak">
                                <h3>Keperluan</h3>
                                <ul className="butir-budaya">{sanggar.keperluan.map((item, i) => <li key={i}>{item}</li>)}</ul>
                            </div>
                        )}
                    </section>
                    <section className="alamat-kontak">
                        <MapPin size={25} aria-hidden="true" />
                        <h2>Alamat Sanggar</h2>
                        <address>{sanggar.alamat}</address>
                        <TautanLuar href={peta} tombol>Buka Google Maps</TautanLuar>
                    </section>
                    {media.length > 0 && (
                        <section className="media-kontak">
                            <h2>Media Sosial</h2>
                            <dl className="daftar-kontak">
                                {media.map(([nama, akun, tautan]) => (
                                    <div key={nama}><dt>{nama}</dt><dd>{tautan ? <TautanLuar href={tautan}>{akun}</TautanLuar> : akun}</dd></div>
                                ))}
                            </dl>
                        </section>
                    )}
                </div>
                {halaman.bagian.map((bagian, i) => <BagianPublik bagian={bagian} key={i} />)}
            </div>
        </TataLetakPublik>
    );
}
