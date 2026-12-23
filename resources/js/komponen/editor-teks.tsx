import { Image } from '@tiptap/extension-image';
import { Link as TiptapLink } from '@tiptap/extension-link';
import { Placeholder } from '@tiptap/extension-placeholder';
import { TextAlign } from '@tiptap/extension-text-align';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import {
    AlignCenter,
    AlignJustify,
    AlignLeft,
    AlignRight,
    Bold,
    Check,
    Heading2,
    Heading3,
    ImagePlus,
    Italic,
    Link2,
    List,
    ListOrdered,
    LoaderCircle,
    Minus,
    Quote,
    Redo2,
    Strikethrough,
    Undo2,
    Unlink,
    X,
} from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';

function TombolAlat({
    label,
    aktif = false,
    nonaktif = false,
    klik,
    children,
}: {
    label: string;
    aktif?: boolean;
    nonaktif?: boolean;
    klik: () => void;
    children: ReactNode;
}) {
    return (
        <button
            type="button"
            title={label}
            aria-label={label}
            aria-pressed={aktif}
            disabled={nonaktif}
            data-aktif={aktif}
            onClick={klik}
            className="panel-tiptap-btn inline-flex h-9 w-9 items-center justify-center disabled:cursor-not-allowed disabled:opacity-35"
        >
            {children}
        </button>
    );
}

function hitungKata(html: string): number {
    const teks = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    return teks ? teks.split(' ').length : 0;
}

export async function unggahGambarMedia(berkas: File): Promise<{ url: string; path: string }> {
    const form = new FormData();
    form.append('berkas', berkas);
    const csrf = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content ?? '';

    const respons = await fetch('/pengelola/media/unggah', {
        method: 'POST',
        headers: {
            Accept: 'application/json',
            'X-CSRF-TOKEN': csrf,
        },
        body: form,
        credentials: 'same-origin',
    });

    const data = (await respons.json().catch(() => null)) as {
        url?: string;
        path?: string;
        errors?: { berkas?: string[] };
        message?: string;
    } | null;

    if (!respons.ok || !data?.url) {
        throw new Error(data?.errors?.berkas?.[0] ?? data?.message ?? 'Foto gagal diunggah.');
    }

    return { url: data.url, path: data.path ?? '' };
}

