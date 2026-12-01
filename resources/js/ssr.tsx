import { createInertiaApp } from '@inertiajs/react';
import createServer from '@inertiajs/react/server';
import { renderToString } from 'react-dom/server';
import { ambilHalaman } from './halaman';

void createServer((page) =>
    createInertiaApp({
        page,
        render: renderToString,
        resolve: ambilHalaman,
        setup: ({ App, props }) => <App {...props} />,
    }),
);
