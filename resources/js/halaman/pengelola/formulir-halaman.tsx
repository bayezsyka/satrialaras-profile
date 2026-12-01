import { useForm } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import type { FormEvent } from 'react';
import { Isian, IsianTeks, Kembali, Simpan, TataLetakPengelola } from '../../komponen/pengelola';
import type { Bagian, Entri, Halaman } from '../../tipe';

const labelEntri: Record<Bagian['jenis'], string> = {
    narasi: 'paragraf',
    daftar: 'butir',
    entri: 'entri',
    linimasa: 'peristiwa',
};

export default function FormulirHalaman({ halaman, label }: { halaman: Halaman; label: string }) {
    const formulir = useForm({ judul: halaman.judul, pengantar: halaman.pengantar ?? '', bagian: halaman.bagian });
    const { data, errors, setData } = formulir;
    const galat = errors as Record<string, string | undefined>;

    function ubahBagian(indeks: number, perubahan: Partial<Bagian>) {
        setData('bagian', data.bagian.map((item, posisi) => posisi === indeks ? { ...item, ...perubahan } : item));
    }

    function ubahEntri(indeks: number, urutan: number, perubahan: Partial<Entri>) {
        const entri = data.bagian[indeks].entri.map((item, posisi) => posisi === urutan ? { ...item, ...perubahan } : item);
        ubahBagian(indeks, { entri });
    }

    function simpan(acara: FormEvent) {
        acara.preventDefault();
        formulir.put(`/pengelola/halaman/${halaman.slug}`, { preserveScroll: true });
    }

    return (
        <TataLetakPengelola judul={label} aksi={<Kembali href="/pengelola/halaman">Semua halaman</Kembali>}>
            <form className="formulir" onSubmit={simpan} noValidate>
                <Isian label="Judul halaman" required maxLength={200} value={data.judul} galat={errors.judul}
                    onChange={(acara) => setData('judul', acara.target.value)} />
                <IsianTeks label="Pengantar" nilai={data.pengantar} ubah={(nilai) => setData('pengantar', nilai)} galat={errors.pengantar} />
                {data.bagian.map((bagian, indeks) => (
                    <details className="bagian-kelola" key={indeks} open={Object.keys(galat).some((kunci) => kunci.startsWith(`bagian.${indeks}.`)) || undefined}>
                        <summary>{bagian.judul || 'Bagian halaman'}</summary>
                        <div className="formulir">
                            <Isian label="Judul bagian" required maxLength={200} value={bagian.judul}
                                galat={galat[`bagian.${indeks}.judul`]} onChange={(acara) => ubahBagian(indeks, { judul: acara.target.value })} />
                            {galat[`bagian.${indeks}.entri`] && <p className="pesan-galat">{galat[`bagian.${indeks}.entri`]}</p>}
                            {bagian.entri.map((entri, urutan) => {
                                const dasar = `bagian.${indeks}.entri.${urutan}`;
                                const judulEntri = bagian.jenis === 'entri' || bagian.jenis === 'linimasa';
                                return (
                                    <fieldset className="entri-kelola" key={urutan}>
                                        <legend>{labelEntri[bagian.jenis]} {urutan + 1}</legend>
                                        {bagian.jenis === 'linimasa' && (
                                            <Isian label="Periode" value={entri.waktu ?? ''} galat={galat[`${dasar}.waktu`]}
                                                onChange={(acara) => ubahEntri(indeks, urutan, { waktu: acara.target.value })} />
                                        )}
                                        {judulEntri && (
                                            <Isian label="Judul" required value={entri.judul ?? ''} galat={galat[`${dasar}.judul`]}
                                                onChange={(acara) => ubahEntri(indeks, urutan, { judul: acara.target.value })} />
                                        )}
                                        <IsianTeks label="Teks" baris={3} nilai={entri.teks ?? ''} wajib={!judulEntri}
                                            galat={galat[`${dasar}.teks`]} ubah={(nilai) => ubahEntri(indeks, urutan, { teks: nilai })} />
                                        {bagian.jenis === 'entri' && (
                                            <IsianTeks label="Daftar (satu per baris)" baris={3} nilai={entri.butir?.join('\n') ?? ''}
                                                galat={galat[`${dasar}.butir`] || Object.entries(galat).find(([kunci]) => kunci.startsWith(`${dasar}.butir.`))?.[1]}
                                                ubah={(nilai) => ubahEntri(indeks, urutan, { butir: nilai.split('\n') })} />
                                        )}
                                        {bagian.entri.length > 1 && (
                                            <button className="tombol-hapus" type="button"
                                                onClick={() => ubahBagian(indeks, { entri: bagian.entri.filter((_, posisi) => posisi !== urutan) })}>
                                                Hapus {labelEntri[bagian.jenis]}
                                            </button>
                                        )}
                                    </fieldset>
                                );
                            })}
                            {bagian.entri.length < 30 && (
                                <button type="button" className="tombol-sekunder"
                                    onClick={() => ubahBagian(indeks, { entri: [...bagian.entri, { teks: '' }] })}>
                                    <Plus size={17} aria-hidden="true" /> Tambah {labelEntri[bagian.jenis]}
                                </button>
                            )}
                        </div>
                    </details>
                ))}
                <Simpan sedang={formulir.processing} />
            </form>
        </TataLetakPengelola>
    );
}
