import { Link } from '@inertiajs/react';
import { ArrowLeft, Clock } from 'lucide-react';
import { DaftarWawasan, InfoArtikel, TataLetakPublik } from '../../komponen/publik';
import type { Artikel, PropertiPublik } from '../../tipe';

type Properti = PropertiPublik & {
    artikel: Artikel & { isi: string | null; isi_html: string | null };
    terkait: Artikel[];
};

export default function Wawasan({ artikel, terkait, ...properti }: Properti) {
    return (
        <TataLetakPublik {...properti}>
            <article className="wadah py-8 sm:py-12">
                <header className="mx-auto max-w-3xl">
                    <Link href="/wawasan" className="tautan-aksi">
                        <ArrowLeft size={16} aria-hidden="true" /> Wawasan Budaya
                    </Link>

                    {artikel.kategori && (
                        <div className="mt-5">
                            <Link
                                href={`/wawasan?kategori=${encodeURIComponent(artikel.kategori)}`}
                                className="inline-flex min-h-8 items-center rounded-full border border-[#ded3c4] bg-[#f1e9da]/70 px-3.5 text-xs font-bold tracking-wide text-[#9b462b] uppercase transition hover:border-[#9b462b]"
                            >
                                {artikel.kategori}
                            </Link>
                        </div>
                    )}

                    <h1 className="font-tajuk mt-4 text-4xl leading-[1.06] font-medium tracking-tight text-[#202924] sm:text-6xl">
                        {artikel.judul}
                    </h1>

                    {artikel.ringkasan && (
                        <p className="mt-5 text-lg leading-relaxed text-[#4b554d] sm:text-xl">
                            {artikel.ringkasan}
                        </p>
                    )}

                    {(artikel.penulis || artikel.tanggal_terbit || artikel.estimasi_baca) && (
                        <div className="mt-6 flex min-h-12 flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#ded3c4] py-2.5 text-sm text-[#4b554d]">
                            <InfoArtikel artikel={artikel} tampilkanKategori={false} />
                            {artikel.estimasi_baca && (
                                <span className="inline-flex items-center gap-1.5">
                                    <Clock size={14} aria-hidden="true" />
                                    {artikel.estimasi_baca} menit baca
                                </span>
                            )}
                        </div>
                    )}
                </header>

                {artikel.foto && (
                    <figure className="mx-auto mt-8 max-w-4xl sm:mt-10">
                        <img
                            src={artikel.foto}
                            alt={artikel.teks_alternatif || artikel.judul}
                            className="mx-auto max-h-[36rem] w-full rounded-2xl border border-[#ded3c4] object-cover"
                        />
                        {artikel.teks_alternatif && (
                            <figcaption className="mt-2.5 text-center text-xs text-[#4b554d]">
                                {artikel.teks_alternatif}
                            </figcaption>
                        )}
                    </figure>
                )}

                {artikel.isi_html ? (
                    <div className="isi-artikel mx-auto mt-8 max-w-3xl sm:mt-10" dangerouslySetInnerHTML={{ __html: artikel.isi_html }} />
                ) : artikel.isi && (
                    <div className="isi-artikel mx-auto mt-8 max-w-3xl sm:mt-10">
                        {artikel.isi.split(/\n\s*\n/).map((paragraf, indeks) => (
                            <p key={indeks} className="whitespace-pre-line">{paragraf}</p>
                        ))}
                    </div>
                )}
            </article>

            {terkait.length > 0 && (
                <section className="border-t border-garis bg-kertas-tua/45 py-9 sm:py-12" aria-labelledby="artikel-lain">
                    <div className="wadah">
                        <h2 id="artikel-lain" className="font-tajuk mb-6 text-3xl font-medium">Bacaan lain</h2>
                        <DaftarWawasan data={terkait} />
                    </div>
                </section>
            )}
        </TataLetakPublik>
    );
}
