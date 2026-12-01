import { Link } from '@inertiajs/react';
import { ArrowRight, FileText, Settings } from 'lucide-react';
import { TataLetakPengelola } from '../../komponen/pengelola';

type Ringkasan = { jenis: string; label: string; terbit: number; draf: number };

export default function Beranda({ ringkasan }: { ringkasan: Ringkasan[] }) {
    return (
        <TataLetakPengelola judul="Pengelola Sanggar">
            <div className="panel-pintasan">
                <Link href="/pengelola/halaman"><FileText size={19} aria-hidden="true" /> Kelola Halaman <ArrowRight size={16} aria-hidden="true" /></Link>
                <Link href="/pengelola/pengaturan"><Settings size={19} aria-hidden="true" /> Informasi Sanggar <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <h2 className="panel-subjudul">Publikasi</h2>
            <ul className="daftar-panel">
                {ringkasan.map((item) => (
                    <li key={item.jenis}>
                        <Link href={`/pengelola/${item.jenis}`}>
                            <strong>{item.label}</strong>
                            <span>{item.terbit} terbit · {item.draf} draf</span>
                            <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                    </li>
                ))}
            </ul>
        </TataLetakPengelola>
    );
}
