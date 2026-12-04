import { Link, router } from "@inertiajs/react";
import { Pencil, Plus, RotateCcw, Search } from "lucide-react";
import { o as StatusKonten, s as TataLetakPengelola } from "./pengelola-BYe9jqMx.js";
import { a as NavigasiHalaman, l as tanggalPanjang } from "./publik-npj8OuzA.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// resources/js/halaman/pengelola/daftar-konten.tsx
var opsiStatus = [
	{
		nilai: "",
		label: "Semua"
	},
	{
		nilai: "terbit",
		label: "Terbit"
	},
	{
		nilai: "draf",
		label: "Draf"
	}
];
function DaftarKonten({ jenis, judul, katalog, cari, status }) {
	const alamat = `/pengelola/${jenis}`;
	const tersaring = cari !== "" || status !== "";
	function saring(acara) {
		acara.preventDefault();
		const isian = new FormData(acara.currentTarget);
		const kata = String(isian.get("cari") ?? "").trim();
		router.get(alamat, {
			...kata !== "" ? { cari: kata } : {},
			...status !== "" ? { status } : {}
		});
	}
	function pilihStatus(nilai) {
		router.get(alamat, {
			...cari !== "" ? { cari } : {},
			...nilai !== "" ? { status: nilai } : {}
		});
	}
	return /* @__PURE__ */ jsxs(TataLetakPengelola, {
		judul,
		aksi: /* @__PURE__ */ jsxs(Link, {
			href: `${alamat}/tambah`,
			className: "tombol",
			children: [
				/* @__PURE__ */ jsx(Plus, {
					size: 16,
					"aria-hidden": "true"
				}),
				" Tambah ",
				judul
			]
		}),
		children: [/* @__PURE__ */ jsxs("div", {
			className: "panel-kartu overflow-hidden rounded-xl border",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "panel-batas flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ jsx("div", {
					className: "panel-segmen inline-flex w-fit rounded-lg border p-1",
					role: "group",
					"aria-label": "Saring status",
					children: opsiStatus.map((opsi) => {
						const aktif = status === opsi.nilai;
						return /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => pilihStatus(opsi.nilai),
							"aria-pressed": aktif,
							className: `min-h-9 rounded-md px-3 text-xs font-semibold transition sm:min-h-8 ${aktif ? "panel-segmen-aktif shadow-xs" : "panel-teks-muda hover:opacity-80"}`,
							children: opsi.label
						}, opsi.label);
					})
				}), /* @__PURE__ */ jsxs("form", {
					onSubmit: saring,
					action: alamat,
					className: "flex w-full items-center gap-2 sm:w-auto",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "relative flex-1 sm:w-64",
							children: [/* @__PURE__ */ jsx(Search, {
								className: "panel-teks-muda pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("input", {
								type: "search",
								name: "cari",
								defaultValue: cari,
								maxLength: 100,
								"aria-label": "Cari judul",
								placeholder: "Cari judul…",
								className: "isian pl-9"
							})]
						}),
						/* @__PURE__ */ jsx("button", {
							type: "submit",
							className: "tombol-sekunder",
							children: "Cari"
						}),
						tersaring && /* @__PURE__ */ jsx(Link, {
							href: alamat,
							className: "tombol-sekunder",
							title: "Atur ulang penyaringan",
							"aria-label": "Atur ulang penyaringan",
							children: /* @__PURE__ */ jsx(RotateCcw, {
								size: 15,
								"aria-hidden": "true"
							})
						})
					]
				}, cari)]
			}), katalog.data.length ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
				className: "hidden overflow-x-auto md:block",
				children: /* @__PURE__ */ jsxs("table", {
					className: "w-full border-collapse text-left text-sm",
					children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
						className: "panel-tabel-kepala panel-batas border-b text-xs font-semibold",
						children: [
							/* @__PURE__ */ jsx("th", {
								className: "px-5 py-3",
								children: "Judul"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "px-4 py-3",
								children: jenis === "jadwal" ? "Tanggal & Lokasi" : "Kategori"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "px-4 py-3",
								children: "Status"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "px-5 py-3 text-right",
								children: "Aksi"
							})
						]
					}) }), /* @__PURE__ */ jsx("tbody", {
						className: "panel-daftar-baris divide-y",
						children: katalog.data.map((item) => /* @__PURE__ */ jsxs("tr", {
							className: "panel-baris transition-colors",
							children: [
								/* @__PURE__ */ jsx("td", {
									className: "px-5 py-3.5",
									children: /* @__PURE__ */ jsxs(Link, {
										href: `${alamat}/${item.id}/ubah`,
										className: "flex items-center gap-3 font-semibold hover:underline",
										children: [item.foto && /* @__PURE__ */ jsx("img", {
											src: item.foto,
											alt: "",
											className: "h-10 w-14 shrink-0 rounded-md object-cover"
										}), /* @__PURE__ */ jsx("span", {
											className: "line-clamp-2",
											children: item.judul
										})]
									})
								}),
								/* @__PURE__ */ jsx("td", {
									className: "panel-teks-muda px-4 py-3.5",
									children: jenis === "jadwal" ? [item.tanggal && tanggalPanjang(item.tanggal), item.lokasi].filter(Boolean).join(" · ") || "-" : item.kategori || "Umum"
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-4 py-3.5",
									children: /* @__PURE__ */ jsx(StatusKonten, { status: item.status })
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-5 py-3.5 text-right",
									children: /* @__PURE__ */ jsxs(Link, {
										href: `${alamat}/${item.id}/ubah`,
										className: "tombol-sekunder",
										children: [/* @__PURE__ */ jsx(Pencil, {
											size: 14,
											"aria-hidden": "true"
										}), " Ubah"]
									})
								})
							]
						}, item.id))
					})]
				})
			}), /* @__PURE__ */ jsx("ul", {
				className: "panel-daftar-baris divide-y md:hidden",
				children: katalog.data.map((item) => {
					const meta = jenis === "jadwal" ? [item.tanggal && tanggalPanjang(item.tanggal), item.lokasi].filter(Boolean).join(" · ") : item.kategori;
					return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, {
						href: `${alamat}/${item.id}/ubah`,
						className: "panel-baris flex items-center justify-between gap-3 px-4 py-3.5 transition-colors",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex min-w-0 items-center gap-3",
							children: [item.foto && /* @__PURE__ */ jsx("img", {
								src: item.foto,
								alt: "",
								className: "h-11 w-14 shrink-0 rounded-md object-cover"
							}), /* @__PURE__ */ jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ jsx("p", {
									className: "truncate font-semibold",
									children: item.judul
								}), meta && /* @__PURE__ */ jsx("p", {
									className: "panel-teks-muda mt-0.5 truncate text-xs",
									children: meta
								})]
							})]
						}), /* @__PURE__ */ jsx(StatusKonten, { status: item.status })]
					}) }, item.id);
				})
			})] }) : /* @__PURE__ */ jsxs("div", {
				className: "px-5 py-12 text-center",
				children: [/* @__PURE__ */ jsx("p", {
					className: "panel-teks-muda text-sm",
					children: tersaring ? `Tidak ada ${judul.toLowerCase()} yang sesuai dengan penyaringan.` : `Belum ada data ${judul.toLowerCase()}.`
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-4 flex justify-center gap-3",
					children: tersaring ? /* @__PURE__ */ jsx(Link, {
						href: alamat,
						className: "tombol-sekunder",
						children: "Atur ulang penyaringan"
					}) : /* @__PURE__ */ jsxs(Link, {
						href: `${alamat}/tambah`,
						className: "tombol",
						children: [
							/* @__PURE__ */ jsx(Plus, {
								size: 16,
								"aria-hidden": "true"
							}),
							" Tambah ",
							judul
						]
					})
				})]
			})]
		}), /* @__PURE__ */ jsx(NavigasiHalaman, { data: katalog })]
	});
}
export { DaftarKonten as default };
