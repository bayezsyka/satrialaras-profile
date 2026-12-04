import { Link } from "@inertiajs/react";
import { Check, ExternalLink, Maximize2, Play, X } from "lucide-react";
import { useEffect, useState } from "react";
import { a as tajukKatalog } from "./halaman-statis-BhzmmSln.js";
import { a as NavigasiHalaman, c as TautanLuar, n as DaftarWawasan, o as TataLetakPublik, r as JudulPublik, t as BarisAgenda, u as whatsapp } from "./publik-npj8OuzA.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/halaman/publik/katalog.tsx
var pesanKosong = {
	jadwal: "Belum ada agenda yang diumumkan.",
	program: "Belum ada program sanggar yang ditampilkan.",
	galeri: "Belum ada foto yang diterbitkan.",
	video: "Belum ada video yang diterbitkan.",
	wawasan: "Belum ada tulisan yang diterbitkan."
};
function idYoutube(tautan) {
	try {
		const url = new URL(tautan);
		if (url.hostname === "youtu.be") return url.pathname.slice(1) || null;
		if (url.hostname.includes("youtube.com")) {
			if (url.pathname.startsWith("/shorts/")) return url.pathname.split("/")[2] || null;
			return url.searchParams.get("v");
		}
	} catch {
		return null;
	}
	return null;
}
function Program({ data, nomor, nama }) {
	return /* @__PURE__ */ jsx("div", {
		className: "space-y-6",
		children: data.map((item) => {
			const rincian = [
				{
					label: "Cocok untuk",
					nilai: item.cocok_untuk
				},
				{
					label: "Keunggulan",
					nilai: item.keunggulan
				},
				{
					label: "Kebutuhan umum",
					nilai: item.kebutuhan
				}
			].filter(({ nilai }) => nilai?.length);
			return /* @__PURE__ */ jsxs("article", {
				id: item.slug,
				className: "rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6 sm:p-8",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col justify-between gap-4 border-b border-[#ded3c4] pb-6 md:flex-row md:items-start",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "max-w-2xl",
						children: [
							/* @__PURE__ */ jsx("h2", {
								className: "font-tajuk text-3xl font-medium text-[#202924] sm:text-4xl",
								children: item.judul
							}),
							item.ringkasan && /* @__PURE__ */ jsx("p", {
								className: "mt-2.5 text-base leading-relaxed font-semibold text-[#202924]",
								children: item.ringkasan
							}),
							item.isi && /* @__PURE__ */ jsx("p", {
								className: "mt-2.5 text-sm leading-relaxed text-[#4b554d] sm:text-base",
								children: item.isi
							})
						]
					}), /* @__PURE__ */ jsx("div", {
						className: "shrink-0",
						children: /* @__PURE__ */ jsx(TautanLuar, {
							href: whatsapp(nomor, `Halo ${nama}, saya ingin berdiskusi mengenai program ${item.judul} bersama Sanggar.`),
							tombol: true,
							children: item.ajakan || "Diskusikan program ini"
						})
					})]
				}), rincian.length > 0 && /* @__PURE__ */ jsx("div", {
					className: "mt-6 grid grid-cols-1 gap-6 md:grid-cols-3",
					children: rincian.map(({ label, nilai }) => /* @__PURE__ */ jsxs("div", {
						className: "rounded-xl border border-[#ded3c4] bg-[#f1e9da]/55 p-4",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "text-sm font-bold text-[#9b462b]",
							children: label
						}), /* @__PURE__ */ jsx("ul", {
							className: "mt-3 space-y-2",
							children: nilai?.map((x, i) => /* @__PURE__ */ jsxs("li", {
								className: "flex items-start gap-2 text-sm leading-snug text-[#202924]",
								children: [/* @__PURE__ */ jsx(Check, {
									size: 15,
									className: "mt-0.5 shrink-0 text-[#203830]",
									"aria-hidden": "true"
								}), /* @__PURE__ */ jsx("span", { children: x })]
							}, i))
						})]
					}, label))
				})]
			}, item.slug);
		})
	});
}
function Katalog({ jenis, katalog, kategori, kategori_aktif, hari_ini, ...properti }) {
	const { sanggar } = properti;
	const tajuk = tajukKatalog[jenis];
	const data = katalog.data;
	const mendatang = jenis === "jadwal" ? data.filter((item) => item.tanggal && item.tanggal >= hari_ini) : [];
	const arsip = jenis === "jadwal" ? data.filter((item) => item.tanggal && item.tanggal < hari_ini) : [];
	const [fotoAktif, aturFotoAktif] = useState(null);
	useEffect(() => {
		if (!fotoAktif) return;
		function saatTombol(acara) {
			if (acara.key === "Escape") aturFotoAktif(null);
		}
		window.addEventListener("keydown", saatTombol);
		return () => window.removeEventListener("keydown", saatTombol);
	}, [fotoAktif]);
	return /* @__PURE__ */ jsxs(TataLetakPublik, {
		...properti,
		children: [
			/* @__PURE__ */ jsx(JudulPublik, {
				judul: tajuk.judul,
				pengantar: tajuk.pengantar
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "wadah py-10 sm:py-14",
				children: [
					kategori.length > 1 && /* @__PURE__ */ jsxs("nav", {
						className: "mb-8 flex flex-wrap items-center gap-2",
						"aria-label": "Kategori",
						children: [/* @__PURE__ */ jsx(Link, {
							href: `/${jenis}`,
							"aria-current": !kategori_aktif ? "page" : void 0,
							preserveScroll: true,
							className: `inline-flex min-h-11 items-center rounded-lg border px-4 text-sm font-semibold transition ${!kategori_aktif ? "border-[#203830] bg-[#203830] text-[#fcf9f2]" : "border-[#ded3c4] bg-[#fffdf8] text-[#202924] hover:border-[#203830]"}`,
							children: "Semua"
						}), kategori.map((item) => {
							const aktif = kategori_aktif === item;
							return /* @__PURE__ */ jsx(Link, {
								href: `/${jenis}?kategori=${encodeURIComponent(item)}`,
								"aria-current": aktif ? "page" : void 0,
								preserveScroll: true,
								className: `inline-flex min-h-11 items-center rounded-lg border px-4 text-sm font-semibold transition ${aktif ? "border-[#203830] bg-[#203830] text-[#fcf9f2]" : "border-[#ded3c4] bg-[#fffdf8] text-[#202924] hover:border-[#203830]"}`,
								children: item
							}, item);
						})]
					}),
					data.length === 0 && /* @__PURE__ */ jsx("p", {
						className: "rounded-xl border border-[#ded3c4] bg-[#fffdf8] p-6 text-sm text-[#4b554d]",
						children: pesanKosong[jenis]
					}),
					jenis === "program" && data.length > 0 && /* @__PURE__ */ jsx(Program, {
						data,
						nomor: sanggar.nomor_whatsapp,
						nama: sanggar.nama
					}),
					jenis === "jadwal" && data.length > 0 && /* @__PURE__ */ jsxs("div", {
						className: "space-y-12",
						children: [(katalog.current_page === 1 || mendatang.length > 0) && /* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", {
							className: "font-tajuk mb-4 text-3xl font-medium text-[#202924]",
							children: "Agenda Mendatang"
						}), mendatang.length > 0 ? /* @__PURE__ */ jsx(BarisAgenda, { data: mendatang }) : /* @__PURE__ */ jsx("p", {
							className: "rounded-xl border border-[#ded3c4] bg-[#fffdf8] p-6 text-sm text-[#4b554d]",
							children: "Belum ada agenda mendatang yang diumumkan."
						})] }), arsip.length > 0 && /* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", {
							className: "font-tajuk mb-4 text-3xl font-medium text-[#202924]",
							children: "Arsip Kegiatan"
						}), /* @__PURE__ */ jsx(BarisAgenda, { data: arsip })] })]
					}),
					jenis === "galeri" && data.length > 0 && /* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
						children: data.map((item) => item.foto && /* @__PURE__ */ jsxs("figure", {
							className: "overflow-hidden rounded-2xl border border-[#ded3c4] bg-[#fffdf8]",
							children: [/* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: () => aturFotoAktif(item),
								"aria-label": `Perbesar foto ${item.judul}`,
								className: "group relative block aspect-[4/3] w-full overflow-hidden bg-[#f1e9da] text-left",
								children: [/* @__PURE__ */ jsx("img", {
									src: item.foto,
									alt: item.teks_alternatif || item.judul,
									loading: "lazy",
									decoding: "async",
									className: "h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
								}), /* @__PURE__ */ jsx("span", {
									className: "absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#fcf9f2]/95 text-[#202924] shadow-sm",
									children: /* @__PURE__ */ jsx(Maximize2, {
										size: 16,
										"aria-hidden": "true"
									})
								})]
							}), /* @__PURE__ */ jsxs("figcaption", {
								className: "p-5",
								children: [
									item.kategori && /* @__PURE__ */ jsx("p", {
										className: "text-xs font-semibold text-[#9b462b]",
										children: item.kategori
									}),
									/* @__PURE__ */ jsx("h2", {
										className: "font-tajuk mt-1 text-2xl font-medium text-[#202924]",
										children: item.judul
									}),
									item.ringkasan && /* @__PURE__ */ jsx("p", {
										className: "mt-2 text-sm leading-relaxed text-[#4b554d]",
										children: item.ringkasan
									})
								]
							})]
						}, item.slug))
					}),
					jenis === "video" && data.length > 0 && /* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
						children: data.map((item) => {
							if (!item.tautan) return null;
							const yt = idYoutube(item.tautan);
							return /* @__PURE__ */ jsxs("article", {
								className: "flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ded3c4] bg-[#fffdf8]",
								children: [/* @__PURE__ */ jsxs("div", { children: [yt && /* @__PURE__ */ jsxs("a", {
									href: item.tautan,
									target: "_blank",
									rel: "noopener noreferrer",
									"aria-label": `Tonton ${item.judul}`,
									className: "group relative block aspect-video overflow-hidden bg-[#203830]",
									children: [/* @__PURE__ */ jsx("img", {
										src: `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`,
										alt: item.judul,
										loading: "lazy",
										decoding: "async",
										className: "h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
									}), /* @__PURE__ */ jsx("span", {
										className: "absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/35",
										children: /* @__PURE__ */ jsx("span", {
											className: "inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#fcf9f2] text-[#9b462b] shadow-md",
											children: /* @__PURE__ */ jsx(Play, {
												size: 20,
												"aria-hidden": "true"
											})
										})
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "p-5",
									children: [
										item.kategori && /* @__PURE__ */ jsx("p", {
											className: "text-xs font-semibold text-[#9b462b]",
											children: item.kategori
										}),
										/* @__PURE__ */ jsx("h2", {
											className: "font-tajuk mt-1 text-2xl font-medium text-[#202924]",
											children: item.judul
										}),
										item.ringkasan && /* @__PURE__ */ jsx("p", {
											className: "mt-2 text-sm leading-relaxed text-[#4b554d]",
											children: item.ringkasan
										})
									]
								})] }), /* @__PURE__ */ jsx("div", {
									className: "px-5 pb-5",
									children: /* @__PURE__ */ jsx(TautanLuar, {
										href: item.tautan,
										children: "Tonton video"
									})
								})]
							}, item.slug);
						})
					}),
					jenis === "wawasan" && data.length > 0 && /* @__PURE__ */ jsx(DaftarWawasan, {
						data,
						tingkat: "h2"
					}),
					/* @__PURE__ */ jsx(NavigasiHalaman, { data: katalog })
				]
			}),
			fotoAktif?.foto && /* @__PURE__ */ jsx("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": fotoAktif.judul,
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs",
				onClick: () => aturFotoAktif(null),
				children: /* @__PURE__ */ jsxs("div", {
					className: "relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-[#fcf9f2] text-[#202924] shadow-2xl",
					onClick: (acara) => acara.stopPropagation(),
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between gap-4 border-b border-[#ded3c4] px-5 py-3.5",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ jsx("p", {
									className: "truncate font-semibold",
									children: fotoAktif.judul
								}), fotoAktif.kategori && /* @__PURE__ */ jsx("p", {
									className: "text-xs text-[#9b462b]",
									children: fotoAktif.kategori
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex shrink-0 items-center gap-2",
								children: [/* @__PURE__ */ jsx("a", {
									href: fotoAktif.foto,
									target: "_blank",
									rel: "noopener noreferrer",
									"aria-label": "Buka berkas asli di tab baru",
									className: "inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#ded3c4] text-[#202924] transition hover:bg-[#f1e9da]",
									children: /* @__PURE__ */ jsx(ExternalLink, {
										size: 17,
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => aturFotoAktif(null),
									"aria-label": "Tutup pratinjau foto",
									className: "inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#ded3c4] text-[#202924] transition hover:bg-[#f1e9da]",
									children: /* @__PURE__ */ jsx(X, {
										size: 18,
										"aria-hidden": "true"
									})
								})]
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "max-h-[70vh] overflow-auto bg-[#202924] p-2",
							children: /* @__PURE__ */ jsx("img", {
								src: fotoAktif.foto,
								alt: fotoAktif.teks_alternatif || fotoAktif.judul,
								className: "mx-auto max-h-[65vh] w-auto object-contain"
							})
						}),
						fotoAktif.ringkasan && /* @__PURE__ */ jsx("p", {
							className: "border-t border-[#ded3c4] px-5 py-3.5 text-sm leading-relaxed text-[#4b554d]",
							children: fotoAktif.ringkasan
						})
					]
				})
			})
		]
	});
}
export { Katalog as default };
