import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { JudulPublik, TataLetakPublik } from '../../komponen/publik';
import type { KontenPublik, PropertiPublik } from '../../tipe';

export default function Wawasan({ artikel, ...properti }: PropertiPublik & { artikel: KontenPublik }) {
    return (
        <TataLetakPublik {...properti}>
            <article>
                <JudulPublik judul={artikel.judul} pengantar={artikel.ringkasan} />
                <div className="wadah isi-artikel">
                    {artikel.kategori && <p className="teks-meta">{artikel.kategori}</p>}
                    <div className="alur-teks isi-tulisan">
                        {artikel.isi?.split(/\n\s*\n/).map((paragraf, i) => <p key={i}>{paragraf}</p>)}
                    </div>
                    <Link href="/wawasan" className="tautan-aksi"><ArrowLeft size={17} aria-hidden="true" /> Kembali ke Wawasan</Link>
                </div>
            </article>
        </TataLetakPublik>
    );
}
