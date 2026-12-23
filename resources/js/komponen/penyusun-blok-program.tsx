import {
    ArrowDown,
    ArrowUp,
    BarChart3,
    Eye,
    EyeOff,
    FileText,
    Images,
    LayoutGrid,
    Link2,
    List,
    LoaderCircle,
    Minus,
    Plus,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';
import type { ComponentType } from 'react';
import type { BlokProgram, BlokProgramImage, BlokProgramType } from '../tipe';
import { EditorTeks, unggahGambarMedia } from './editor-teks';
import { Isian, IsianTeks, Kolom } from './pengelola';

type OpsiBlok = {
    value: BlokProgramType;
    label: string;
    deskripsi: string;
    ikon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
};

const opsiBlok: OpsiBlok[] = [
    { value: 'text', label: 'Teks & Paragraf', deskripsi: 'Narasi bebas, subjudul, dan kutipan.', ikon: FileText },
    { value: 'list', label: 'Daftar Fleksibel', deskripsi: 'Daftar centang, poin, atau bernomor.', ikon: List },
    { value: 'cards', label: 'Kartu Informasi', deskripsi: 'Sorotan materi, fasilitas, atau fitur 2–3 kolom.', ikon: LayoutGrid },
    { value: 'galeri', label: 'Galeri Foto', deskripsi: 'Dokumentasi foto tampilan carousel atau grid.', ikon: Images },
    { value: 'stats', label: 'Angka Sorotan', deskripsi: 'Angka penting seperti durasi, kapasitas, atau tahun.', ikon: BarChart3 },
    { value: 'link', label: 'Ajakan / Tautan', deskripsi: 'Kartu ajakan aksi menuju WhatsApp atau halaman lain.', ikon: Link2 },
    { value: 'divider', label: 'Pemisah', deskripsi: 'Garis jeda visual antarbagian.', ikon: Minus },
];

const petaLabel = Object.fromEntries(opsiBlok.map((o) => [o.value, o.label])) as Record<BlokProgramType, string>;
const petaIkon = Object.fromEntries(opsiBlok.map((o) => [o.value, o.ikon])) as Record<BlokProgramType, OpsiBlok['ikon']>;

export function buatBlokProgram(type: BlokProgramType): BlokProgram {
    const uid = `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    switch (type) {
        case 'text':
            return { uid, type: 'text', is_active: true, payload: { content: '', width: 'normal' } };
        case 'list':
            return { uid, type: 'list', is_active: true, payload: { title: '', description: '', style: 'check', items: [''] } };
        case 'cards':
            return { uid, type: 'cards', is_active: true, payload: { title: '', description: '', columns: 3, items: [{ title: '', description: '' }] } };
        case 'galeri':
            return { uid, type: 'galeri', is_active: true, payload: { title: '', description: '', display: 'carousel', lightbox: true, images: [] } };
        case 'stats':
            return { uid, type: 'stats', is_active: true, payload: { title: '', items: [{ value: '', label: '' }] } };
        case 'link':
            return { uid, type: 'link', is_active: true, payload: { title: '', description: '', label: 'Diskusikan program', url: 'whatsapp', style: 'primary' } };
        case 'divider':
            return { uid, type: 'divider', is_active: true, payload: {} };
    }
}

function ringkasanBlok(blok: BlokProgram): string {
    if ('title' in blok.payload && blok.payload.title) {
        return blok.payload.title;
    }

    if (blok.type === 'text') {
        const teks = blok.payload.content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
        return teks ? teks.slice(0, 80) : 'Narasi belum diisi';
    }

    if (blok.type === 'galeri') {
        return `${blok.payload.images.length} foto`;
    }

    if (blok.type === 'list') {
        return `${blok.payload.items.filter(Boolean).length} butir`;
    }

    if (blok.type === 'cards') {
        return `${blok.payload.items.length} kartu`;
    }

    if (blok.type === 'stats') {
        return `${blok.payload.items.length} angka`;
    }

    return petaLabel[blok.type];
}

function EditorIsiBlok({
    blok,
    ubah,
}: {
    blok: BlokProgram;
    ubah: (blok: BlokProgram) => void;
}) {
    const [mengunggah, aturMengunggah] = useState(false);
    const [galatUnggah, aturGalatUnggah] = useState('');

    if (blok.type === 'text') {
        return (
            <div className="space-y-4">
                <EditorTeks
                    label="Konten teks"
                    nilai={blok.payload.content}
                    ubah={(content) => ubah({ ...blok, payload: { ...blok.payload, content } })}
                    placeholder="Jelaskan materi, bentuk kegiatan, atau cerita di balik program ini…"
                    izinkanGambar={false}
                    ringkas
                />
                <div className="max-w-xs">
                    <Kolom label="Lebar tampilan">
                        {(id) => (
                            <select
                                id={id}
                                className="isian"
                                value={blok.payload.width}
                                onChange={(acara) => ubah({ ...blok, payload: { ...blok.payload, width: acara.target.value === 'wide' ? 'wide' : 'normal' } })}
                            >
                                <option value="normal">Nyaman dibaca</option>
                                <option value="wide">Lebar penuh</option>
                            </select>
                        )}
                    </Kolom>
                </div>
            </div>
        );
    }

    if (blok.type === 'list') {
        const items = blok.payload.items.length > 0 ? blok.payload.items : [''];

        return (
            <div className="space-y-4">
                <div className="formulir-ganda">
                    <Isian
                        label="Judul daftar"
                        placeholder="Misal: Cocok untuk / Materi pokok / Kebutuhan"
                        value={blok.payload.title}
                        onChange={(acara) => ubah({ ...blok, payload: { ...blok.payload, title: acara.target.value } })}
                    />
                    <Kolom label="Gaya daftar">
                        {(id) => (
                            <select
                                id={id}
                                className="isian"
                                value={blok.payload.style}
                                onChange={(acara) => ubah({ ...blok, payload: { ...blok.payload, style: acara.target.value as 'check' | 'bullet' | 'number' } })}
                            >
                                <option value="check">Kartu centang</option>
                                <option value="bullet">Daftar poin</option>
                                <option value="number">Tahapan bernomor</option>
                            </select>
                        )}
                    </Kolom>
                </div>
                <IsianTeks
                    label="Keterangan singkat (opsional)"
                    nilai={blok.payload.description}
                    baris={2}
                    ubah={(description) => ubah({ ...blok, payload: { ...blok.payload, description } })}
                />
                <div className="space-y-2.5">
                    <p className="text-[13px] font-semibold">Butir daftar</p>
                    {items.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                            <input
                                type="text"
                                className="isian"
                                value={item}
                                placeholder={`Butir ${idx + 1}`}
                                onChange={(acara) => ubah({
                                    ...blok,
                                    payload: {
                                        ...blok.payload,
                                        items: items.map((v, i) => (i === idx ? acara.target.value : v)),
                                    },
                                })}
                            />
                            <button
                                type="button"
                                aria-label={`Hapus butir ${idx + 1}`}
                                onClick={() => ubah({
                                    ...blok,
                                    payload: { ...blok.payload, items: items.filter((_, i) => i !== idx) },
                                })}
                                className="tombol-hapus h-[42px] w-[42px] shrink-0 justify-center px-0"
                            >
                                <Trash2 size={15} aria-hidden="true" />
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={() => ubah({ ...blok, payload: { ...blok.payload, items: [...items, ''] } })}
                        className="tombol-sekunder"
                    >
                        <Plus size={15} aria-hidden="true" /> Tambah butir
                    </button>
                </div>
            </div>
        );
    }

    if (blok.type === 'cards') {
        const items = blok.payload.items;

        return (
            <div className="space-y-4">
                <div className="formulir-ganda">
                    <Isian
                        label="Judul bagian"
                        placeholder="Misal: Pilihan Sajian / Fokus Kegiatan"
                        value={blok.payload.title}
                        onChange={(acara) => ubah({ ...blok, payload: { ...blok.payload, title: acara.target.value } })}
                    />
                    <Kolom label="Jumlah kolom">
                        {(id) => (
                            <select
                                id={id}
                                className="isian"
                                value={blok.payload.columns}
                                onChange={(acara) => ubah({ ...blok, payload: { ...blok.payload, columns: Number(acara.target.value) === 2 ? 2 : 3 } })}
                            >
                                <option value={2}>2 kolom</option>
                                <option value={3}>3 kolom</option>
                            </select>
                        )}
                    </Kolom>
                </div>
                <IsianTeks
                    label="Keterangan singkat (opsional)"
                    nilai={blok.payload.description}
                    baris={2}
                    ubah={(description) => ubah({ ...blok, payload: { ...blok.payload, description } })}
                />
                <div className="space-y-3">
                    {items.map((kartu, idx) => (
                        <div key={idx} className="panel-batas panel-tabel-kepala grid gap-3 rounded-xl border p-3.5 md:grid-cols-[1fr_1.4fr_auto]">
                            <input
                                type="text"
                                className="isian"
                                placeholder="Judul kartu"
                                value={kartu.title}
                                onChange={(acara) => ubah({
                                    ...blok,
                                    payload: {
                                        ...blok.payload,
                                        items: items.map((k, i) => (i === idx ? { ...k, title: acara.target.value } : k)),
                                    },
                                })}
                            />
                            <textarea
                                rows={2}
                                className="isian"
                                placeholder="Deskripsi singkat"
                                value={kartu.description}
                                onChange={(acara) => ubah({
                                    ...blok,
                                    payload: {
                                        ...blok.payload,
                                        items: items.map((k, i) => (i === idx ? { ...k, description: acara.target.value } : k)),
                                    },
                                })}
                            />
                            <button
                                type="button"
                                aria-label={`Hapus kartu ${idx + 1}`}
                                onClick={() => ubah({
                                    ...blok,
                                    payload: { ...blok.payload, items: items.filter((_, i) => i !== idx) },
                                })}
                                className="tombol-hapus h-[42px] w-[42px] justify-center px-0"
                            >
                                <Trash2 size={15} aria-hidden="true" />
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={() => ubah({ ...blok, payload: { ...blok.payload, items: [...items, { title: '', description: '' }] } })}
                        className="tombol-sekunder"
                    >
                        <Plus size={15} aria-hidden="true" /> Tambah kartu
                    </button>
                </div>
            </div>
        );
    }

    if (blok.type === 'galeri') {
        const unggahBanyak = async (files: FileList | null) => {
            if (!files?.length) return;
            if (blok.payload.images.length + files.length > 12) {
                aturGalatUnggah('Maksimal 12 foto dalam satu galeri.');
                return;
            }
            aturMengunggah(true);
            aturGalatUnggah('');
            try {
                const baru: BlokProgramImage[] = [];
                for (const file of Array.from(files)) {
                    const hasil = await unggahGambarMedia(file);
                    baru.push({
                        url: hasil.url,
                        path: hasil.path,
                        alt: file.name.replace(/\.[^.]+$/, '').replaceAll('-', ' '),
                        caption: '',
                    });
                }
                ubah({
                    ...blok,
                    payload: { ...blok.payload, images: [...blok.payload.images, ...baru] },
                });
            } catch (err) {
                aturGalatUnggah(err instanceof Error ? err.message : 'Foto gagal diunggah.');
            } finally {
                aturMengunggah(false);
            }
        };

        return (
            <div className="space-y-4">
                <div className="formulir-ganda">
                    <Isian
                        label="Judul galeri"
                        placeholder="Misal: Dokumentasi Pementasan"
                        value={blok.payload.title}
                        onChange={(acara) => ubah({ ...blok, payload: { ...blok.payload, title: acara.target.value } })}
                    />
                    <Kolom label="Tampilan foto">
                        {(id) => (
                            <select
                                id={id}
                                className="isian"
                                value={blok.payload.display}
                                onChange={(acara) => ubah({ ...blok, payload: { ...blok.payload, display: acara.target.value === 'grid' ? 'grid' : 'carousel' } })}
                            >
                                <option value="carousel">Carousel bergantian</option>
                                <option value="grid">Grid semua terlihat</option>
                            </select>
                        )}
                    </Kolom>
                </div>
                <IsianTeks
                    label="Keterangan singkat (opsional)"
                    nilai={blok.payload.description}
                    baris={2}
                    ubah={(description) => ubah({ ...blok, payload: { ...blok.payload, description } })}
                />
                <label className="inline-flex min-h-10 items-center gap-2.5 text-sm font-medium">
                    <input
                        type="checkbox"
                        checked={blok.payload.lightbox}
                        onChange={(acara) => ubah({ ...blok, payload: { ...blok.payload, lightbox: acara.target.checked } })}
                        className="h-4 w-4 accent-[#9b462b]"
                    />
                    Foto bisa diklik untuk diperbesar
                </label>

                {blok.payload.images.length > 0 && (
                    <div className="grid gap-3.5 sm:grid-cols-2">
                        {blok.payload.images.map((gambar, idx) => (
                            <div key={`${gambar.url}-${idx}`} className="panel-batas panel-tabel-kepala space-y-2.5 rounded-xl border p-3">
                                <img src={gambar.url} alt={gambar.alt} className="aspect-video w-full rounded-lg object-cover" />
                                <input
                                    type="text"
                                    className="isian"
                                    placeholder="Teks alternatif foto"
                                    value={gambar.alt}
                                    onChange={(acara) => ubah({
                                        ...blok,
                                        payload: {
                                            ...blok.payload,
                                            images: blok.payload.images.map((g, i) => (i === idx ? { ...g, alt: acara.target.value } : g)),
                                        },
                                    })}
                                />
                                <input
                                    type="text"
                                    className="isian"
                                    placeholder="Keterangan foto (opsional)"
                                    value={gambar.caption}
                                    onChange={(acara) => ubah({
                                        ...blok,
                                        payload: {
                                            ...blok.payload,
                                            images: blok.payload.images.map((g, i) => (i === idx ? { ...g, caption: acara.target.value } : g)),
                                        },
                                    })}
                                />
                                <button
                                    type="button"
                                    onClick={() => ubah({
                                        ...blok,
                                        payload: { ...blok.payload, images: blok.payload.images.filter((_, i) => i !== idx) },
                                    })}
                                    className="tombol-hapus"
                                >
                                    <Trash2 size={14} aria-hidden="true" /> Hapus foto
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                <label className="panel-dropzone flex cursor-pointer flex-col items-center justify-center px-4 py-6 text-center">
                    {mengunggah ? (
                        <LoaderCircle className="h-6 w-6 animate-spin" aria-hidden="true" />
                    ) : (
                        <Images className="h-6 w-6 opacity-75" aria-hidden="true" />
                    )}
                    <span className="mt-2 text-sm font-semibold">
                        {mengunggah ? 'Mengunggah foto…' : 'Tambah foto dokumentasi (bisa pilih banyak sekaligus)'}
                    </span>
                    <span className="panel-teks-muda mt-1 text-xs">JPG, PNG, atau WebP maksimal 5 MB per foto</span>
                    <input
                        type="file"
                        multiple
                        accept="image/jpeg,image/png,image/webp"
                        disabled={mengunggah}
                        className="sr-only"
                        onChange={(acara) => void unggahBanyak(acara.target.files)}
                    />
                </label>
                {galatUnggah && <p className="pesan-galat">{galatUnggah}</p>}
            </div>
        );
    }

    if (blok.type === 'stats') {
        const items = blok.payload.items;

        return (
            <div className="space-y-4">
                <Isian
                    label="Judul bagian (opsional)"
                    placeholder="Misal: Jejak & Skala Program"
                    value={blok.payload.title}
                    onChange={(acara) => ubah({ ...blok, payload: { ...blok.payload, title: acara.target.value } })}
                />
                <div className="space-y-2.5">
                    {items.map((stat, idx) => (
                        <div key={idx} className="grid gap-2.5 sm:grid-cols-[1fr_2fr_auto]">
                            <input
                                type="text"
                                className="isian"
                                placeholder="Angka (misal: 2–3 Jam)"
                                value={stat.value}
                                onChange={(acara) => ubah({
                                    ...blok,
                                    payload: {
                                        ...blok.payload,
                                        items: items.map((s, i) => (i === idx ? { ...s, value: acara.target.value } : s)),
                                    },
                                })}
                            />
                            <input
                                type="text"
                                className="isian"
                                placeholder="Keterangan (misal: Durasi pementasan fleksibel)"
                                value={stat.label}
                                onChange={(acara) => ubah({
                                    ...blok,
                                    payload: {
                                        ...blok.payload,
                                        items: items.map((s, i) => (i === idx ? { ...s, label: acara.target.value } : s)),
                                    },
                                })}
                            />
                            <button
                                type="button"
                                aria-label={`Hapus angka ${idx + 1}`}
                                onClick={() => ubah({
                                    ...blok,
                                    payload: { ...blok.payload, items: items.filter((_, i) => i !== idx) },
                                })}
                                className="tombol-hapus h-[42px] w-[42px] justify-center px-0"
                            >
                                <Trash2 size={15} aria-hidden="true" />
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={() => ubah({ ...blok, payload: { ...blok.payload, items: [...items, { value: '', label: '' }] } })}
                        className="tombol-sekunder"
                    >
                        <Plus size={15} aria-hidden="true" /> Tambah angka
                    </button>
                </div>
            </div>
        );
    }

    if (blok.type === 'link') {
        return (
            <div className="space-y-4">
                <div className="formulir-ganda">
                    <Isian
                        label="Judul ajakan"
                        placeholder="Misal: Tertarik mengundang program ini?"
                        value={blok.payload.title}
                        onChange={(acara) => ubah({ ...blok, payload: { ...blok.payload, title: acara.target.value } })}
                    />
                    <Isian
                        label="Teks tombol"
                        placeholder="Misal: Hubungi via WhatsApp"
                        value={blok.payload.label}
                        onChange={(acara) => ubah({ ...blok, payload: { ...blok.payload, label: acara.target.value } })}
                    />
                </div>
                <IsianTeks
                    label="Keterangan"
                    nilai={blok.payload.description}
                    baris={2}
                    ubah={(description) => ubah({ ...blok, payload: { ...blok.payload, description } })}
                />
                <div className="formulir-ganda">
                    <Isian
                        label="Tujuan (ketik 'whatsapp' atau URL/jalur)"
                        petunjuk="Isi 'whatsapp' untuk langsung membuka WhatsApp sanggar."
                        value={blok.payload.url}
                        onChange={(acara) => ubah({ ...blok, payload: { ...blok.payload, url: acara.target.value } })}
                    />
                    <Kolom label="Gaya tombol">
                        {(id) => (
                            <select
                                id={id}
                                className="isian"
                                value={blok.payload.style}
                                onChange={(acara) => ubah({ ...blok, payload: { ...blok.payload, style: acara.target.value === 'outline' ? 'outline' : 'primary' } })}
                            >
                                <option value="primary">Tombol utama</option>
                                <option value="outline">Tombol garis</option>
                            </select>
                        )}
                    </Kolom>
                </div>
            </div>
        );
    }

    return (
        <div className="panel-batas panel-tabel-kepala rounded-xl border border-dashed px-4 py-5 text-center text-sm">
            Garis pemisah visual antarbagian pada halaman program.
        </div>
    );
}

export function PenyusunBlokProgram({
    blok,
    ubah,
}: {
    blok: BlokProgram[];
    ubah: (blok: BlokProgram[]) => void;
}) {
    const [bukaPemilih, aturBukaPemilih] = useState(false);

    function tambah(tipe: BlokProgramType) {
        ubah([...blok, buatBlokProgram(tipe)]);
        aturBukaPemilih(false);
    }

    function geser(indeks: number, arah: -1 | 1) {
        const tujuan = indeks + arah;
        if (tujuan < 0 || tujuan >= blok.length) return;
        const salinan = [...blok];
        [salinan[indeks], salinan[tujuan]] = [salinan[tujuan], salinan[indeks]];
        ubah(salinan);
    }

    return (
        <div className="space-y-4">
            {blok.length === 0 ? (
                <div className="panel-dropzone px-6 py-10 text-center">
                    <p className="text-sm font-semibold">Belum ada bagian konten di program ini.</p>
                    <p className="panel-teks-muda mt-1 text-xs">
                        Susun halaman program secara bebas dengan teks, daftar, kartu, galeri foto, atau angka sorotan.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {blok.map((item, indeks) => {
                        const Ikon = petaIkon[item.type] ?? FileText;

                        return (
                            <article
                                key={item.uid || `${item.type}-${indeks}`}
                                className={`panel-kartu overflow-hidden rounded-xl border transition ${
                                    item.is_active === false ? 'opacity-65' : ''
                                }`}
                            >
                                <header className="panel-batas panel-tabel-kepala flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
                                    <div className="flex min-w-0 items-center gap-3">
                                        <span className="panel-ikon-wadah inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg">
                                            <Ikon className="h-4 w-4" aria-hidden={true} />
                                        </span>
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="panel-teks-muda font-mono text-xs font-bold">
                                                    {String(indeks + 1).padStart(2, '0')}
                                                </span>
                                                <span className="text-sm font-bold">{petaLabel[item.type]}</span>
                                                {item.is_active === false && (
                                                    <span className="panel-teks-muda text-xs font-medium">(Tersembunyi)</span>
                                                )}
                                            </div>
                                            <p className="panel-teks-muda truncate text-xs">{ringkasanBlok(item)}</p>
                                        </div>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-1">
                                        <button
                                            type="button"
                                            title={item.is_active === false ? 'Tampilkan bagian' : 'Sembunyikan bagian'}
                                            aria-label={item.is_active === false ? 'Tampilkan bagian' : 'Sembunyikan bagian'}
                                            onClick={() => ubah(blok.map((b, i) => (i === indeks ? { ...b, is_active: b.is_active === false } : b)))}
                                            className="panel-tombol-hantu inline-flex h-9 w-9 items-center justify-center rounded-lg"
                                        >
                                            {item.is_active === false ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                                        </button>
                                        <button
                                            type="button"
                                            disabled={indeks === 0}
                                            title="Naikkan bagian"
                                            aria-label="Naikkan bagian"
                                            onClick={() => geser(indeks, -1)}
                                            className="panel-tombol-hantu inline-flex h-9 w-9 items-center justify-center rounded-lg disabled:opacity-30"
                                        >
                                            <ArrowUp size={16} aria-hidden="true" />
                                        </button>
                                        <button
                                            type="button"
                                            disabled={indeks === blok.length - 1}
                                            title="Turunkan bagian"
                                            aria-label="Turunkan bagian"
                                            onClick={() => geser(indeks, 1)}
                                            className="panel-tombol-hantu inline-flex h-9 w-9 items-center justify-center rounded-lg disabled:opacity-30"
                                        >
                                            <ArrowDown size={16} aria-hidden="true" />
                                        </button>
                                        <button
                                            type="button"
                                            title="Hapus bagian"
                                            aria-label="Hapus bagian"
                                            onClick={() => {
                                                if (!window.confirm(`Hapus bagian "${petaLabel[item.type]}" ini?`)) return;
                                                ubah(blok.filter((_, i) => i !== indeks));
                                            }}
                                            className="tombol-hapus h-9 w-9 justify-center px-0"
                                        >
                                            <Trash2 size={16} aria-hidden="true" />
                                        </button>
                                    </div>
                                </header>

                                <div className="p-4 sm:p-5">
                                    <EditorIsiBlok
                                        blok={item}
                                        ubah={(baru) => ubah(blok.map((b, i) => (i === indeks ? baru : b)))}
                                    />
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}

            <div className="space-y-3 pt-1">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                        type="button"
                        disabled={blok.length >= 30}
                        onClick={() => aturBukaPemilih((v) => !v)}
                        className="tombol-sekunder"
                    >
                        <Plus size={16} aria-hidden="true" />
                        <span>{bukaPemilih ? 'Tutup pilihan bagian' : 'Tambah bagian konten'}</span>
                    </button>
                    <span className="panel-teks-muda text-xs tabular-nums">{blok.length}/30 bagian</span>
                </div>

                {bukaPemilih && (
                    <div className="panel-kartu grid gap-2.5 rounded-xl border p-3.5 sm:grid-cols-2 lg:grid-cols-3">
                        {opsiBlok.map((opsi) => {
                            const Ikon = opsi.ikon;
                            return (
                                <button
                                    key={opsi.value}
                                    type="button"
                                    onClick={() => tambah(opsi.value)}
                                    className="panel-batas panel-baris flex items-start gap-3 rounded-xl border p-3 text-left transition"
                                >
                                    <span className="panel-ikon-wadah inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
                                        <Ikon className="h-4 w-4" aria-hidden={true} />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-sm font-bold">{opsi.label}</span>
                                        <span className="panel-teks-muda mt-0.5 block text-xs leading-relaxed">{opsi.deskripsi}</span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
