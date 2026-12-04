import { Check, Music2 } from "lucide-react";
import { i as dataWayangSantri, n as dataKiHaryo, r as dataTentang } from "./halaman-statis-BhzmmSln.js";
import { c as TautanLuar, i as LinimasaPublik, o as TataLetakPublik, r as JudulPublik, s as TautanAksi, u as whatsapp } from "./publik-npj8OuzA.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// resources/js/halaman/publik/profil.tsx
function HalamanTentang() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs(JudulPublik, {
		judul: dataTentang.judul,
		pengantar: dataTentang.pengantar,
		children: [/* @__PURE__ */ jsx(TautanAksi, {
			href: "/kontak",
			tombol: true,
			children: "Hubungi Sanggar"
		}), /* @__PURE__ */ jsx(TautanAksi, {
			href: "/ki-haryo",
			children: "Profil Ki Haryo"
		})]
	}), /* @__PURE__ */ jsxs("div", {
		className: "wadah space-y-14 py-12 sm:py-16",
		children: [
			/* @__PURE__ */ jsxs("section", {
				className: "grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "font-tajuk text-3xl font-medium text-[#202924]",
						children: "Sejarah Sanggar"
					}), dataTentang.sejarah.map((paragraf, indeks) => /* @__PURE__ */ jsx("p", {
						className: "max-w-2xl text-base leading-relaxed text-[#4b554d]",
						children: paragraf
					}, indeks))]
				}), /* @__PURE__ */ jsxs("aside", {
					className: "rounded-2xl border border-[#ded3c4] bg-[#f1e9da]/75 p-6",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "font-tajuk text-2xl font-medium text-[#202924]",
						children: dataTentang.filosofi.judul
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-3 text-sm leading-relaxed text-[#4b554d] sm:text-base",
						children: dataTentang.filosofi.teks
					})]
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "border-t border-[#ded3c4] pt-12",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-tajuk text-3xl font-medium text-[#202924]",
					children: "Peran Sanggar"
				}), /* @__PURE__ */ jsx("ul", {
					className: "mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",
					children: dataTentang.peran.map((peran) => /* @__PURE__ */ jsxs("li", {
						className: "flex items-start gap-3 rounded-xl border border-[#ded3c4] bg-[#fffdf8] p-4",
						children: [/* @__PURE__ */ jsx("span", {
							className: "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#203830] text-[#fcf9f2]",
							children: /* @__PURE__ */ jsx(Check, {
								size: 14,
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ jsx("span", {
							className: "text-sm leading-relaxed font-medium text-[#202924]",
							children: peran
						})]
					}, peran))
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "grid grid-cols-1 gap-8 border-t border-[#ded3c4] pt-12 lg:grid-cols-[0.8fr_1.4fr]",
				children: [/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h2", {
					className: "font-tajuk text-3xl font-medium text-[#202924]",
					children: "Perjalanan Sanggar"
				}) }), /* @__PURE__ */ jsx(LinimasaPublik, { item: dataTentang.linimasa })]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "rounded-2xl bg-[#203830] p-7 text-[#fcf9f2] sm:p-10",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-tajuk text-2xl font-medium text-[#f0c58f] sm:text-3xl",
					children: dataTentang.muruah.judul
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-3 max-w-3xl text-base leading-relaxed text-[#e5e7db]",
					children: dataTentang.muruah.teks
				})]
			})
		]
	})] });
}
function HalamanKiHaryo() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs(JudulPublik, {
		judul: dataKiHaryo.judul,
		pengantar: dataKiHaryo.pengantar,
		children: [/* @__PURE__ */ jsx(TautanAksi, {
			href: "/wayang-santri",
			tombol: true,
			children: "Kenali Wayang Santri"
		}), /* @__PURE__ */ jsx(TautanAksi, {
			href: "/jadwal",
			children: "Lihat Agenda"
		})]
	}), /* @__PURE__ */ jsxs("div", {
		className: "wadah space-y-14 py-12 sm:py-16",
		children: [
			/* @__PURE__ */ jsxs("section", {
				className: "grid grid-cols-1 gap-8 border-b border-[#ded3c4] pb-12 lg:grid-cols-[0.8fr_1.4fr]",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-tajuk text-3xl font-medium text-[#202924]",
					children: "Perjalanan Pedalangan"
				}), /* @__PURE__ */ jsx("div", {
					className: "space-y-4",
					children: dataKiHaryo.biografi.map((paragraf, indeks) => /* @__PURE__ */ jsx("p", {
						className: "max-w-2xl text-base leading-relaxed text-[#4b554d]",
						children: paragraf
					}, indeks))
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "grid grid-cols-1 gap-8 border-b border-[#ded3c4] pb-12 lg:grid-cols-[0.8fr_1.4fr]",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-tajuk text-3xl font-medium text-[#202924]",
					children: "Jejak Perjalanan"
				}), /* @__PURE__ */ jsx(LinimasaPublik, { item: dataKiHaryo.jejak })]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "grid grid-cols-1 gap-6 md:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "font-tajuk text-2xl font-medium text-[#202924]",
						children: "Gaya Pementasan"
					}), /* @__PURE__ */ jsx("ul", {
						className: "mt-4 space-y-2.5",
						children: dataKiHaryo.gayaPementasan.map((item) => /* @__PURE__ */ jsxs("li", {
							className: "flex items-start gap-2.5 text-sm leading-relaxed text-[#4b554d]",
							children: [/* @__PURE__ */ jsx(Check, {
								size: 16,
								className: "mt-0.5 shrink-0 text-[#9b462b]",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: item })]
						}, item))
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "rounded-2xl border border-[#ded3c4] bg-[#f1e9da]/70 p-6",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "font-tajuk text-2xl font-medium text-[#202924]",
						children: "Peran Kebudayaan"
					}), /* @__PURE__ */ jsx("ul", {
						className: "mt-4 space-y-2.5",
						children: dataKiHaryo.peranKebudayaan.map((item) => /* @__PURE__ */ jsxs("li", {
							className: "flex items-start gap-2.5 text-sm leading-relaxed text-[#4b554d]",
							children: [/* @__PURE__ */ jsx(Check, {
								size: 16,
								className: "mt-0.5 shrink-0 text-[#203830]",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: item })]
						}, item))
					})]
				})]
			})
		]
	})] });
}
function HalamanWayangSantri({ namaSanggar, nomorWhatsapp }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs(JudulPublik, {
		judul: dataWayangSantri.judul,
		pengantar: dataWayangSantri.pengantar,
		children: [/* @__PURE__ */ jsx(TautanLuar, {
			href: whatsapp(nomorWhatsapp, `Halo ${namaSanggar}, saya ingin berdiskusi dan berkolaborasi mengenai program pementasan Wayang Santri.`),
			tombol: true,
			children: "Diskusikan Wayang Santri"
		}), /* @__PURE__ */ jsx(TautanAksi, {
			href: "/program",
			children: "Semua program"
		})]
	}), /* @__PURE__ */ jsxs("div", {
		className: "wadah space-y-14 py-12 sm:py-16",
		children: [
			/* @__PURE__ */ jsxs("section", {
				className: "grid grid-cols-1 gap-8 border-b border-[#ded3c4] pb-12 lg:grid-cols-[0.8fr_1.4fr]",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-tajuk text-3xl font-medium text-[#202924]",
					children: "Gagasan Pementasan"
				}), /* @__PURE__ */ jsx("div", {
					className: "space-y-4",
					children: dataWayangSantri.gagasan.map((paragraf, indeks) => /* @__PURE__ */ jsx("p", {
						className: "max-w-2xl text-base leading-relaxed text-[#4b554d]",
						children: paragraf
					}, indeks))
				})]
			}),
			/* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsx("h2", {
				className: "font-tajuk text-3xl font-medium text-[#202924]",
				children: "Lupit dan Slenteng"
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-6 grid grid-cols-1 gap-6 md:grid-cols-2",
				children: dataWayangSantri.tokoh.map((tokoh) => /* @__PURE__ */ jsxs("article", {
					className: "rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "text-xs font-semibold text-[#9b462b]",
							children: tokoh.watak
						}),
						/* @__PURE__ */ jsx("h3", {
							className: "font-tajuk mt-1 text-3xl font-medium text-[#202924]",
							children: tokoh.nama
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-3 text-sm leading-relaxed text-[#4b554d] sm:text-base",
							children: tokoh.deskripsi
						}),
						/* @__PURE__ */ jsx("ul", {
							className: "mt-4 flex flex-wrap gap-2",
							children: tokoh.ciri.map((ciri) => /* @__PURE__ */ jsx("li", {
								className: "rounded-lg border border-[#ded3c4] bg-[#f1e9da]/70 px-3 py-1 text-xs font-semibold text-[#202924]",
								children: ciri
							}, ciri))
						})
					]
				}, tokoh.nama))
			})] }),
			/* @__PURE__ */ jsxs("section", {
				className: "grid grid-cols-1 gap-6 rounded-2xl border border-[#ded3c4] bg-[#f1e9da]/65 p-6 sm:p-8 lg:grid-cols-[1.1fr_1.3fr]",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("span", {
						className: "inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#203830] text-[#f0c58f]",
						children: /* @__PURE__ */ jsx(Music2, {
							size: 19,
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "font-tajuk mt-4 text-3xl font-medium text-[#202924]",
						children: dataWayangSantri.larasAbuNawas.judul
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-3 text-sm leading-relaxed text-[#4b554d] sm:text-base",
						children: dataWayangSantri.larasAbuNawas.deskripsi
					})
				] }), /* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
					children: dataWayangSantri.instrumen.map((kelompok) => /* @__PURE__ */ jsxs("div", {
						className: "rounded-xl border border-[#ded3c4] bg-[#fffdf8] p-4",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "text-sm font-bold text-[#9b462b]",
							children: kelompok.kelompok
						}), /* @__PURE__ */ jsx("ul", {
							className: "mt-2 space-y-1 text-sm text-[#202924]",
							children: kelompok.daftar.map((alat) => /* @__PURE__ */ jsx("li", { children: alat }, alat))
						})]
					}, kelompok.kelompok))
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "grid grid-cols-1 gap-8 border-t border-[#ded3c4] pt-12 lg:grid-cols-[1.1fr_1fr]",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "font-tajuk text-3xl font-medium text-[#202924]",
					children: "Lakon Pilihan"
				}), /* @__PURE__ */ jsx("ul", {
					className: "mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3",
					children: dataWayangSantri.lakon.map((lakon) => /* @__PURE__ */ jsx("li", {
						className: "rounded-xl border border-[#ded3c4] bg-[#fffdf8] px-4 py-3 font-medium text-[#202924]",
						children: lakon
					}, lakon))
				})] }), /* @__PURE__ */ jsxs("div", {
					className: "rounded-2xl bg-[#203830] p-6 text-[#fcf9f2]",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "font-tajuk text-2xl font-medium text-[#f0c58f]",
						children: dataWayangSantri.tokohViral.judul
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-3 text-sm leading-relaxed text-[#e5e7db] sm:text-base",
						children: dataWayangSantri.tokohViral.deskripsi
					})]
				})]
			})
		]
	})] });
}
function Profil(properti) {
	const { slug, sanggar } = properti;
	return /* @__PURE__ */ jsxs(TataLetakPublik, {
		...properti,
		children: [
			slug === "tentang" && /* @__PURE__ */ jsx(HalamanTentang, {}),
			slug === "ki-haryo" && /* @__PURE__ */ jsx(HalamanKiHaryo, {}),
			slug === "wayang-santri" && /* @__PURE__ */ jsx(HalamanWayangSantri, {
				namaSanggar: sanggar.nama,
				nomorWhatsapp: sanggar.nomor_whatsapp
			})
		]
	});
}
export { Profil as default };
