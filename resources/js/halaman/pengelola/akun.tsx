import { useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Isian, Simpan, TataLetakPengelola } from '../../komponen/pengelola';

export default function Akun() {
    const { props } = usePage<{ pengelola?: { nama: string; username?: string; email?: string | null } }>();
    const formulir = useForm({ current_password: '', password: '', password_confirmation: '' });

    function simpan(acara: FormEvent) {
        acara.preventDefault();
        formulir.put('/pengelola/akun', { onSuccess: () => formulir.reset() });
    }

    return (
        <TataLetakPengelola judul="Akun">
            <div className="space-y-8">
                {props.pengelola && (
                    <section className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8">
                        <div>
                            <h2 className="text-base font-bold">Profil Pengelola</h2>
                        </div>
                        <div className="panel-kartu rounded-xl border p-5 sm:p-6">
                            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div>
                                    <dt className="panel-teks-muda text-xs font-semibold">Nama</dt>
                                    <dd className="mt-1 text-sm font-semibold">{props.pengelola.nama}</dd>
                                </div>
                                {props.pengelola.username && (
                                    <div>
                                        <dt className="panel-teks-muda text-xs font-semibold">Username</dt>
                                        <dd className="mt-1 text-sm font-semibold">{props.pengelola.username}</dd>
                                    </div>
                                )}
                                {props.pengelola.email && (
                                    <div>
                                        <dt className="panel-teks-muda text-xs font-semibold">Surel</dt>
                                        <dd className="mt-1 text-sm font-semibold break-all">{props.pengelola.email}</dd>
                                    </div>
                                )}
                            </dl>
                        </div>
                    </section>
                )}

                <section className="panel-batas grid grid-cols-1 gap-4 border-t pt-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8">
                    <div>
                        <h2 className="text-base font-bold">Ubah Kata Sandi</h2>
                    </div>
                    <form className="panel-kartu space-y-4 rounded-xl border p-5 sm:p-6" onSubmit={simpan}>
                        <div className="max-w-md space-y-4">
                            <Isian label="Kata sandi saat ini" type="password" autoComplete="current-password" required value={formulir.data.current_password}
                                onChange={(acara) => formulir.setData('current_password', acara.target.value)} galat={formulir.errors.current_password} />
                            <Isian label="Kata sandi baru" type="password" autoComplete="new-password" minLength={12} maxLength={72} required value={formulir.data.password}
                                onChange={(acara) => formulir.setData('password', acara.target.value)} galat={formulir.errors.password} />
                            <Isian label="Ulangi kata sandi baru" type="password" autoComplete="new-password" required value={formulir.data.password_confirmation}
                                onChange={(acara) => formulir.setData('password_confirmation', acara.target.value)} />
                            <div className="pt-1">
                                <Simpan sedang={formulir.processing}>Perbarui kata sandi</Simpan>
                            </div>
                        </div>
                    </form>
                </section>
            </div>
        </TataLetakPengelola>
    );
}
