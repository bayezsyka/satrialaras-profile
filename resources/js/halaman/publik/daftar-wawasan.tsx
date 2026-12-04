import { Link, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import type { FormEvent } from 'react';
import { NavigasiHalaman, RingkasArtikel, TataLetakPublik } from '../../komponen/publik';
import { tajukKatalog } from '../../data/halaman-statis';
import type { Artikel, Paginasi, PropertiPublik } from '../../tipe';

type Properti = PropertiPublik & {
    katalog: Paginasi<Artikel>;
    kategori: string[];
    kategori_aktif: string | null;
    cari: string;
};

export default function DaftarWawasan({ katalog, kategori, kategori_aktif, cari, ...properti }: Properti) {
    const { judul, pengantar } = tajukKatalog.wawasan;
    const tersaring = Boolean(kategori_aktif || cari);
    const sorotan = !tersaring && katalog.current_page === 1 ? katalog.data[0] : undefined;
    const pendamping = sorotan ? katalog.data.slice(1, 3) : [];
    const artikelLain = sorotan ? katalog.data.slice(3) : katalog.data;

    function saring(acara: FormEvent<HTMLFormElement>) {
        acara.preventDefault();
        const isian = new FormData(acara.currentTarget);
        const kata = String(isian.get('cari') ?? '').trim();
        const topik = String(isian.get('kategori') ?? '');
        router.get('/wawasan', { ...(kata && { cari: kata }), ...(topik && { kategori: topik }) });
    }

    return (
        <TataLetakPublik {...properti}>
            <header className="border-b border-garis bg-kertas-tua/45">
                <div className="wadah grid gap-6 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                    <div>
                        <h1 className="font-tajuk text-5xl leading-none font-medium sm:text-6xl">{judul}</h1>
                        <p className="mt-3 max-w-xl leading-relaxed text-tinta-muda">{pengantar}</p>
                    </div>
                    <form key={JSON.stringify([cari, kategori_aktif])} action="/wawasan" onSubmit={saring}
                        className="flex flex-wrap items-center gap-2" role="search" aria-label="Cari artikel Wawasan">
                        <input name="cari" defaultValue={cari} type="search" maxLength={100} aria-label="Judul atau kata kunci"
                            placeholder="Cari artikel…" className="isian flex-1 basis-44 lg:w-52" />
                        {kategori.length > 0 && (
                            <select name="kategori" defaultValue={kategori_aktif ?? ''} aria-label="Topik artikel" className="isian w-auto max-w-full flex-1">
                                <option value="">Semua topik</option>
                                {kategori.map((topik) => <option key={topik} value={topik}>{topik}</option>)}
                            </select>
                        )}
                        <button className="tombol" type="submit"><Search size={16} aria-hidden="true" /> Cari</button>
                    </form>
                </div>
            </header>

            <div className="wadah py-8 sm:py-12">
                {tersaring && (
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-x-5">
                        <p className="text-sm text-tinta-muda">{katalog.total} artikel ditemukan</p>
                        <Link href="/wawasan" className="tautan-aksi">Lihat semua artikel</Link>
                    </div>
                )}

                {katalog.data.length > 0 ? (
                    <div className="space-y-8 sm:space-y-10">
                        {sorotan && (
                            <div className={pendamping.length ? 'grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-10' : 'max-w-3xl'}>
                                <RingkasArtikel artikel={sorotan} tingkat="h2" utama />
                                {pendamping.length > 0 && (
                                    <div className="grid content-start gap-6 sm:grid-cols-2 lg:grid-cols-1">
                                        {pendamping.map((artikel) => <RingkasArtikel key={artikel.slug} artikel={artikel} tingkat="h2" padat />)}
                                    </div>
                                )}
                            </div>
                        )}
                        {artikelLain.length > 0 && (
                            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                                {artikelLain.map((artikel) => <RingkasArtikel key={artikel.slug} artikel={artikel} tingkat="h2" />)}
                            </div>
                        )}
                    </div>
                ) : (
                    <p className="border-t border-garis py-7 text-tinta-muda">
                        {tersaring ? 'Tidak ada artikel yang cocok.' : 'Belum ada artikel yang diterbitkan.'}
                    </p>
                )}
                <NavigasiHalaman data={katalog} />
            </div>
        </TataLetakPublik>
    );
}
