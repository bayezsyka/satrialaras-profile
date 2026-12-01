import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { ambilHalaman } from './halaman';

void createInertiaApp({
    resolve: ambilHalaman,
    setup({ el, App, props }) {
        const aplikasi = <App {...props} />;

        if (el.hasChildNodes()) {
            hydrateRoot(el, aplikasi);
        } else {
            createRoot(el).render(aplikasi);
        }
    },
    progress: { color: '#9b462b' },
});
