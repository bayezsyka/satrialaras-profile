import { Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PenampilBlokProgram } from '../../komponen/penampil-blok-program';
import { TataLetakPublik, TautanLuar, whatsapp } from '../../komponen/publik';
import type { KontenPublik, PropertiPublik } from '../../tipe';

type Properti = PropertiPublik & {
    program: KontenPublik;
    program_lain: KontenPublik[];
};

export default function DetailProgram({ program, program_lain, ...properti }: Properti) {
    const { sanggar } = properti;
    const blok = program.blok ?? [];

    return (
        <TataLetakPublik {...properti}>
            <header className="border-b border-[#ded3c4] bg-[#f1e9da]/45 py-10 sm:py-14">
                <div className="wadah">
                    <Link href="/program" className="tautan-aksi">
                        <ArrowLeft size={16} aria-hidden="true" /> Program Sanggar
                    </Link>

                    <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                        <div className="max-w-3xl">
                            <h1 className="font-tajuk text-4xl leading-[1.06] font-medium tracking-tight text-[#202924] sm:text-6xl">
                                {program.judul}
                            </h1>
                            {program.ringkasan && (
                                <p className="mt-4 text-base leading-relaxed text-[#4b554d] sm:text-xl">
                                    {program.ringkasan}
                                </p>
                            )}
                        </div>
                        <div className="shrink-0">
                            <TautanLuar
                                href={whatsapp(sanggar.nomor_whatsapp, `Halo ${namaPesan(sanggar.nama)}, saya ingin berdiskusi mengenai program ${program.judul}.`)}
                                tombol
                            >
                                {program.ajakan || 'Diskusikan program ini'}
                            </TautanLuar>
                        </div>
                    </div>

                    {program.foto && (
                        <figure className="mt-8 overflow-hidden rounded-2xl border border-[#ded3c4] bg-[#fffdf8]">
                            <img
                                src={program.foto}
                                alt={program.teks_alternatif || program.judul}
                                className="max-h-[30rem] w-full object-cover"
                            />
                        </figure>
                    )}
                </div>
            </header>

            {blok.length > 0 ? (
                <PenampilBlokProgram
                    blok={blok}
                    judulProgram={program.judul}
                    nomorWhatsapp={sanggar.nomor_whatsapp}
                    namaSanggar={sanggar.nama}
                />
            ) : program.isi ? (
                <section className="py-12 sm:py-16">
                    <div className="wadah">
                        <div className="isi-artikel max-w-3xl">
                            <p className="whitespace-pre-line">{program.isi}</p>
                        </div>
                    </div>
                </section>
            ) : null}

            {program_lain.length > 0 && (
                <section className="border-t border-[#ded3c4] bg-[#f1e9da]/45 py-12 sm:py-16">
                    <div className="wadah">
                        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                            <h2 className="font-tajuk text-3xl font-medium text-[#202924]">Program Lainnya</h2>
                            <Link href="/program" className="tautan-aksi">
                                Semua program <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="grid gap-5 md:grid-cols-3">
                            {program_lain.map((item) => (
                                <Link
                                    key={item.slug}
                                    href={`/program/${item.slug}`}
                                    className="group flex flex-col justify-between rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6 transition hover:-translate-y-0.5 hover:border-[#9b462b]/50"
                                >
                                    <div>
                                        <h3 className="font-tajuk text-2xl font-medium text-[#202924] group-hover:text-[#9b462b]">
                                            {item.judul}
                                        </h3>
                                        {item.ringkasan && (
                                            <p className="mt-2 text-sm leading-relaxed text-[#4b554d]">{item.ringkasan}</p>
                                        )}
                                    </div>
                                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9b462b]">
                                        Lihat program <ArrowRight size={15} aria-hidden="true" />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </TataLetakPublik>
    );
}

function namaPesan(nama: string): string {
    return nama;
}
