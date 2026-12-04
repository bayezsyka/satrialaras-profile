import { createInertiaApp } from "@inertiajs/react";
import createServer from "@inertiajs/react/server";
import { renderToString } from "react-dom/server";
import { jsx } from "react/jsx-runtime";
// resources/js/halaman.ts
var halaman = /* #__PURE__ */ Object.assign({
	"./halaman/pengelola/akun.tsx": () => import("./assets/akun-pYS8SUkp.js"),
	"./halaman/pengelola/beranda.tsx": () => import("./assets/beranda-DN2HvuyC.js"),
	"./halaman/pengelola/daftar-konten.tsx": () => import("./assets/daftar-konten-DQFuRH7g.js"),
	"./halaman/pengelola/formulir-konten.tsx": () => import("./assets/formulir-konten-BATWXuIx.js"),
	"./halaman/pengelola/masuk.tsx": () => import("./assets/masuk-DwN1oxRj.js"),
	"./halaman/pengelola/pengaturan.tsx": () => import("./assets/pengaturan-CcAU2s68.js"),
	"./halaman/publik/beranda.tsx": () => import("./assets/beranda-BU-ggnIG.js"),
	"./halaman/publik/katalog.tsx": () => import("./assets/katalog-BkgT-_V1.js"),
	"./halaman/publik/kontak.tsx": () => import("./assets/kontak-Dpe25JQg.js"),
	"./halaman/publik/profil.tsx": () => import("./assets/profil-zHXwSWH0.js"),
	"./halaman/publik/wawasan.tsx": () => import("./assets/wawasan-Cw9mIm3_.js")
});
function ambilHalaman(nama) {
	const muat = halaman[`./halaman/${nama}.tsx`];
	if (!muat) throw new Error(`Halaman tidak ditemukan: ${nama}`);
	return muat().then((modul) => modul.default);
}
// resources/js/ssr.tsx
createServer((page) => createInertiaApp({
	page,
	render: renderToString,
	resolve: ambilHalaman,
	setup: ({ App, props }) => /* @__PURE__ */ jsx(App, { ...props })
}));
export {};
