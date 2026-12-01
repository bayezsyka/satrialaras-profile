import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Isian, Simpan, TataLetakPengelola } from '../../komponen/pengelola';

export default function Akun() {
    const formulir = useForm({ current_password: '', password: '', password_confirmation: '' });

    function simpan(acara: FormEvent) {
        acara.preventDefault();
        formulir.put('/pengelola/akun', { onSuccess: () => formulir.reset() });
    }

    return (
        <TataLetakPengelola judul="Ubah Kata Sandi">
            <form className="formulir formulir-pendek" onSubmit={simpan}>
                <Isian label="Kata sandi saat ini" type="password" autoComplete="current-password" required value={formulir.data.current_password}
                    onChange={(acara) => formulir.setData('current_password', acara.target.value)} galat={formulir.errors.current_password} />
                <Isian label="Kata sandi baru" type="password" autoComplete="new-password" minLength={12} maxLength={72} required value={formulir.data.password}
                    onChange={(acara) => formulir.setData('password', acara.target.value)} galat={formulir.errors.password} />
                <Isian label="Ulangi kata sandi baru" type="password" autoComplete="new-password" required value={formulir.data.password_confirmation}
                    onChange={(acara) => formulir.setData('password_confirmation', acara.target.value)} />
                <Simpan sedang={formulir.processing} />
            </form>
        </TataLetakPengelola>
    );
}
