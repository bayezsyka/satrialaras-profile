import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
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
                        <ArrowLeft size={16} aria-hidden="true" /> Wawasan
                    </Link>
                    <h1 className="font-tajuk mt-4 text-4xl leading-[1.06] font-medium tracking-tight sm:text-6xl">
                        {artikel.judul}
                    </h1>
                    {(artikel.kategori || artikel.penulis || artikel.tanggal_terbit) && (
                        <div className="mt-5 flex min-h-12 flex-wrap items-center gap-x-5 border-y border-garis">
                            {artikel.kategori && (
                                <Link href={`/wawasan?kategori=${encodeURIComponent(artikel.kategori)}`} className="tautan-aksi">
                                    {artikel.kategori}
                                </Link>
                            )}
                            <InfoArtikel artikel={artikel} tampilkanKategori={false} />
                        </div>
                    )}
                    {artikel.ringkasan && (
                        <p className="mt-6 text-lg leading-relaxed text-tinta-muda sm:text-xl">{artikel.ringkasan}</p>
                    )}
                </header>

                {artikel.foto && (
                    <figure className="mt-8 sm:mt-10">
                        <img src={artikel.foto} alt={artikel.teks_alternatif ?? ''}
                            className="mx-auto max-h-[36rem] w-auto rounded-xl object-contain" />
                    </figure>
                )}

                {artikel.isi_html ? (
                    <div className="isi-artikel mx-auto mt-8 max-w-3xl" dangerouslySetInnerHTML={{ __html: artikel.isi_html }} />
                ) : artikel.isi && (
                    <div className="isi-artikel mx-auto mt-8 max-w-3xl">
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
