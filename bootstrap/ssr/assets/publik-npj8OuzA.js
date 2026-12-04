import { Head, Link } from "@inertiajs/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, ChevronDown, MapPin, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// resources/js/komponen/publik.tsx
var profil = [["tentang", "Tentang Sanggar"], ["ki-haryo", "Ki Haryo"]];
var media = [
	["galeri", "Galeri"],
	["video", "Video"],
	["wawasan", "Wawasan"]
];
function MenuPublik({ aktif, tutupSeluler }) {
	function tautan([slug, label]) {
		return /* @__PURE__ */ jsx(Link, {
			href: `/${slug}`,
			"aria-current": aktif === slug ? "page" : void 0,
			onClick: (acara) => {
				let rincian = acara.currentTarget.closest("details");
				while (rincian) {
					rincian.open = false;
					rincian = rincian.parentElement?.closest("details") ?? null;
				}
				tutupSeluler?.();
			},
			children: label
		}, slug);
	}
	function kelompok(label, daftar) {
		return /* @__PURE__ */ jsxs("details", {
			className: "nav-kelompok",
			"data-aktif": daftar.some(([slug]) => slug === aktif),
			children: [/* @__PURE__ */ jsxs("summary", { children: [label, /* @__PURE__ */ jsx(ChevronDown, {
				size: 14,
				"aria-hidden": "true"
			})] }), /* @__PURE__ */ jsx("div", { children: daftar.map(tautan) })]
		});
	}
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		kelompok("Profil", profil),
		tautan(["wayang-santri", "Wayang Santri"]),
		tautan(["program", "Program"]),
		tautan(["jadwal", "Jadwal"]),
		kelompok("Media", media),
		tautan(["kontak", "Kontak"])
	] });
}
function TataLetakPublik({ slug, sanggar, seo, children }) {
	const kepalaRef = useRef(null);
	const [menuTerbuka, aturMenuTerbuka] = useState(false);
	useEffect(() => {
		function tutupDropdown() {
			kepalaRef.current?.querySelectorAll("details.nav-kelompok[open]").forEach((el) => {
				el.open = false;
			});
		}
		function saatKlikLuar(acara) {
			if (kepalaRef.current && !kepalaRef.current.contains(acara.target)) tutupDropdown();
		}
		function saatTombol(acara) {
			if (acara.key === "Escape") {
				tutupDropdown();
				aturMenuTerbuka(false);
			}
		}
		document.addEventListener("click", saatKlikLuar);
		window.addEventListener("keydown", saatTombol);
		return () => {
			document.removeEventListener("click", saatKlikLuar);
			window.removeEventListener("keydown", saatTombol);
		};
	}, []);
	return /* @__PURE__ */ jsxs("div", {
		className: "flex min-h-screen flex-col bg-[#fcf9f2] text-[#202924]",
		children: [
			/* @__PURE__ */ jsxs(Head, {
				title: seo.judul,
				children: [
					/* @__PURE__ */ jsx("meta", {
						"head-key": "deskripsi",
						name: "description",
						content: seo.deskripsi
					}),
					/* @__PURE__ */ jsx("link", {
						"head-key": "kanonis",
						rel: "canonical",
						href: seo.kanonis
					}),
					/* @__PURE__ */ jsx("meta", {
						"head-key": "og-judul",
						property: "og:title",
						content: seo.judul
					}),
					/* @__PURE__ */ jsx("meta", {
						"head-key": "og-deskripsi",
						property: "og:description",
						content: seo.deskripsi
					}),
					/* @__PURE__ */ jsx("meta", {
						"head-key": "og-url",
						property: "og:url",
						content: seo.kanonis
					})
				]
			}),
			/* @__PURE__ */ jsx("a", {
				className: "lewati",
				href: "#isi-utama",
				children: "Lewati ke isi utama"
			}),
			/* @__PURE__ */ jsxs("header", {
				ref: kepalaRef,
				className: "kepala-publik sticky top-0 z-30 border-b border-[#ded3c4] bg-[#fcf9f2]/92 backdrop-blur-md",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "wadah kepala-publik-isi",
					children: [
						/* @__PURE__ */ jsxs(Link, {
							href: "/",
							className: "identitas",
							"aria-current": slug === "beranda" ? "page" : void 0,
							children: [/* @__PURE__ */ jsx("img", {
								src: "/aset/tanda-sanggar.svg",
								alt: "",
								width: "40",
								height: "40",
								className: "rounded-xl"
							}), /* @__PURE__ */ jsxs("span", { children: [
								"Sanggar Putra",
								/* @__PURE__ */ jsx("br", {}),
								/* @__PURE__ */ jsx("strong", { children: "Satria Laras" })
							] })]
						}),
						/* @__PURE__ */ jsx("nav", {
							className: "nav-publik",
							"aria-label": "Navigasi utama",
							children: /* @__PURE__ */ jsx(MenuPublik, { aktif: slug })
						}),
						/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => aturMenuTerbuka((sebelum) => !sebelum),
							"aria-label": menuTerbuka ? "Tutup menu navigasi" : "Buka menu navigasi",
							"aria-expanded": menuTerbuka,
							className: "inline-flex h-11 items-center gap-2 rounded-lg border border-[#ded3c4] bg-[#fcf9f2] px-3 text-sm font-semibold text-[#202924] transition hover:bg-[#f1e9da] md:hidden",
							children: [menuTerbuka ? /* @__PURE__ */ jsx(X, {
								size: 19,
								"aria-hidden": "true"
							}) : /* @__PURE__ */ jsx(Menu, {
								size: 19,
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: "Menu" })]
						})
					]
				}), menuTerbuka && /* @__PURE__ */ jsx("nav", {
					"aria-label": "Navigasi seluler",
					className: "nav-seluler-panel border-t border-[#ded3c4] bg-[#fcf9f2] px-4 py-3 md:hidden",
					children: /* @__PURE__ */ jsx("div", {
						className: "wadah flex flex-col divide-y divide-[#ded3c4]",
						children: /* @__PURE__ */ jsx(MenuPublik, {
							aktif: slug,
							tutupSeluler: () => aturMenuTerbuka(false)
						})
					})
				})]
			}),
			/* @__PURE__ */ jsx("main", {
				id: "isi-utama",
				tabIndex: -1,
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ jsx("footer", {
				className: "kaki-publik mt-auto",
				children: /* @__PURE__ */ jsxs("div", {
					className: "wadah py-12 sm:py-14",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 gap-10 border-b border-white/15 pb-10 md:grid-cols-[1.35fr_1fr_auto]",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs(Link, {
								href: "/",
								className: "identitas",
								children: [/* @__PURE__ */ jsx("img", {
									src: "/aset/tanda-sanggar.svg",
									alt: "",
									width: "40",
									height: "40",
									className: "rounded-xl"
								}), /* @__PURE__ */ jsx("span", { children: sanggar.nama })]
							}), /* @__PURE__ */ jsx("p", {
								className: "font-tajuk mt-4 max-w-md text-2xl italic text-[#f5e8d2]",
								children: sanggar.semboyan
							})] }),
							/* @__PURE__ */ jsxs("div", {
								className: "space-y-3 text-sm text-[#e7e8dd]",
								children: [/* @__PURE__ */ jsx("p", {
									className: "font-semibold text-[#f5e8d2]",
									children: "Alamat Sanggar"
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ jsx(MapPin, {
										size: 17,
										className: "mt-0.5 shrink-0 text-[#f0c58f]",
										"aria-hidden": "true"
									}), /* @__PURE__ */ jsx("address", {
										className: "leading-relaxed",
										children: sanggar.alamat
									})]
								})]
							}),
							/* @__PURE__ */ jsxs("nav", {
								"aria-label": "Tautan kaki halaman",
								className: "flex flex-col gap-1 text-sm",
								children: [
									/* @__PURE__ */ jsx("p", {
										className: "mb-1 font-semibold text-[#f5e8d2]",
										children: "Tautan"
									}),
									/* @__PURE__ */ jsx(Link, {
										href: "/tentang",
										className: "inline-flex min-h-10 items-center text-[#e7e8dd] hover:text-[#f0c58f]",
										children: "Tentang Sanggar"
									}),
									/* @__PURE__ */ jsx(Link, {
										href: "/wayang-santri",
										className: "inline-flex min-h-10 items-center text-[#e7e8dd] hover:text-[#f0c58f]",
										children: "Wayang Santri"
									}),
									/* @__PURE__ */ jsx(Link, {
										href: "/program",
										className: "inline-flex min-h-10 items-center text-[#e7e8dd] hover:text-[#f0c58f]",
										children: "Program"
									}),
									/* @__PURE__ */ jsx(Link, {
										href: "/jadwal",
										className: "inline-flex min-h-10 items-center text-[#e7e8dd] hover:text-[#f0c58f]",
										children: "Jadwal"
									}),
									/* @__PURE__ */ jsx(Link, {
										href: "/kontak",
										className: "inline-flex min-h-10 items-center text-[#e7e8dd] hover:text-[#f0c58f]",
										children: "Kontak"
									})
								]
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#c7cfc8]",
						children: [/* @__PURE__ */ jsxs("p", { children: [
							sanggar.nama,
							" · ",
							sanggar.kabupaten
						] }), /* @__PURE__ */ jsx("p", { children: sanggar.email })]
					})]
				})
			})
		]
	});
}
function JudulPublik({ judul, pengantar, children }) {
	return /* @__PURE__ */ jsx("header", {
		className: "tajuk-halaman border-b border-[#ded3c4] bg-[#f1e9da]/75 py-12 sm:py-16",
		children: /* @__PURE__ */ jsxs("div", {
			className: "wadah",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "font-tajuk max-w-3xl text-4xl leading-[1.04] font-medium tracking-tight text-[#202924] sm:text-5xl lg:text-6xl",
					children: judul
				}),
				pengantar && /* @__PURE__ */ jsx("p", {
					className: "mt-4 max-w-2xl text-base leading-relaxed text-[#4b554d] sm:text-lg",
					children: pengantar
				}),
				children && /* @__PURE__ */ jsx("div", {
					className: "mt-6 flex flex-wrap items-center gap-3",
					children
				})
			]
		})
	});
}
function TautanAksi({ href, children, tombol = false }) {
	return /* @__PURE__ */ jsxs(Link, {
		className: tombol ? "tombol" : "tautan-aksi",
		href,
		children: [children, /* @__PURE__ */ jsx(ArrowRight, {
			size: 17,
			"aria-hidden": "true"
		})]
	});
}
function TautanLuar({ href, children, tombol = false }) {
	return /* @__PURE__ */ jsxs("a", {
		className: tombol ? "tombol" : "tautan-aksi",
		href,
		target: "_blank",
		rel: "noopener noreferrer",
		children: [children, /* @__PURE__ */ jsx(ArrowUpRight, {
			size: 17,
			"aria-hidden": "true"
		})]
	});
}
function whatsapp(nomor, pesan) {
	return `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
}
function tanggalPanjang(tanggal) {
	return new Intl.DateTimeFormat("id-ID", {
		dateStyle: "long",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(`${tanggal}T00:00:00Z`));
}
function bagianTanggal(tanggal) {
	const d = /* @__PURE__ */ new Date(`${tanggal}T00:00:00Z`);
	return {
		hari: new Intl.DateTimeFormat("id-ID", {
			day: "2-digit",
			timeZone: "UTC"
		}).format(d),
		bulanTahun: new Intl.DateTimeFormat("id-ID", {
			month: "short",
			year: "numeric",
			timeZone: "UTC"
		}).format(d)
	};
}
function BarisAgenda({ data }) {
	return /* @__PURE__ */ jsx("ul", {
		className: "divide-y divide-[#ded3c4] overflow-hidden rounded-2xl border border-[#ded3c4] bg-[#fffdf8]",
		children: data.map((acara) => {
			const tgl = acara.tanggal ? bagianTanggal(acara.tanggal) : null;
			const tag = [
				acara.kategori,
				acara.format,
				acara.lakon
			].filter((nilai, i, daftar) => nilai && daftar.indexOf(nilai) === i);
			return /* @__PURE__ */ jsxs("li", {
				className: "grid grid-cols-1 gap-4 p-5 transition-colors hover:bg-[#f7f2e7] sm:grid-cols-[96px_minmax(0,1fr)] sm:items-start sm:gap-6 sm:p-6",
				children: [tgl ? /* @__PURE__ */ jsxs("time", {
					dateTime: acara.tanggal ?? void 0,
					className: "inline-flex w-fit items-center gap-2 rounded-xl border border-[#ded3c4] bg-[#f1e9da] px-3.5 py-2 text-[#202924] sm:w-full sm:flex-col sm:gap-0.5 sm:py-3 sm:text-center",
					children: [/* @__PURE__ */ jsx("span", {
						className: "font-tajuk text-2xl leading-none font-semibold text-[#9b462b] sm:text-3xl",
						children: tgl.hari
					}), /* @__PURE__ */ jsx("span", {
						className: "text-xs font-semibold text-[#4b554d]",
						children: tgl.bulanTahun
					})]
				}) : /* @__PURE__ */ jsx("div", {
					className: "inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#ded3c4] bg-[#f1e9da] text-[#9b462b]",
					children: /* @__PURE__ */ jsx(Calendar, {
						size: 18,
						"aria-hidden": "true"
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ jsx("h3", {
							className: "font-tajuk text-xl leading-snug font-medium text-[#202924] sm:text-2xl",
							children: acara.judul
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-2 flex flex-wrap items-center gap-2 text-xs font-medium text-[#4b554d]",
							children: [acara.lokasi && /* @__PURE__ */ jsxs("span", {
								className: "inline-flex items-center gap-1.5 text-sm text-[#4b554d]",
								children: [
									/* @__PURE__ */ jsx(MapPin, {
										size: 14,
										className: "text-[#9b462b]",
										"aria-hidden": "true"
									}),
									" ",
									acara.lokasi
								]
							}), tag.map((nilai) => /* @__PURE__ */ jsx("span", {
								className: "rounded-md border border-[#ded3c4] bg-[#f1e9da]/70 px-2.5 py-0.5 text-xs font-semibold text-[#202924]",
								children: nilai
							}, nilai))]
						}),
						acara.ringkasan && /* @__PURE__ */ jsx("p", {
							className: "mt-2.5 max-w-2xl text-sm leading-relaxed text-[#4b554d]",
							children: acara.ringkasan
						})
					]
				})]
			}, acara.slug);
		})
	});
}
function DaftarWawasan({ data, tingkat: Tajuk = "h3" }) {
	return /* @__PURE__ */ jsx("div", {
		className: "grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3",
		children: data.map((artikel) => /* @__PURE__ */ jsxs("article", {
			className: "flex flex-col justify-between rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6 transition hover:border-[#9b462b]/60",
			children: [/* @__PURE__ */ jsxs("div", { children: [
				artikel.kategori && /* @__PURE__ */ jsx("p", {
					className: "text-xs font-semibold text-[#9b462b]",
					children: artikel.kategori
				}),
				/* @__PURE__ */ jsx(Tajuk, {
					className: "font-tajuk mt-2 text-2xl leading-snug font-medium text-[#202924]",
					children: artikel.judul
				}),
				artikel.ringkasan && /* @__PURE__ */ jsx("p", {
					className: "mt-3 text-sm leading-relaxed text-[#4b554d]",
					children: artikel.ringkasan
				})
			] }), artikel.punya_isi && /* @__PURE__ */ jsx("div", {
				className: "mt-5 pt-3",
				children: /* @__PURE__ */ jsx(TautanAksi, {
					href: `/wawasan/${artikel.slug}`,
					children: "Baca tulisan"
				})
			})]
		}, artikel.slug))
	});
}
function LinimasaPublik({ item }) {
	return /* @__PURE__ */ jsx("ol", {
		className: "relative space-y-6 border-l border-[#ded3c4] pl-6",
		children: item.map((entri, indeks) => /* @__PURE__ */ jsxs("li", {
			className: "relative",
			children: [
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: "absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-[#fcf9f2] bg-[#9b462b]"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-xs font-semibold text-[#9b462b]",
					children: entri.periode
				}),
				/* @__PURE__ */ jsx("h3", {
					className: "font-tajuk mt-1 text-xl font-medium text-[#202924] sm:text-2xl",
					children: entri.judul
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4b554d] sm:text-base",
					children: entri.keterangan
				})
			]
		}, indeks))
	});
}
function NavigasiHalaman({ data }) {
	if (data.last_page < 2 && !data.prev_page_url) return null;
	return /* @__PURE__ */ jsxs("nav", {
		className: "paginasi",
		"aria-label": "Navigasi halaman",
		children: [
			data.prev_page_url && /* @__PURE__ */ jsxs(Link, {
				href: data.prev_page_url,
				children: [/* @__PURE__ */ jsx(ArrowLeft, {
					size: 16,
					"aria-hidden": "true"
				}), " Sebelumnya"]
			}),
			/* @__PURE__ */ jsxs("span", { children: [
				"Halaman ",
				data.current_page,
				" dari ",
				data.last_page
			] }),
			data.next_page_url && /* @__PURE__ */ jsxs(Link, {
				href: data.next_page_url,
				children: ["Berikutnya ", /* @__PURE__ */ jsx(ArrowRight, {
					size: 16,
					"aria-hidden": "true"
				})]
			})
		]
	});
}
export { NavigasiHalaman as a, TautanLuar as c, LinimasaPublik as i, tanggalPanjang as l, DaftarWawasan as n, TataLetakPublik as o, JudulPublik as r, TautanAksi as s, BarisAgenda as t, whatsapp as u };
