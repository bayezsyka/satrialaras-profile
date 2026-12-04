import { useForm } from '@inertiajs/react';
import type { FormEvent, HTMLInputTypeAttribute } from 'react';
import { Isian, IsianTeks, Simpan, TataLetakPengelola } from '../../komponen/pengelola';
import type { InformasiSanggar } from '../../tipe';

export default function Pengaturan({ informasi }: { informasi: InformasiSanggar }) {
    const formulir = useForm({ ...informasi, keperluan: informasi.keperluan.join('\n') });
    const { data, errors, setData } = formulir;

    function isian(kolom: keyof InformasiSanggar, label: string, wajib = false, tipe: HTMLInputTypeAttribute = 'text') {
        return <Isian label={label} type={tipe} value={data[kolom] ?? ''} galat={errors[kolom]} required={wajib}
            onChange={(acara) => setData(kolom, acara.target.value)} />;
    }

    function simpan(acara: FormEvent) {
        acara.preventDefault();
        formulir.put('/pengelola/pengaturan', { preserveScroll: true });
    }

    return (
        <TataLetakPengelola judul="Kontak & Sanggar">
            <form className="space-y-8" onSubmit={simpan}>
                <section className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8">
                    <div>
                        <h2 className="text-base font-bold">Identitas &amp; Alamat</h2>
                    </div>
                    <div className="panel-kartu space-y-4 rounded-xl border p-5 sm:p-6">
                        {isian('semboyan', 'Semboyan', true)}
                        <IsianTeks label="Alamat lengkap" nilai={data.alamat} galat={errors.alamat} wajib
                            ubah={(nilai) => setData('alamat', nilai)} baris={2} />
                        <div className="formulir-ganda">
                            {isian('desa', 'Desa', true)}
                            {isian('kecamatan', 'Kecamatan', true)}
                            {isian('kabupaten', 'Kabupaten', true)}
                        </div>
                    </div>
                </section>

                <section className="panel-batas grid grid-cols-1 gap-4 border-t pt-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8">
                    <div>
                        <h2 className="text-base font-bold">Narahubung &amp; WhatsApp</h2>
                    </div>
                    <div className="panel-kartu space-y-4 rounded-xl border p-5 sm:p-6">
                        <div className="formulir-ganda">
                            {isian('narahubung', 'Nama narahubung', true)}
                            {isian('email', 'Surel', true, 'email')}
                            {isian('nomor_whatsapp', 'Nomor WhatsApp (kode negara)', true, 'tel')}
                            {isian('tampilan_whatsapp', 'Nomor WhatsApp yang ditampilkan', true, 'tel')}
                        </div>
                        <IsianTeks label="Keperluan kontak (satu per baris)" nilai={data.keperluan} galat={errors.keperluan}
                            ubah={(nilai) => setData('keperluan', nilai)} />
                    </div>
                </section>

                <section className="panel-batas grid grid-cols-1 gap-4 border-t pt-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8">
                    <div>
                        <h2 className="text-base font-bold">Media Sosial</h2>
                    </div>
                    <div className="panel-kartu space-y-4 rounded-xl border p-5 sm:p-6">
                        <div className="formulir-ganda">
                            {isian('instagram', 'Nama akun Instagram')}
                            {isian('tautan_instagram', 'Tautan Instagram', false, 'url')}
                            {isian('twitter', 'Nama akun Twitter')}
                            {isian('tautan_twitter', 'Tautan Twitter', false, 'url')}
                            {isian('facebook', 'Nama akun Facebook')}
                            {isian('tautan_facebook', 'Tautan Facebook', false, 'url')}
                        </div>
                    </div>
                </section>

                <div className="panel-batas flex justify-end border-t pt-6">
                    <Simpan sedang={formulir.processing} />
                </div>
            </form>
        </TataLetakPengelola>
    );
}
