import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { tajukKatalog } from '../../data/halaman-statis';
import { JudulPublik, TataLetakPublik, TautanLuar, whatsapp } from '../../komponen/publik';
import type { PropertiPublik } from '../../tipe';

export default function Kontak(properti: PropertiPublik) {
    const { sanggar } = properti;
    const tajuk = tajukKatalog.kontak;
    const peta = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sanggar.alamat)}`;
    const media = [
        ['Instagram', sanggar.instagram, sanggar.tautan_instagram],
        ['Twitter', sanggar.twitter, sanggar.tautan_twitter],
        ['Facebook', sanggar.facebook, sanggar.tautan_facebook],
    ].filter(([, akun]) => akun);

    return (
        <TataLetakPublik {...properti}>
            <JudulPublik judul={tajuk.judul} pengantar={tajuk.pengantar} />
            <div className="wadah py-12 sm:py-16">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr]">
                    <section className="rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6 sm:p-8">
                        <h2 className="font-tajuk text-3xl font-medium text-[#202924]">Narahubung Resmi</h2>
                        <dl className="mt-6 divide-y divide-[#ded3c4]">
                            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center">
                                <dt className="text-sm font-semibold text-[#4b554d]">Narahubung</dt>
                                <dd className="font-semibold text-[#202924]">{sanggar.narahubung}</dd>
                            </div>
                            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center">
                                <dt className="text-sm font-semibold text-[#4b554d]">WhatsApp</dt>
                                <dd>
                                    <TautanLuar
                                        href={whatsapp(sanggar.nomor_whatsapp, `Halo ${sanggar.nama}, saya ingin berdiskusi mengenai program budaya atau kolaborasi bersama sanggar.`)}
                                    >
                                        {sanggar.tampilan_whatsapp}
                                    </TautanLuar>
                                </dd>
                            </div>
                            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center">
                                <dt className="text-sm font-semibold text-[#4b554d]">Surel</dt>
                                <dd>
                                    <a className="tautan-aksi break-all" href={`mailto:${sanggar.email}`}>
                                        <Mail size={16} aria-hidden="true" />
                                        {sanggar.email}
                                    </a>
                                </dd>
                            </div>
                        </dl>

                        {sanggar.keperluan.length > 0 && (
                            <div className="mt-6 border-t border-[#ded3c4] pt-6">
                                <h3 className="text-sm font-bold text-[#202924]">Keperluan yang Dapat Dihubungi</h3>
                                <ul className="mt-3 flex flex-wrap gap-2">
                                    {sanggar.keperluan.map((item, i) => (
                                        <li key={i} className="rounded-lg border border-[#ded3c4] bg-[#f1e9da]/70 px-3 py-1.5 text-sm font-medium text-[#202924]">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="mt-6 pt-2">
                            <TautanLuar
                                href={whatsapp(sanggar.nomor_whatsapp, `Halo ${sanggar.nama}, saya ingin berdiskusi mengenai program budaya atau kolaborasi bersama sanggar.`)}
                                tombol
                            >
                                <MessageCircle size={17} aria-hidden="true" /> Hubungi via WhatsApp
                            </TautanLuar>
                        </div>
                    </section>

                    <div className="space-y-6">
                        <section className="rounded-2xl bg-[#203830] p-6 text-[#fcf9f2] sm:p-8">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-[#f0c58f]">
                                <MapPin size={20} aria-hidden="true" />
                            </span>
                            <h2 className="font-tajuk mt-4 text-3xl font-medium text-[#fcf9f2]">Alamat Sanggar</h2>
                            <address className="mt-3 max-w-md text-base leading-relaxed text-[#dce3dc]">
                                {sanggar.alamat}
                            </address>
                            <div className="mt-6">
                                <TautanLuar href={peta} tombol>Buka Google Maps</TautanLuar>
                            </div>
                        </section>

                        {media.length > 0 && (
                            <section className="rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6 sm:p-8">
                                <h2 className="font-tajuk text-2xl font-medium text-[#202924]">Media Sosial</h2>
                                <dl className="mt-4 divide-y divide-[#ded3c4]">
                                    {media.map(([nama, akun, tautan]) => (
                                        <div key={nama} className="flex items-center justify-between gap-4 py-3">
                                            <dt className="text-sm font-semibold text-[#4b554d]">{nama}</dt>
                                            <dd className="text-sm font-medium">
                                                {tautan ? <TautanLuar href={tautan}>{akun}</TautanLuar> : akun}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </TataLetakPublik>
    );
}
