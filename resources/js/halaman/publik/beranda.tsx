import { Link } from '@inertiajs/react';
import { ArrowRight, Compass, GraduationCap, HeartHandshake, MapPin, Shield } from 'lucide-react';
import { dataBeranda } from '../../data/halaman-statis';
import { BarisAgenda, DaftarWawasan, TataLetakPublik, TautanAksi } from '../../komponen/publik';
import type { KontenPublik, PilarItem, PropertiPublik } from '../../tipe';

type Properti = PropertiPublik & { layanan: KontenPublik[]; agenda: KontenPublik[]; arsip: KontenPublik[]; wawasan: KontenPublik[] };

const ikonPilarMap: Record<PilarItem['ikon'], typeof Shield> = {
    budaya: Shield,
    dakwah: HeartHandshake,
    inovasi: Compass,
    edukasi: GraduationCap,
};

export default function Beranda({ layanan, agenda, arsip, wawasan, ...properti }: Properti) {
    const { sanggar } = properti;

    return (
        <TataLetakPublik {...properti}>
            <section className="border-b border-[#ded3c4] bg-[#fcf9f2] pt-10 pb-12 sm:pt-16 sm:pb-16">
                <div className="wadah">
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.85fr] lg:gap-12">
                        <div>
                            <h1 className="font-tajuk max-w-xl text-4xl leading-[0.98] font-medium tracking-tight text-[#202924] sm:text-6xl lg:text-[4.25rem]">
                                {dataBeranda.hero.judulAwal}{' '}
                                <em className="font-normal text-[#9b462b]">{dataBeranda.hero.judulAksen}</em>
                            </h1>
                            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4b554d] sm:text-lg">
                                {dataBeranda.hero.pengantar}
                            </p>
                            <div className="mt-7 flex flex-wrap items-center gap-4">
                                <TautanAksi href={dataBeranda.hero.aksiUtama.href} tombol>
                                    {dataBeranda.hero.aksiUtama.label}
                                </TautanAksi>
                                <TautanAksi href={dataBeranda.hero.aksiSekunder.href}>
                                    {dataBeranda.hero.aksiSekunder.label}
                                </TautanAksi>
                            </div>
                        </div>

                        <div className="rounded-2xl bg-[#203830] p-4 text-[#fcf9f2] sm:p-5">
                            <div className="bidang-kelir rounded-xl">
                                <span className="cahaya-kelir" aria-hidden="true" />
                                <span className="bidang-gunungan" aria-hidden="true" />
                                <span className="bidang-gunungan bidang-gunungan-dalam" aria-hidden="true" />
                                <span className="bidang-gunungan bidang-gunungan-inti" aria-hidden="true" />
                                <span className="tangkai-kelir" aria-hidden="true" />
                            </div>
                            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
                                <div>
                                    <p className="font-tajuk text-xl font-medium text-[#fcf9f2]">{dataBeranda.panggung.judul}</p>
                                    <p className="text-xs text-[#d6dfd8]">{sanggar.desa}, {sanggar.kabupaten}</p>
                                </div>
                                <Link
                                    href="/wayang-santri"
                                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 px-3.5 text-sm font-semibold text-[#f5e8d2] transition hover:bg-white/10"
                                >
                                    <span>Eksplorasi</span>
                                    <ArrowRight size={15} aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#ded3c4] pt-8 sm:grid-cols-2 lg:grid-cols-4">
                        {dataBeranda.faktaUtama.map((fakta) => (
                            <div key={fakta.label} className="rounded-xl border border-[#ded3c4] bg-[#fffdf8] p-4">
                                <p className="text-xs font-semibold text-[#9b462b]">{fakta.label}</p>
                                <p className="font-tajuk mt-1 text-2xl font-medium text-[#202924]">{fakta.nilai}</p>
                                <p className="mt-1.5 text-sm leading-relaxed text-[#4b554d]">{fakta.keterangan}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="profil-sanggar" className="py-14 sm:py-20">
                <div className="wadah space-y-14">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.45fr] lg:gap-12">
                        <div className="space-y-4">
                            <h2 className="font-tajuk text-3xl leading-tight font-medium text-[#202924] sm:text-4xl">
                                {dataBeranda.tentangRingkas.judul}
                            </h2>
                            <p className="text-base leading-relaxed text-[#4b554d]">
                                {dataBeranda.tentangRingkas.teks}
                            </p>
                            <div className="flex items-center gap-2 pt-1 text-sm text-[#4b554d]">
                                <MapPin size={16} className="shrink-0 text-[#9b462b]" aria-hidden="true" />
                                <span>{sanggar.desa}, {sanggar.kecamatan}, {sanggar.kabupaten}</span>
                            </div>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <TautanAksi href="/tentang">Profil Sanggar</TautanAksi>
                                <TautanAksi href="/ki-haryo">Profil Ki Haryo</TautanAksi>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {dataBeranda.pilar.map((item) => {
                                const Ikon = ikonPilarMap[item.ikon];

                                return (
                                    <article key={item.judul} className="rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-5">
                                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#ded3c4] bg-[#f1e9da] text-[#9b462b]">
                                            <Ikon size={19} aria-hidden="true" />
                                        </span>
                                        <h3 className="font-tajuk mt-4 text-2xl font-medium text-[#202924]">{item.judul}</h3>
                                        <p className="mt-2 text-sm leading-relaxed text-[#4b554d]">{item.deskripsi}</p>
                                    </article>
                                );
                            })}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {dataBeranda.jejakUnggulan.map((jejak) => (
                            <article key={jejak.judul} className="flex flex-col justify-between rounded-2xl border border-[#ded3c4] bg-[#f1e9da]/70 p-6">
                                <div>
                                    <p className="text-xs font-semibold text-[#9b462b]">{jejak.kategori}</p>
                                    <h3 className="font-tajuk mt-1.5 text-2xl font-medium text-[#202924]">{jejak.judul}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[#4b554d] sm:text-base">{jejak.teks}</p>
                                </div>
                                <div className="mt-4">
                                    <TautanAksi href={jejak.href}>{jejak.tautanLabel}</TautanAksi>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {layanan.length > 0 && (
                <section className="bagian-pita py-14 sm:py-20">
                    <div className="wadah">
                        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                            <h2 className="font-tajuk text-3xl font-medium text-[#fcf9f2] sm:text-4xl">Pementasan dan Edukasi</h2>
                            <TautanAksi href="/layanan">Semua layanan</TautanAksi>
                        </div>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {layanan.map((item) => (
                                <Link
                                    key={item.slug}
                                    href={`/layanan#${item.slug}`}
                                    className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-6 transition hover:border-[#f0c58f]/60 hover:bg-white/10"
                                >
                                    <div>
                                        <div className="flex items-start justify-between gap-4">
                                            <h3 className="font-tajuk text-2xl font-medium text-[#fcf9f2] group-hover:text-[#f0c58f]">
                                                {item.judul}
                                            </h3>
                                            <ArrowRight size={19} className="mt-1 shrink-0 text-[#f0c58f]" aria-hidden="true" />
                                        </div>
                                        {item.ringkasan && (
                                            <p className="mt-2.5 text-sm leading-relaxed text-[#dce3dc]">{item.ringkasan}</p>
                                        )}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {(agenda.length > 0 || arsip.length > 0) && (
                <section className="py-14 sm:py-20">
                    <div className="wadah">
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                            <h2 className="font-tajuk text-3xl font-medium text-[#202924] sm:text-4xl">
                                {agenda.length ? 'Agenda Mendatang' : 'Arsip Pementasan'}
                            </h2>
                            <TautanAksi href="/jadwal">Lihat jadwal</TautanAksi>
                        </div>
                        <BarisAgenda data={agenda.length ? agenda : arsip} />
                    </div>
                </section>
            )}

            {wawasan.length > 0 && (
                <section className="border-t border-[#ded3c4] bg-[#f1e9da]/45 py-14 sm:py-20">
                    <div className="wadah">
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                            <h2 className="font-tajuk text-3xl font-medium text-[#202924] sm:text-4xl">Wawasan Budaya</h2>
                            <TautanAksi href="/wawasan">Semua wawasan</TautanAksi>
                        </div>
                        <DaftarWawasan data={wawasan} />
                    </div>
                </section>
            )}
        </TataLetakPublik>
    );
}
