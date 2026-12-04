import { Check, Music2 } from 'lucide-react';
import { dataKiHaryo, dataTentang, dataWayangSantri } from '../../data/halaman-statis';
import { JudulPublik, LinimasaPublik, TataLetakPublik, TautanAksi, TautanLuar, whatsapp } from '../../komponen/publik';
import type { PropertiPublik } from '../../tipe';

function HalamanTentang() {
    return (
        <>
            <JudulPublik judul={dataTentang.judul} pengantar={dataTentang.pengantar}>
                <TautanAksi href="/kontak" tombol>Hubungi Sanggar</TautanAksi>
                <TautanAksi href="/ki-haryo">Profil Ki Haryo</TautanAksi>
            </JudulPublik>

            <div className="wadah space-y-14 py-12 sm:py-16">
                <section className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
                    <div className="space-y-4">
                        <h2 className="font-tajuk text-3xl font-medium text-[#202924]">Sejarah Sanggar</h2>
                        {dataTentang.sejarah.map((paragraf, indeks) => (
                            <p key={indeks} className="max-w-2xl text-base leading-relaxed text-[#4b554d]">
                                {paragraf}
                            </p>
                        ))}
                    </div>
                    <aside className="rounded-2xl border border-[#ded3c4] bg-[#f1e9da]/75 p-6">
                        <h2 className="font-tajuk text-2xl font-medium text-[#202924]">{dataTentang.filosofi.judul}</h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#4b554d] sm:text-base">{dataTentang.filosofi.teks}</p>
                    </aside>
                </section>

                <section className="border-t border-[#ded3c4] pt-12">
                    <h2 className="font-tajuk text-3xl font-medium text-[#202924]">Peran Sanggar</h2>
                    <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {dataTentang.peran.map((peran) => (
                            <li key={peran} className="flex items-start gap-3 rounded-xl border border-[#ded3c4] bg-[#fffdf8] p-4">
                                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#203830] text-[#fcf9f2]">
                                    <Check size={14} aria-hidden="true" />
                                </span>
                                <span className="text-sm leading-relaxed font-medium text-[#202924]">{peran}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="grid grid-cols-1 gap-8 border-t border-[#ded3c4] pt-12 lg:grid-cols-[0.8fr_1.4fr]">
                    <div>
                        <h2 className="font-tajuk text-3xl font-medium text-[#202924]">Perjalanan Sanggar</h2>
                    </div>
                    <LinimasaPublik item={dataTentang.linimasa} />
                </section>

                <section className="rounded-2xl bg-[#203830] p-7 text-[#fcf9f2] sm:p-10">
                    <h2 className="font-tajuk text-2xl font-medium text-[#f0c58f] sm:text-3xl">{dataTentang.muruah.judul}</h2>
                    <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#e5e7db]">{dataTentang.muruah.teks}</p>
                </section>
            </div>
        </>
    );
}

function HalamanKiHaryo() {
    return (
        <>
            <JudulPublik judul={dataKiHaryo.judul} pengantar={dataKiHaryo.pengantar}>
                <TautanAksi href="/wayang-santri" tombol>Kenali Wayang Santri</TautanAksi>
                <TautanAksi href="/jadwal">Lihat Agenda</TautanAksi>
            </JudulPublik>

            <div className="wadah space-y-14 py-12 sm:py-16">
                <section className="grid grid-cols-1 gap-8 border-b border-[#ded3c4] pb-12 lg:grid-cols-[0.8fr_1.4fr]">
                    <h2 className="font-tajuk text-3xl font-medium text-[#202924]">Perjalanan Pedalangan</h2>
                    <div className="space-y-4">
                        {dataKiHaryo.biografi.map((paragraf, indeks) => (
                            <p key={indeks} className="max-w-2xl text-base leading-relaxed text-[#4b554d]">
                                {paragraf}
                            </p>
                        ))}
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-8 border-b border-[#ded3c4] pb-12 lg:grid-cols-[0.8fr_1.4fr]">
                    <h2 className="font-tajuk text-3xl font-medium text-[#202924]">Jejak Perjalanan</h2>
                    <LinimasaPublik item={dataKiHaryo.jejak} />
                </section>

                <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6">
                        <h2 className="font-tajuk text-2xl font-medium text-[#202924]">Gaya Pementasan</h2>
                        <ul className="mt-4 space-y-2.5">
                            {dataKiHaryo.gayaPementasan.map((item) => (
                                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4b554d]">
                                    <Check size={16} className="mt-0.5 shrink-0 text-[#9b462b]" aria-hidden="true" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="rounded-2xl border border-[#ded3c4] bg-[#f1e9da]/70 p-6">
                        <h2 className="font-tajuk text-2xl font-medium text-[#202924]">Peran Kebudayaan</h2>
                        <ul className="mt-4 space-y-2.5">
                            {dataKiHaryo.peranKebudayaan.map((item) => (
                                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4b554d]">
                                    <Check size={16} className="mt-0.5 shrink-0 text-[#203830]" aria-hidden="true" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            </div>
        </>
    );
}

function HalamanWayangSantri({ namaSanggar, nomorWhatsapp }: { namaSanggar: string; nomorWhatsapp: string }) {
    return (
        <>
            <JudulPublik judul={dataWayangSantri.judul} pengantar={dataWayangSantri.pengantar}>
                <TautanLuar
                    href={whatsapp(nomorWhatsapp, `Halo ${namaSanggar}, saya ingin berdiskusi dan berkolaborasi mengenai program pementasan Wayang Santri.`)}
                    tombol
                >
                    Diskusikan Wayang Santri
                </TautanLuar>
                <TautanAksi href="/program">Semua program</TautanAksi>
            </JudulPublik>

            <div className="wadah space-y-14 py-12 sm:py-16">
                <section className="grid grid-cols-1 gap-8 border-b border-[#ded3c4] pb-12 lg:grid-cols-[0.8fr_1.4fr]">
                    <h2 className="font-tajuk text-3xl font-medium text-[#202924]">Gagasan Pementasan</h2>
                    <div className="space-y-4">
                        {dataWayangSantri.gagasan.map((paragraf, indeks) => (
                            <p key={indeks} className="max-w-2xl text-base leading-relaxed text-[#4b554d]">
                                {paragraf}
                            </p>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="font-tajuk text-3xl font-medium text-[#202924]">Lupit dan Slenteng</h2>
                    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                        {dataWayangSantri.tokoh.map((tokoh) => (
                            <article key={tokoh.nama} className="rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6">
                                <p className="text-xs font-semibold text-[#9b462b]">{tokoh.watak}</p>
                                <h3 className="font-tajuk mt-1 text-3xl font-medium text-[#202924]">{tokoh.nama}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-[#4b554d] sm:text-base">{tokoh.deskripsi}</p>
                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {tokoh.ciri.map((ciri) => (
                                        <li key={ciri} className="rounded-lg border border-[#ded3c4] bg-[#f1e9da]/70 px-3 py-1 text-xs font-semibold text-[#202924]">
                                            {ciri}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-6 rounded-2xl border border-[#ded3c4] bg-[#f1e9da]/65 p-6 sm:p-8 lg:grid-cols-[1.1fr_1.3fr]">
                    <div>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#203830] text-[#f0c58f]">
                            <Music2 size={19} aria-hidden="true" />
                        </span>
                        <h2 className="font-tajuk mt-4 text-3xl font-medium text-[#202924]">{dataWayangSantri.larasAbuNawas.judul}</h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#4b554d] sm:text-base">{dataWayangSantri.larasAbuNawas.deskripsi}</p>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {dataWayangSantri.instrumen.map((kelompok) => (
                            <div key={kelompok.kelompok} className="rounded-xl border border-[#ded3c4] bg-[#fffdf8] p-4">
                                <h3 className="text-sm font-bold text-[#9b462b]">{kelompok.kelompok}</h3>
                                <ul className="mt-2 space-y-1 text-sm text-[#202924]">
                                    {kelompok.daftar.map((alat) => (
                                        <li key={alat}>{alat}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-8 border-t border-[#ded3c4] pt-12 lg:grid-cols-[1.1fr_1fr]">
                    <div>
                        <h2 className="font-tajuk text-3xl font-medium text-[#202924]">Lakon Pilihan</h2>
                        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                            {dataWayangSantri.lakon.map((lakon) => (
                                <li key={lakon} className="rounded-xl border border-[#ded3c4] bg-[#fffdf8] px-4 py-3 font-medium text-[#202924]">
                                    {lakon}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="rounded-2xl bg-[#203830] p-6 text-[#fcf9f2]">
                        <h2 className="font-tajuk text-2xl font-medium text-[#f0c58f]">{dataWayangSantri.tokohViral.judul}</h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#e5e7db] sm:text-base">{dataWayangSantri.tokohViral.deskripsi}</p>
                    </div>
                </section>
            </div>
        </>
    );
}

export default function Profil(properti: PropertiPublik) {
    const { slug, sanggar } = properti;

    return (
        <TataLetakPublik {...properti}>
            {slug === 'tentang' && <HalamanTentang />}
            {slug === 'ki-haryo' && <HalamanKiHaryo />}
            {slug === 'wayang-santri' && (
                <HalamanWayangSantri namaSanggar={sanggar.nama} nomorWhatsapp={sanggar.nomor_whatsapp} />
            )}
        </TataLetakPublik>
    );
}