export function EditorTeks({
    label,
    nilai,
    ubah,
    galat,
    placeholder = 'Tulis naskah di sini…',
    izinkanGambar = true,
    ringkas = false,
    tampilkanStatistik = false,
}: {
    label: string;
    nilai: string;
    ubah: (html: string) => void;
    galat?: string;
    placeholder?: string;
    izinkanGambar?: boolean;
    ringkas?: boolean;
    tampilkanStatistik?: boolean;
}) {
    const id = useId();
    const inputGambarRef = useRef<HTMLInputElement>(null);
    const editorRef = useRef<ReturnType<typeof useEditor>>(null);
    const [mengunggah, aturMengunggah] = useState(false);
    const [galatUnggah, aturGalatUnggah] = useState('');
    const [kotakTautan, aturKotakTautan] = useState(false);
    const [alamatTautan, aturAlamatTautan] = useState('https://');

    const sisipkanFoto = async (berkas: File | null) => {
        const instans = editorRef.current;
        if (!berkas || !instans) return;

        if (!berkas.type.startsWith('image/')) {
            aturGalatUnggah('Pilih berkas gambar berformat JPG, PNG, atau WebP.');
            return;
        }

        aturMengunggah(true);
        aturGalatUnggah('');
        try {
            const hasil = await unggahGambarMedia(berkas);
            instans.chain().focus().setImage({
                src: hasil.url,
                alt: berkas.name.replace(/\.[^.]+$/, ''),
            }).run();
        } catch (err) {
            aturGalatUnggah(err instanceof Error ? err.message : 'Foto gagal diunggah.');
        } finally {
            aturMengunggah(false);
            if (inputGambarRef.current) {
                inputGambarRef.current.value = '';
            }
        }
    };

    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit.configure({
                heading: { levels: [2, 3] },
                link: false,
            }),
            TiptapLink.configure({
                openOnClick: false,
                autolink: true,
                HTMLAttributes: {
                    target: '_blank',
                    rel: 'noopener noreferrer',
                },
            }),
            Image.configure({ allowBase64: false }),
            TextAlign.configure({
                types: ['heading', 'paragraph'],
                alignments: ['left', 'center', 'right', 'justify'],
            }),
            Placeholder.configure({ placeholder }),
        ],
        content: nilai || '',
        editorProps: {
            attributes: {
                id,
                'aria-invalid': galat ? 'true' : 'false',
                class: ringkas ? 'min-h-[180px]' : 'min-h-[380px]',
            },
            handleDrop: (_view, event, _slice, moved) => {
                if (!izinkanGambar || moved) return false;
                const berkas = event.dataTransfer?.files?.[0];
                if (berkas?.type.startsWith('image/')) {
                    event.preventDefault();
                    void sisipkanFoto(berkas);
                    return true;
                }
                return false;
            },
            handlePaste: (_view, event) => {
                if (!izinkanGambar) return false;
                const berkas = event.clipboardData?.files?.[0];
                if (berkas?.type.startsWith('image/')) {
                    event.preventDefault();
                    void sisipkanFoto(berkas);
                    return true;
                }
                return false;
            },
        },
        onUpdate: ({ editor: saatIni }) => {
            ubah(saatIni.getHTML());
        },
    });

    editorRef.current = editor;

    useEffect(() => {
        if (!editor) return;
        const sekarang = editor.getHTML();
        if (nilai !== sekarang && (nilai === '' || !editor.isFocused)) {
            editor.commands.setContent(nilai || '', { emitUpdate: false });
        }
    }, [editor, nilai]);

    const jumlahKata = hitungKata(nilai);
    const estimasiMenit = Math.max(1, Math.ceil(jumlahKata / 200));

    function bukaTautan() {
        if (!editor) return;
        const lama = (editor.getAttributes('link').href as string | undefined) ?? 'https://';
        aturAlamatTautan(lama);
        aturKotakTautan((v) => !v);
    }

    function terapkanTautan() {
        if (!editor) return;
        const bersih = alamatTautan.trim();
        if (!bersih) {
            editor.chain().focus().extendMarkRange('link').unsetLink().run();
        } else {
            editor.chain().focus().extendMarkRange('link').setLink({ href: bersih, target: '_blank' }).run();
        }
        aturKotakTautan(false);
    }

    return (
        <div className="kolom-formulir">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor={id} className="text-[13px] font-semibold tracking-[0.01em]">{label}</label>
                {tampilkanStatistik && (
                    <span className="panel-teks-muda text-xs tabular-nums">
                        {jumlahKata} kata · ~{estimasiMenit} menit baca
                    </span>
                )}
            </div>

            <div>
                <div
                    role="toolbar"
                    aria-label="Alat format tulisan"
                    className="panel-tiptap-toolbar sticky top-0 z-10 flex flex-wrap items-center gap-0.5 p-1.5"
                >
                    <TombolAlat label="Urungkan" nonaktif={!editor?.can().undo()} klik={() => editor?.chain().focus().undo().run()}>
                        <Undo2 size={16} aria-hidden="true" />
                    </TombolAlat>
                    <TombolAlat label="Ulangi" nonaktif={!editor?.can().redo()} klik={() => editor?.chain().focus().redo().run()}>
                        <Redo2 size={16} aria-hidden="true" />
                    </TombolAlat>

                    <span className="panel-batas mx-1 h-6 border-l" aria-hidden="true" />

                    <TombolAlat label="Judul bagian" aktif={!!editor?.isActive('heading', { level: 2 })} klik={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}>
                        <Heading2 size={16} aria-hidden="true" />
                    </TombolAlat>
                    <TombolAlat label="Subjudul" aktif={!!editor?.isActive('heading', { level: 3 })} klik={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}>
                        <Heading3 size={16} aria-hidden="true" />
                    </TombolAlat>
                    <TombolAlat label="Tebal" aktif={!!editor?.isActive('bold')} klik={() => editor?.chain().focus().toggleBold().run()}>
                        <Bold size={16} aria-hidden="true" />
                    </TombolAlat>
                    <TombolAlat label="Miring" aktif={!!editor?.isActive('italic')} klik={() => editor?.chain().focus().toggleItalic().run()}>
                        <Italic size={16} aria-hidden="true" />
                    </TombolAlat>
                    <TombolAlat label="Coret" aktif={!!editor?.isActive('strike')} klik={() => editor?.chain().focus().toggleStrike().run()}>
                        <Strikethrough size={16} aria-hidden="true" />
                    </TombolAlat>

                    <span className="panel-batas mx-1 h-6 border-l" aria-hidden="true" />

                    <TombolAlat label="Rata kiri" aktif={!!editor?.isActive({ textAlign: 'left' })} klik={() => editor?.chain().focus().setTextAlign('left').run()}>
                        <AlignLeft size={16} aria-hidden="true" />
                    </TombolAlat>
                    <TombolAlat label="Rata tengah" aktif={!!editor?.isActive({ textAlign: 'center' })} klik={() => editor?.chain().focus().setTextAlign('center').run()}>
                        <AlignCenter size={16} aria-hidden="true" />
                    </TombolAlat>
                    <TombolAlat label="Rata kanan" aktif={!!editor?.isActive({ textAlign: 'right' })} klik={() => editor?.chain().focus().setTextAlign('right').run()}>
                        <AlignRight size={16} aria-hidden="true" />
                    </TombolAlat>
                    <TombolAlat label="Rata kiri kanan" aktif={!!editor?.isActive({ textAlign: 'justify' })} klik={() => editor?.chain().focus().setTextAlign('justify').run()}>
                        <AlignJustify size={16} aria-hidden="true" />
                    </TombolAlat>

                    <span className="panel-batas mx-1 h-6 border-l" aria-hidden="true" />

                    <TombolAlat label="Daftar poin" aktif={!!editor?.isActive('bulletList')} klik={() => editor?.chain().focus().toggleBulletList().run()}>
                        <List size={16} aria-hidden="true" />
                    </TombolAlat>
                    <TombolAlat label="Daftar bernomor" aktif={!!editor?.isActive('orderedList')} klik={() => editor?.chain().focus().toggleOrderedList().run()}>
                        <ListOrdered size={16} aria-hidden="true" />
                    </TombolAlat>
                    <TombolAlat label="Kutipan" aktif={!!editor?.isActive('blockquote')} klik={() => editor?.chain().focus().toggleBlockquote().run()}>
                        <Quote size={16} aria-hidden="true" />
                    </TombolAlat>
                    <TombolAlat label="Garis pemisah" klik={() => editor?.chain().focus().setHorizontalRule().run()}>
                        <Minus size={16} aria-hidden="true" />
                    </TombolAlat>

                    <span className="panel-batas mx-1 h-6 border-l" aria-hidden="true" />

                    <TombolAlat label="Tautan" aktif={!!editor?.isActive('link') || kotakTautan} klik={bukaTautan}>
                        <Link2 size={16} aria-hidden="true" />
                    </TombolAlat>
                    {editor?.isActive('link') && (
                        <TombolAlat label="Hapus tautan" klik={() => editor.chain().focus().unsetLink().run()}>
                            <Unlink size={16} aria-hidden="true" />
                        </TombolAlat>
                    )}

                    {izinkanGambar && (
                        <>
                            <TombolAlat
                                label={mengunggah ? 'Mengunggah foto…' : 'Sisipkan foto'}
                                nonaktif={mengunggah}
                                klik={() => inputGambarRef.current?.click()}
                            >
                                {mengunggah
                                    ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
                                    : <ImagePlus size={16} aria-hidden="true" />}
                            </TombolAlat>
                            <input
                                ref={inputGambarRef}
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                className="sr-only"
                                onChange={(acara) => void sisipkanFoto(acara.target.files?.[0] ?? null)}
                            />
                        </>
                    )}
                </div>

                {kotakTautan && (
                    <div className="panel-batas panel-tabel-kepala flex flex-wrap items-center gap-2 border-x border-t px-3 py-2">
                        <input
                            type="url"
                            value={alamatTautan}
                            onChange={(acara) => aturAlamatTautan(acara.target.value)}
                            onKeyDown={(acara) => {
                                if (acara.key === 'Enter') {
                                    acara.preventDefault();
                                    terapkanTautan();
                                } else if (acara.key === 'Escape') {
                                    aturKotakTautan(false);
                                }
                            }}
                            placeholder="https://…"
                            aria-label="Alamat tautan"
                            className="isian min-w-48 flex-1"
                        />
                        <button type="button" onClick={terapkanTautan} className="tombol">
                            <Check size={15} aria-hidden="true" /> Pasang
                        </button>
                        <button type="button" onClick={() => aturKotakTautan(false)} className="tombol-sekunder" aria-label="Batal">
                            <X size={15} aria-hidden="true" />
                        </button>
                    </div>
                )}

                <EditorContent editor={editor} className="panel-tiptap-isi" data-galat={!!galat} />
            </div>

            {izinkanGambar && (
                <p className="panel-teks-muda text-xs">
                    Foto bisa disisipkan lewat tombol gambar, seret-lepas, atau tempel langsung dari clipboard.
                </p>
            )}
            {galatUnggah && <p className="pesan-galat">{galatUnggah}</p>}
            {galat && <p className="pesan-galat">{galat}</p>}
        </div>
    );
}
