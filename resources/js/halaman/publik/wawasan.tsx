import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { JudulPublik, TataLetakPublik } from '../../komponen/publik';
import type { KontenPublik, PropertiPublik } from '../../tipe';

export default function Wawasan({ artikel, ...properti }: PropertiPublik & { artikel: KontenPublik }) {
    return (
        <TataLetakPublik {...properti}>
            <article>
                <JudulPublik judul={artikel.judul} pengantar={artikel.ringkasan} />
                <div className="wadah py-12 sm:py-16">
                    <div className="max-w-3xl">
                        {artikel.kategori && (
                            <p className="mb-4 text-sm font-semibold text-[#9b462b]">{artikel.kategori}</p>
                        )}
                        <div className="space-y-5 text-base leading-[1.8] text-[#202924] sm:text-lg">
                            {artikel.isi?.split(/\n\s*\n/).map((paragraf, i) => <p key={i}>{paragraf}</p>)}
                        </div>
                        <div className="mt-10 border-t border-[#ded3c4] pt-6">
                            <Link href="/wawasan" className="tautan-aksi">
                                <ArrowLeft size={17} aria-hidden="true" /> Kembali ke Wawasan
                            </Link>
                        </div>
                    </div>
                </div>
            </article>
        </TataLetakPublik>
    );
}
