import { Link } from "@inertiajs/react";
import { BookOpen, Calendar, ChevronRight, Image, Plus, Settings, Theater, Video } from "lucide-react";
import { o as StatusKonten, s as TataLetakPengelola } from "./pengelola-BYe9jqMx.js";
import { l as tanggalPanjang } from "./publik-npj8OuzA.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/halaman/pengelola/beranda.tsx
var ikonJenis = {
	program: Theater,
	jadwal: Calendar,
	galeri: Image,
	video: Video,
	wawasan: BookOpen
};
function chipTanggal(tanggal) {
	const d = /* @__PURE__ */ new Date(`${tanggal}T00:00:00Z`);
	return {
		hari: new Intl.DateTimeFormat("id-ID", {
			day: "2-digit",
			timeZone: "UTC"
		}).format(d),
		bulan: new Intl.DateTimeFormat("id-ID", {
			month: "short",
			timeZone: "UTC"
		}).format(d)
	};
}
function Beranda({ ringkasan, agenda_mendatang, pembaruan_terakhir }) {
	return /* @__PURE__ */ jsxs(TataLetakPengelola, {
		judul: "Ringkasan",
		aksi: /* @__PURE__ */ jsxs(Link, {
			href: "/pengelola/pengaturan",
			className: "tombol-sekunder",
			children: [/* @__PURE__ */ jsx(Settings, {
				size: 15,
				"aria-hidden": "true"
			}), " Kontak & Sanggar"]
		}),
		children: [/* @__PURE__ */ jsx("section", {
			"aria-label": "Ringkasan konten dinamis",
			children: /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
				children: ringkasan.map((item) => {
					const Ikon = ikonJenis[item.jenis];
					return /* @__PURE__ */ jsx("div", {
						className: "panel-kartu flex flex-col justify-between rounded-xl border p-4 transition hover:shadow-xs",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ jsxs(Link, {
								href: `/pengelola/${item.jenis}`,
								className: "group min-w-0 flex-1",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ jsx("span", {
											className: "panel-ikon-wadah inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
											children: /* @__PURE__ */ jsx(Ikon, {
												className: "h-4 w-4",
												"aria-hidden": true
											})
										}), /* @__PURE__ */ jsx("span", {
											className: "truncate text-sm font-semibold group-hover:underline",
											children: item.label
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-4 flex items-baseline gap-2",
										children: [/* @__PURE__ */ jsx("span", {
											className: "text-2xl font-bold tracking-tight tabular-nums",
											children: item.terbit
										}), /* @__PURE__ */ jsx("span", {
											className: "panel-teks-muda text-xs font-medium",
											children: "terbit"
										})]
									}),
									/* @__PURE__ */ jsxs("p", {
										className: "panel-teks-muda mt-0.5 text-xs tabular-nums",
										children: [item.draf, " draf"]
									})
								]
							}), /* @__PURE__ */ jsx(Link, {
								href: `/pengelola/${item.jenis}/tambah`,
								"aria-label": `Tambah ${item.label}`,
								title: `Tambah ${item.label}`,
								className: "panel-tombol-hantu inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition",
								children: /* @__PURE__ */ jsx(Plus, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								})
							})]
						})
					}, item.jenis);
				})
			})
		}), /* @__PURE__ */ jsxs("div", {
			className: "mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12",
			children: [/* @__PURE__ */ jsxs("section", {
				className: "panel-kartu overflow-hidden rounded-xl border lg:col-span-7",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "panel-batas flex items-center justify-between gap-3 border-b px-5 py-3.5",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "text-sm font-bold",
						children: "Agenda Mendatang"
					}), /* @__PURE__ */ jsx(Link, {
						href: "/pengelola/jadwal",
						className: "panel-tautan text-xs font-semibold hover:underline",
						children: "Kelola jadwal"
					})]
				}), agenda_mendatang.length > 0 ? /* @__PURE__ */ jsx("ul", {
					className: "panel-daftar-baris divide-y",
					children: agenda_mendatang.map((item) => {
						const tgl = item.tanggal ? chipTanggal(item.tanggal) : null;
						return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, {
							href: `/pengelola/jadwal/${item.id}/ubah`,
							className: "panel-baris flex items-center justify-between gap-4 px-5 py-3.5 transition-colors",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex min-w-0 items-center gap-3.5",
								children: [tgl ? /* @__PURE__ */ jsxs("div", {
									className: "panel-chip-tanggal flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg border text-center",
									children: [/* @__PURE__ */ jsx("span", {
										className: "text-sm leading-none font-bold tabular-nums",
										children: tgl.hari
									}), /* @__PURE__ */ jsx("span", {
										className: "panel-teks-muda mt-0.5 text-[10px] font-semibold",
										children: tgl.bulan
									})]
								}) : /* @__PURE__ */ jsx("span", {
									className: "panel-ikon-wadah inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg",
									children: /* @__PURE__ */ jsx(Calendar, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ jsx("p", {
										className: "truncate text-sm font-semibold",
										children: item.judul
									}), /* @__PURE__ */ jsx("p", {
										className: "panel-teks-muda mt-0.5 truncate text-xs",
										children: [item.tanggal && tanggalPanjang(item.tanggal), item.lokasi].filter(Boolean).join(" · ")
									})]
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex shrink-0 items-center gap-2.5",
								children: [/* @__PURE__ */ jsx(StatusKonten, { status: item.status }), /* @__PURE__ */ jsx(ChevronRight, {
									className: "panel-teks-muda h-4 w-4",
									"aria-hidden": "true"
								})]
							})]
						}) }, item.id);
					})
				}) : /* @__PURE__ */ jsxs("div", {
					className: "px-5 py-10 text-center",
					children: [/* @__PURE__ */ jsx("p", {
						className: "panel-teks-muda text-sm",
						children: "Belum ada agenda pementasan mendatang."
					}), /* @__PURE__ */ jsxs(Link, {
						href: "/pengelola/jadwal/tambah",
						className: "tombol mt-4",
						children: [/* @__PURE__ */ jsx(Plus, {
							size: 15,
							"aria-hidden": "true"
						}), " Tambah jadwal"]
					})]
				})]
			}), /* @__PURE__ */ jsxs("section", {
				className: "panel-kartu overflow-hidden rounded-xl border lg:col-span-5",
				children: [/* @__PURE__ */ jsx("div", {
					className: "panel-batas flex items-center justify-between gap-3 border-b px-5 py-3.5",
					children: /* @__PURE__ */ jsx("h2", {
						className: "text-sm font-bold",
						children: "Pembaruan Terakhir"
					})
				}), pembaruan_terakhir.length > 0 ? /* @__PURE__ */ jsx("ul", {
					className: "panel-daftar-baris divide-y",
					children: pembaruan_terakhir.map((item) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, {
						href: `/pengelola/${item.jenis}/${item.id}/ubah`,
						className: "panel-baris flex items-center justify-between gap-3 px-5 py-3 transition-colors",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ jsx("p", {
								className: "truncate text-sm font-semibold",
								children: item.judul
							}), /* @__PURE__ */ jsx("p", {
								className: "panel-teks-muda mt-0.5 text-xs",
								children: item.label_jenis
							})]
						}), /* @__PURE__ */ jsx(StatusKonten, { status: item.status })]
					}) }, `${item.jenis}-${item.id}`))
				}) : /* @__PURE__ */ jsx("div", {
					className: "px-5 py-10 text-center",
					children: /* @__PURE__ */ jsx("p", {
						className: "panel-teks-muda text-sm",
						children: "Belum ada konten yang ditambahkan."
					})
				})]
			})]
		})]
	});
}
export { Beranda as default };
