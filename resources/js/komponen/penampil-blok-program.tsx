import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    Check,
    ChevronLeft,
    ChevronRight,
    Expand,
    X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { BlokProgram } from '../tipe';
import { TautanLuar, whatsapp } from './publik';

function GaleriBlok({
    blok,
}: {
    blok: Extract<BlokProgram, { type: 'galeri' }>;
}) {
    const { title, description, display, lightbox, images } = blok.payload;
    const [indeksAktif, aturIndeksAktif] = useState(0);
    const [modalIndeks, aturModalIndeks] = useState<number | null>(null);

    useEffect(() => {
        if (display !== 'carousel' || images.length < 2 || modalIndeks !== null) return;
        const timer = window.setInterval(() => {
            aturIndeksAktif((c) => (c + 1) % images.length);
        }, 5000);
        return () => window.clearInterval(timer);
    }, [display, images.length, modalIndeks]);

    useEffect(() => {
        if (modalIndeks === null) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') aturModalIndeks(null);
            if (e.key === 'ArrowLeft') aturModalIndeks((c) => (c === null ? null : (c - 1 + images.length) % images.length));
            if (e.key === 'ArrowRight') aturModalIndeks((c) => (c === null ? null : (c + 1) % images.length));
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [images.length, modalIndeks]);

    if (images.length === 0) return null;

    const fotoSekarang = images[indeksAktif] ?? images[0];

    return (
        <section className="border-y border-[#ded3c4] bg-[#fffdf8] py-12 sm:py-16">
            <div className="wadah">
                <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-12">
                    <div>
                        <p className="text-xs font-bold tracking-[0.14em] text-[#9b462b] uppercase">Dokumentasi</p>
                        {title && <h2 className="font-tajuk mt-2 text-3xl font-medium text-[#202924] sm:text-4xl">{title}</h2>}
                        {description && <p className="mt-3 text-sm leading-relaxed text-[#4b554d] sm:text-base">{description}</p>}
                    </div>

                    {display === 'carousel' ? (
                        <div className="relative overflow-hidden rounded-2xl border border-[#ded3c4] bg-[#203830]">
                            <button
                                type="button"
                                onClick={() => lightbox && aturModalIndeks(indeksAktif)}
                                className="group relative block w-full text-left"
                                aria-label={lightbox ? `Perbesar foto ${fotoSekarang.alt || title}` : undefined}
                            >
                                <img
                                    src={fotoSekarang.url}
                                    alt={fotoSekarang.alt}
                                    className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                                    loading="lazy"
                                />
                                {(fotoSekarang.caption || lightbox) && (
                                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-[#202924]/85 via-[#202924]/30 to-transparent p-5 text-white">
                                        <span className="text-sm font-medium">{fotoSekarang.caption}</span>
                                        {lightbox && (
                                            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 backdrop-blur-xs">
                                                <Expand size={15} aria-hidden="true" />
                                            </span>
                                        )}
                                    </span>
                                )}
                            </button>
                            {images.length > 1 && (
                                <div className="absolute right-4 bottom-4 flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => aturIndeksAktif((indeksAktif - 1 + images.length) % images.length)}
                                        aria-label="Foto sebelumnya"
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#fcf9f2]/90 text-[#202924] shadow-sm hover:bg-white"
                                    >
                                        <ChevronLeft size={18} aria-hidden="true" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => aturIndeksAktif((indeksAktif + 1) % images.length)}
                                        aria-label="Foto berikutnya"
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#fcf9f2]/90 text-[#202924] shadow-sm hover:bg-white"
                                    >
                                        <ChevronRight size={18} aria-hidden="true" />
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                            {images.map((gambar, idx) => (
                                <button
                                    key={`${gambar.url}-${idx}`}
                                    type="button"
                                    onClick={() => lightbox && aturModalIndeks(idx)}
                                    className={`group relative overflow-hidden rounded-xl border border-[#ded3c4] bg-[#f1e9da] text-left ${
                                        idx === 0 && images.length > 2 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                                    }`}
                                >
                                    <img
                                        src={gambar.url}
                                        alt={gambar.alt}
                                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                    {gambar.caption && (
                                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 text-xs font-medium text-white">
                                            {gambar.caption}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {modalIndeks !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Pratinjau foto"
                    onClick={() => aturModalIndeks(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
                >
                    <div onClick={(e) => e.stopPropagation()} className="relative max-w-4xl">
                        <button
                            type="button"
                            onClick={() => aturModalIndeks(null)}
                            aria-label="Tutup foto"
                            className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 text-white hover:bg-white/25"
                        >
                            <X size={18} aria-hidden="true" />
                        </button>
                        <img
                            src={images[modalIndeks].url}
                            alt={images[modalIndeks].alt}
                            className="max-h-[80vh] w-auto rounded-xl object-contain"
                        />
                        {images[modalIndeks].caption && (
                            <p className="mt-3 text-center text-sm text-white/85">{images[modalIndeks].caption}</p>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}

export function PenampilBlokProgram({
    blok,
    judulProgram,
    nomorWhatsapp,
    namaSanggar,
}: {
    blok: BlokProgram[];
    judulProgram: string;
    nomorWhatsapp: string;
    namaSanggar: string;
}) {
    return (
        <div>
            {blok.map((item, indeks) => {
                const key = item.uid || `${item.type}-${indeks}`;

                if (item.type === 'text') {
                    if (!item.payload.content) return null;
                    return (
                        <section key={key} className="py-10 sm:py-14">
                            <div className="wadah">
                                <div
                                    className={`isi-artikel ${item.payload.width === 'wide' ? 'max-w-5xl' : 'max-w-3xl'}`}
                                    dangerouslySetInnerHTML={{ __html: item.payload.content }}
                                />
                            </div>
                        </section>
                    );
                }

                if (item.type === 'galeri') {
                    return <GaleriBlok key={key} blok={item} />;
                }

                if (item.type === 'list') {
                    if (item.payload.items.length === 0) return null;

                    if (item.payload.style === 'check') {
                        return (
                            <section key={key} className="border-y border-[#ded3c4] bg-[#f1e9da]/45 py-12 sm:py-16">
                                <div className="wadah">
                                    {item.payload.title && (
                                        <h2 className="font-tajuk text-3xl font-medium text-[#202924] sm:text-4xl">
                                            {item.payload.title}
                                        </h2>
                                    )}
                                    {item.payload.description && (
                                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4b554d] sm:text-base">
                                            {item.payload.description}
                                        </p>
                                    )}
                                    <ul className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                                        {item.payload.items.map((butir, i) => (
                                            <li key={i} className="flex items-start gap-3 rounded-xl border border-[#ded3c4] bg-[#fffdf8] p-4">
                                                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#203830] text-[#fcf9f2]">
                                                    <Check size={14} aria-hidden="true" />
                                                </span>
                                                <span className="text-sm leading-relaxed text-[#202924]">{butir}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </section>
                        );
                    }

                    if (item.payload.style === 'number') {
                        return (
                            <section key={key} className="py-12 sm:py-16">
                                <div className="wadah grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
                                    <div>
                                        {item.payload.title && (
                                            <h2 className="font-tajuk text-3xl font-medium text-[#202924] sm:text-4xl">
                                                {item.payload.title}
                                            </h2>
                                        )}
                                        {item.payload.description && (
                                            <p className="mt-2 text-sm leading-relaxed text-[#4b554d] sm:text-base">
                                                {item.payload.description}
                                            </p>
                                        )}
                                    </div>
                                    <ol className="grid gap-3.5 sm:grid-cols-2">
                                        {item.payload.items.map((butir, i) => (
                                            <li key={i} className="rounded-xl border border-[#ded3c4] bg-[#fffdf8] p-5">
                                                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#f1e9da] text-xs font-bold text-[#9b462b]">
                                                    {String(i + 1).padStart(2, '0')}
                                                </span>
                                                <p className="mt-3 text-sm leading-relaxed font-medium text-[#202924]">{butir}</p>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            </section>
                        );
                    }

                    return (
                        <section key={key} className="py-12 sm:py-16">
                            <div className="wadah grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
                                <div>
                                    {item.payload.title && (
                                        <h2 className="font-tajuk text-3xl font-medium text-[#202924] sm:text-4xl">
                                            {item.payload.title}
                                        </h2>
                                    )}
                                    {item.payload.description && (
                                        <p className="mt-2 text-sm leading-relaxed text-[#4b554d] sm:text-base">
                                            {item.payload.description}
                                        </p>
                                    )}
                                </div>
                                <ul className="divide-y divide-[#ded3c4] rounded-2xl border border-[#ded3c4] bg-[#fffdf8] px-6 py-2">
                                    {item.payload.items.map((butir, i) => (
                                        <li key={i} className="flex items-start gap-3.5 py-3.5">
                                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#9b462b]" aria-hidden="true" />
                                            <span className="text-sm leading-relaxed text-[#202924] sm:text-base">{butir}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>
                    );
                }

                if (item.type === 'cards') {
                    if (item.payload.items.length === 0) return null;
                    const gridKelas = item.payload.columns === 2
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

                    return (
                        <section key={key} className="py-12 sm:py-16">
                            <div className="wadah">
                                {item.payload.title && (
                                    <h2 className="font-tajuk text-3xl font-medium text-[#202924] sm:text-4xl">
                                        {item.payload.title}
                                    </h2>
                                )}
                                {item.payload.description && (
                                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4b554d] sm:text-base">
                                        {item.payload.description}
                                    </p>
                                )}
                                <div className={`mt-7 grid gap-5 ${gridKelas}`}>
                                    {item.payload.items.map((kartu, i) => (
                                        <article key={i} className="rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6">
                                            <span className="font-mono text-xs font-bold text-[#9b462b]">
                                                #{String(i + 1).padStart(2, '0')}
                                            </span>
                                            <h3 className="font-tajuk mt-3 text-2xl font-medium text-[#202924]">{kartu.title}</h3>
                                            {kartu.description && (
                                                <p className="mt-2 text-sm leading-relaxed text-[#4b554d]">{kartu.description}</p>
                                            )}
                                        </article>
                                    ))}
                                </div>
                            </div>
                        </section>
                    );
                }

                if (item.type === 'stats') {
                    if (item.payload.items.length === 0) return null;
                    return (
                        <section key={key} className="bagian-pita py-12 sm:py-16">
                            <div className="wadah">
                                {item.payload.title && (
                                    <h2 className="font-tajuk mb-8 text-center text-3xl font-medium text-[#fcf9f2]">
                                        {item.payload.title}
                                    </h2>
                                )}
                                <div className="grid grid-cols-2 divide-y divide-white/15 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                                    {item.payload.items.map((stat, i) => (
                                        <div key={i} className="p-5 text-center">
                                            <p className="font-tajuk text-3xl font-medium text-[#f0c58f] sm:text-4xl">{stat.value}</p>
                                            <p className="mt-1.5 text-xs font-semibold tracking-wider text-[#dce3dc] uppercase">{stat.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    );
                }

                if (item.type === 'link') {
                    const tujuan = item.payload.url === 'whatsapp'
                        ? whatsapp(nomorWhatsapp, `Halo ${namaSanggar}, saya ingin berdiskusi mengenai program ${judulProgram}.`)
                        : item.payload.url;

                    return (
                        <section key={key} className="py-10 sm:py-14">
                            <div className="wadah">
                                <div className="flex flex-col justify-between gap-6 rounded-2xl bg-[#203830] px-6 py-8 text-[#fcf9f2] sm:px-10 lg:flex-row lg:items-center">
                                    <div className="max-w-2xl">
                                        {item.payload.title && (
                                            <h2 className="font-tajuk text-2xl font-medium text-[#fcf9f2] sm:text-3xl">
                                                {item.payload.title}
                                            </h2>
                                        )}
                                        {item.payload.description && (
                                            <p className="mt-2 text-sm leading-relaxed text-[#dce3dc] sm:text-base">
                                                {item.payload.description}
                                            </p>
                                        )}
                                    </div>
                                    {tujuan && (
                                        tujuan.startsWith('/') ? (
                                            <Link href={tujuan} className={item.payload.style === 'primary' ? 'tombol' : 'tombol-sekunder border-white/25 text-white'}>
                                                <span>{item.payload.label || 'Buka tautan'}</span>
                                                <ArrowRight size={16} aria-hidden="true" />
                                            </Link>
                                        ) : (
                                            <TautanLuar href={tujuan} tombol={item.payload.style === 'primary'}>
                                                {item.payload.label || 'Hubungi Sanggar'}
                                            </TautanLuar>
                                        )
                                    )}
                                </div>
                            </div>
                        </section>
                    );
                }

                return (
                    <div key={key} className="wadah py-4" aria-hidden="true">
                        <div className="h-px bg-[#ded3c4]" />
                    </div>
                );
            })}
        </div>
    );
}
