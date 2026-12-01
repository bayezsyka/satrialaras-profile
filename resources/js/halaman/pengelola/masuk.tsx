import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Isian, Kembali } from '../../komponen/pengelola';

export default function Masuk() {
    const formulir = useForm({ email: '', password: '', remember: false });

    function masuk(acara: FormEvent) {
        acara.preventDefault();
        formulir.post('/masuk', { onFinish: () => formulir.reset('password') });
    }

    return (
        <main className="masuk">
            <Head title="Masuk | Pengelola Sanggar">
                <meta head-key="robots" name="robots" content="noindex, nofollow" />
            </Head>
            <div className="masuk-isi">
                <Link href="/" className="identitas">
                    <img src="/aset/tanda-sanggar.svg" alt="" width="44" height="44" />
                    <span>Sanggar Putra Satria Laras</span>
                </Link>
                <h1>Masuk Pengelola</h1>
                <form onSubmit={masuk} className="formulir">
                    <Isian label="Surel" type="email" name="email" autoComplete="username" required value={formulir.data.email}
                        onChange={(acara) => formulir.setData('email', acara.target.value)} galat={formulir.errors.email} />
                    <Isian label="Kata sandi" type="password" name="password" autoComplete="current-password" required value={formulir.data.password}
                        onChange={(acara) => formulir.setData('password', acara.target.value)} galat={formulir.errors.password} />
                    <label className="ingat-akun">
                        <input type="checkbox" checked={formulir.data.remember} onChange={(acara) => formulir.setData('remember', acara.target.checked)} />
                        Ingat akun ini
                    </label>
                    <button className="tombol" type="submit" disabled={formulir.processing}>{formulir.processing ? 'Memeriksa…' : 'Masuk'}</button>
                </form>
                <Kembali href="/">Kembali ke situs</Kembali>
            </div>
        </main>
    );
}
