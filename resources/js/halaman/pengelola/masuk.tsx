import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import type { FormEvent } from 'react';
import { Isian } from '../../komponen/pengelola';

export default function Masuk() {
    const formulir = useForm({ username: '', password: '', remember: false });

    function masuk(acara: FormEvent) {
        acara.preventDefault();
        formulir.post('/masuk', { onFinish: () => formulir.reset('password') });
    }

    return (
        <main className="masuk flex min-h-screen items-center justify-center bg-[#f7f5f0] p-4 text-[#1b231e]">
            <Head title="Masuk | Pengelola Sanggar">
                <meta head-key="robots" name="robots" content="noindex, nofollow" />
            </Head>
            <div className="w-full max-w-md space-y-6">
                <div className="rounded-2xl border border-[#e4ddd0] bg-white p-6 shadow-xs sm:p-8">
                    <Link href="/" className="inline-flex items-center gap-3">
                        <img src="/aset/tanda-sanggar.svg" alt="" width="40" height="40" className="h-10 w-10 rounded-xl" />
                        <span className="text-sm leading-tight font-semibold text-[#1b231e]">
                            Sanggar Putra<br />
                            <strong className="font-bold">Satria Laras</strong>
                        </span>
                    </Link>

                    <h1 className="mt-6 text-2xl font-bold tracking-tight text-[#1b231e]">Masuk Pengelola</h1>

                    <form onSubmit={masuk} className="mt-6 space-y-4">
                        <Isian label="Username" type="text" name="username" autoComplete="username" required value={formulir.data.username}
                            onChange={(acara) => formulir.setData('username', acara.target.value)} galat={formulir.errors.username} />
                        <Isian label="Kata sandi" type="password" name="password" autoComplete="current-password" required value={formulir.data.password}
                            onChange={(acara) => formulir.setData('password', acara.target.value)} galat={formulir.errors.password} />
                        <label className="ingat-akun">
                            <input type="checkbox" checked={formulir.data.remember} onChange={(acara) => formulir.setData('remember', acara.target.checked)} />
                            <span className="text-sm font-medium text-[#1b231e]">Ingat akun ini</span>
                        </label>
                        <button
                            className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#9b462b] px-4 text-sm font-semibold text-white transition hover:bg-[#7d341f] disabled:opacity-60"
                            type="submit"
                            disabled={formulir.processing}
                        >
                            {formulir.processing ? 'Memeriksa…' : 'Masuk'}
                        </button>
                    </form>
                </div>

                <div className="text-center">
                    <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#9b462b] hover:underline">
                        <ArrowLeft size={16} aria-hidden="true" /> Kembali ke situs
                    </Link>
                </div>
            </div>
        </main>
    );
}
