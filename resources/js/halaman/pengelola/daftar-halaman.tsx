import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { TataLetakPengelola } from '../../komponen/pengelola';

type Properti = { halaman: Record<string, { judul: string }>; menu: Record<string, string> };

export default function DaftarHalaman({ halaman, menu }: Properti) {
    return (
        <TataLetakPengelola judul="Halaman">
            <ul className="daftar-panel">
                {Object.entries(menu).map(([slug, label]) => halaman[slug] && (
                    <li key={slug}>
                        <Link href={`/pengelola/halaman/${slug}`}>
                            <strong>{label}</strong>
                            {halaman[slug].judul !== label && <span>{halaman[slug].judul}</span>}
                            <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                    </li>
                ))}
            </ul>
        </TataLetakPengelola>
    );
}
