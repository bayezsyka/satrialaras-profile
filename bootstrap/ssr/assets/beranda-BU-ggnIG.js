import { Link } from "@inertiajs/react";
import { ArrowRight, Compass, GraduationCap, HeartHandshake, MapPin, Shield } from "lucide-react";
import { t as dataBeranda } from "./halaman-statis-BhzmmSln.js";
import { n as DaftarWawasan, o as TataLetakPublik, s as TautanAksi, t as BarisAgenda } from "./publik-npj8OuzA.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/halaman/publik/beranda.tsx
var ikonPilarMap = {
	budaya: Shield,
	dakwah: HeartHandshake,
	inovasi: Compass,
	edukasi: GraduationCap
};
function Beranda({ program, agenda, arsip, wawasan, ...properti }) {
	const { sanggar } = properti;
	return /* @__PURE__ */ jsxs(TataLetakPublik, {
		...properti,
		children: [
			/* @__PURE__ */ jsx("section", {
				className: "border-b border-[#ded3c4] bg-[#fcf9f2] pt-10 pb-12 sm:pt-16 sm:pb-16",
				children: /* @__PURE__ */ jsxs("div", {
					className: "wadah",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.85fr] lg:gap-12",
						children: [/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsxs("h1", {
								className: "font-tajuk max-w-xl text-4xl leading-[0.98] font-medium tracking-tight text-[#202924] sm:text-6xl lg:text-[4.25rem]",
								children: [
									dataBeranda.hero.judulAwal,
									" ",
									/* @__PURE__ */ jsx("em", {
										className: "font-normal text-[#9b462b]",
										children: dataBeranda.hero.judulAksen
									})
								]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-5 max-w-xl text-base leading-relaxed text-[#4b554d] sm:text-lg",
								children: dataBeranda.hero.pengantar
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-7 flex flex-wrap items-center gap-4",
								children: [/* @__PURE__ */ jsx(TautanAksi, {
									href: dataBeranda.hero.aksiUtama.href,
									tombol: true,
									children: dataBeranda.hero.aksiUtama.label
								}), /* @__PURE__ */ jsx(TautanAksi, {
									href: dataBeranda.hero.aksiSekunder.href,
									children: dataBeranda.hero.aksiSekunder.label
								})]
							})
						] }), /* @__PURE__ */ jsxs("div", {
							className: "rounded-2xl bg-[#203830] p-4 text-[#fcf9f2] sm:p-5",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "bidang-kelir rounded-xl",
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "cahaya-kelir",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ jsx("span", {
										className: "bidang-gunungan",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ jsx("span", {
										className: "bidang-gunungan bidang-gunungan-dalam",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ jsx("span", {
										className: "bidang-gunungan bidang-gunungan-inti",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ jsx("span", {
										className: "tangkai-kelir",
										"aria-hidden": "true"
									})
								]
							}), /* @__PURE__ */ jsxs("div", {
								className: "mt-4 flex flex-wrap items-center justify-between gap-3 px-1",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
									className: "font-tajuk text-xl font-medium text-[#fcf9f2]",
									children: dataBeranda.panggung.judul
								}), /* @__PURE__ */ jsxs("p", {
									className: "text-xs text-[#d6dfd8]",
									children: [
										sanggar.desa,
										", ",
										sanggar.kabupaten
									]
								})] }), /* @__PURE__ */ jsxs(Link, {
									href: "/wayang-santri",
									className: "inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 px-3.5 text-sm font-semibold text-[#f5e8d2] transition hover:bg-white/10",
									children: [/* @__PURE__ */ jsx("span", { children: "Eksplorasi" }), /* @__PURE__ */ jsx(ArrowRight, {
										size: 15,
										"aria-hidden": "true"
									})]
								})]
							})]
						})]
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-10 grid grid-cols-1 gap-4 border-t border-[#ded3c4] pt-8 sm:grid-cols-2 lg:grid-cols-4",
						children: dataBeranda.faktaUtama.map((fakta) => /* @__PURE__ */ jsxs("div", {
							className: "rounded-xl border border-[#ded3c4] bg-[#fffdf8] p-4",
							children: [
								/* @__PURE__ */ jsx("p", {
									className: "text-xs font-semibold text-[#9b462b]",
									children: fakta.label
								}),
								/* @__PURE__ */ jsx("p", {
									className: "font-tajuk mt-1 text-2xl font-medium text-[#202924]",
									children: fakta.nilai
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1.5 text-sm leading-relaxed text-[#4b554d]",
									children: fakta.keterangan
								})
							]
						}, fakta.label))
					})]
				})
			}),
			/* @__PURE__ */ jsx("section", {
				id: "profil-sanggar",
				className: "py-14 sm:py-20",
				children: /* @__PURE__ */ jsxs("div", {
					className: "wadah space-y-14",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.45fr] lg:gap-12",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ jsx("h2", {
									className: "font-tajuk text-3xl leading-tight font-medium text-[#202924] sm:text-4xl",
									children: dataBeranda.tentangRingkas.judul
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-base leading-relaxed text-[#4b554d]",
									children: dataBeranda.tentangRingkas.teks
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2 pt-1 text-sm text-[#4b554d]",
									children: [/* @__PURE__ */ jsx(MapPin, {
										size: 16,
										className: "shrink-0 text-[#9b462b]",
										"aria-hidden": "true"
									}), /* @__PURE__ */ jsxs("span", { children: [
										sanggar.desa,
										", ",
										sanggar.kecamatan,
										", ",
										sanggar.kabupaten
									] })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap gap-4 pt-2",
									children: [/* @__PURE__ */ jsx(TautanAksi, {
										href: "/tentang",
										children: "Profil Sanggar"
									}), /* @__PURE__ */ jsx(TautanAksi, {
										href: "/ki-haryo",
										children: "Profil Ki Haryo"
									})]
								})
							]
						}), /* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
							children: dataBeranda.pilar.map((item) => {
								const Ikon = ikonPilarMap[item.ikon];
								return /* @__PURE__ */ jsxs("article", {
									className: "rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-5",
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#ded3c4] bg-[#f1e9da] text-[#9b462b]",
											children: /* @__PURE__ */ jsx(Ikon, {
												size: 19,
												"aria-hidden": "true"
											})
										}),
										/* @__PURE__ */ jsx("h3", {
											className: "font-tajuk mt-4 text-2xl font-medium text-[#202924]",
											children: item.judul
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-2 text-sm leading-relaxed text-[#4b554d]",
											children: item.deskripsi
										})
									]
								}, item.judul);
							})
						})]
					}), /* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-1 gap-5 md:grid-cols-2",
						children: dataBeranda.jejakUnggulan.map((jejak) => /* @__PURE__ */ jsxs("article", {
							className: "flex flex-col justify-between rounded-2xl border border-[#ded3c4] bg-[#f1e9da]/70 p-6",
							children: [/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("p", {
									className: "text-xs font-semibold text-[#9b462b]",
									children: jejak.kategori
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "font-tajuk mt-1.5 text-2xl font-medium text-[#202924]",
									children: jejak.judul
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 text-sm leading-relaxed text-[#4b554d] sm:text-base",
									children: jejak.teks
								})
							] }), /* @__PURE__ */ jsx("div", {
								className: "mt-4",
								children: /* @__PURE__ */ jsx(TautanAksi, {
									href: jejak.href,
									children: jejak.tautanLabel
								})
							})]
						}, jejak.judul))
					})]
				})
			}),
			program.length > 0 && /* @__PURE__ */ jsx("section", {
				className: "bagian-pita py-14 sm:py-20",
				children: /* @__PURE__ */ jsxs("div", {
					className: "wadah",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "mb-8 flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-tajuk text-3xl font-medium text-[#fcf9f2] sm:text-4xl",
							children: "Program Sanggar"
						}), /* @__PURE__ */ jsx(TautanAksi, {
							href: "/program",
							children: "Semua program"
						})]
					}), /* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-1 gap-4 md:grid-cols-2",
						children: program.map((item) => /* @__PURE__ */ jsx(Link, {
							href: `/program#${item.slug}`,
							className: "group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-6 transition hover:border-[#f0c58f]/60 hover:bg-white/10",
							children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-start justify-between gap-4",
								children: [/* @__PURE__ */ jsx("h3", {
									className: "font-tajuk text-2xl font-medium text-[#fcf9f2] group-hover:text-[#f0c58f]",
									children: item.judul
								}), /* @__PURE__ */ jsx(ArrowRight, {
									size: 19,
									className: "mt-1 shrink-0 text-[#f0c58f]",
									"aria-hidden": "true"
								})]
							}), item.ringkasan && /* @__PURE__ */ jsx("p", {
								className: "mt-2.5 text-sm leading-relaxed text-[#dce3dc]",
								children: item.ringkasan
							})] })
						}, item.slug))
					})]
				})
			}),
			(agenda.length > 0 || arsip.length > 0) && /* @__PURE__ */ jsx("section", {
				className: "py-14 sm:py-20",
				children: /* @__PURE__ */ jsxs("div", {
					className: "wadah",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "mb-6 flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-tajuk text-3xl font-medium text-[#202924] sm:text-4xl",
							children: agenda.length ? "Agenda Mendatang" : "Arsip Pementasan"
						}), /* @__PURE__ */ jsx(TautanAksi, {
							href: "/jadwal",
							children: "Lihat jadwal"
						})]
					}), /* @__PURE__ */ jsx(BarisAgenda, { data: agenda.length ? agenda : arsip })]
				})
			}),
			wawasan.length > 0 && /* @__PURE__ */ jsx("section", {
				className: "border-t border-[#ded3c4] bg-[#f1e9da]/45 py-14 sm:py-20",
				children: /* @__PURE__ */ jsxs("div", {
					className: "wadah",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "mb-6 flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-tajuk text-3xl font-medium text-[#202924] sm:text-4xl",
							children: "Wawasan Budaya"
						}), /* @__PURE__ */ jsx(TautanAksi, {
							href: "/wawasan",
							children: "Semua wawasan"
						})]
					}), /* @__PURE__ */ jsx(DaftarWawasan, { data: wawasan })]
				})
			})
		]
	});
}
export { Beranda as default };
