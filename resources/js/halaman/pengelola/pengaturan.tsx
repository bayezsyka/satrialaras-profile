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
        <TataLetakPengelola judul="Informasi Sanggar">
            <form className="formulir" onSubmit={simpan}>
                {isian('semboyan', 'Semboyan', true)}
                <IsianTeks label="Alamat lengkap" nilai={data.alamat} galat={errors.alamat} wajib
                    ubah={(nilai) => setData('alamat', nilai)} baris={2} />
                <div className="formulir-ganda">
                    {isian('desa', 'Desa', true)}
                    {isian('kecamatan', 'Kecamatan', true)}
                    {isian('kabupaten', 'Kabupaten', true)}
                </div>
                <fieldset className="kelompok-formulir">
                    <legend>Narahubung</legend>
                    <div className="formulir-ganda">
                        {isian('narahubung', 'Nama narahubung', true)}
                        {isian('email', 'Surel', true, 'email')}
                        {isian('nomor_whatsapp', 'Nomor WhatsApp (kode negara)', true, 'tel')}
                        {isian('tampilan_whatsapp', 'Nomor WhatsApp yang ditampilkan', true, 'tel')}
                    </div>
                    <IsianTeks label="Keperluan kontak (satu per baris)" nilai={data.keperluan} galat={errors.keperluan}
                        ubah={(nilai) => setData('keperluan', nilai)} />
                </fieldset>
                <fieldset className="kelompok-formulir">
                    <legend>Media Sosial</legend>
                    <div className="formulir-ganda">
                        {isian('instagram', 'Nama akun Instagram')}
                        {isian('tautan_instagram', 'Tautan Instagram', false, 'url')}
                        {isian('twitter', 'Nama akun Twitter')}
                        {isian('tautan_twitter', 'Tautan Twitter', false, 'url')}
                        {isian('facebook', 'Nama akun Facebook')}
                        {isian('tautan_facebook', 'Tautan Facebook', false, 'url')}
                    </div>
                </fieldset>
                <Simpan sedang={formulir.processing} />
            </form>
        </TataLetakPengelola>
    );
}
