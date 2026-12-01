import type { ComponentType } from 'react';

const halaman = import.meta.glob<{ default: ComponentType }>('./halaman/**/*.tsx');

export function ambilHalaman(nama: string) {
    const muat = halaman[`./halaman/${nama}.tsx`];

    if (!muat) {
        throw new Error(`Halaman tidak ditemukan: ${nama}`);
    }

    return muat().then((modul) => modul.default);
}
