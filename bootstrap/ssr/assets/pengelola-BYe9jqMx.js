import { Head, Link, usePage } from "@inertiajs/react";
import { ArrowLeft, ArrowUpRight, BookOpen, Calendar, Image, LayoutDashboard, LogOut, Menu, Moon, Settings, Sun, Theater, Video, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// resources/js/komponen/pengelola.tsx
var grupNavigasi = [
	{
		judul: "Utama",
		item: [{
			path: "",
			label: "Ringkasan",
			ikon: LayoutDashboard
		}]
	},
	{
		judul: "Konten Dinamis",
		item: [
			{
				path: "/program",
				label: "Program",
				ikon: Theater
			},
			{
				path: "/jadwal",
				label: "Jadwal",
				ikon: Calendar
			},
			{
				path: "/galeri",
				label: "Galeri",
				ikon: Image
			},
			{
				path: "/video",
				label: "Video",
				ikon: Video
			},
			{
				path: "/wawasan",
				label: "Wawasan",
				ikon: BookOpen
			}
		]
	},
	{
		judul: "Pengaturan",
		item: [{
			path: "/pengaturan",
			label: "Kontak & Sanggar",
			ikon: Settings
		}]
	}
];
var KUNCI_CIUT = "sanggar.panel.ciut";
var KUNCI_TEMA = "sanggar.panel.tema";
function bacaPenyimpanan(kunci) {
	if (typeof window === "undefined") return null;
	try {
		return window.localStorage.getItem(kunci);
	} catch {
		return null;
	}
}
function tulisPenyimpanan(kunci, nilai) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(kunci, nilai);
	} catch {}
}
function inisialNama(nama) {
	if (!nama) return "P";
	return nama.trim().split(/\s+/).slice(0, 2).map((kata) => kata[0]?.toUpperCase() ?? "").join("") || "P";
}
function SidebarPengelola({ terbuka, tutup, ciut, ubahCiut, jalur, pengelola, temaGelap, ubahTema }) {
	const [disorot, aturDisorot] = useState(false);
	const [grupTertutup, aturGrupTertutup] = useState({});
	const ciutVisual = ciut && !disorot;
	const akunAktif = jalur === "/pengelola/akun";
	function tutupSaatPilih() {
		if (terbuka) tutup();
	}
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
		"aria-hidden": "true",
		onClick: tutup,
		className: `fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity lg:hidden ${terbuka ? "opacity-100" : "pointer-events-none opacity-0"}`
	}), /* @__PURE__ */ jsxs("aside", {
		"aria-label": "Navigasi pengelola",
		onMouseEnter: () => ciut && aturDisorot(true),
		onMouseLeave: () => ciut && aturDisorot(false),
		className: `panel-sidebar fixed inset-y-0 left-0 z-50 flex flex-col border-r transition-all duration-300 ease-in-out lg:translate-x-0 ${terbuka ? "translate-x-0 shadow-xl" : "-translate-x-full"} ${ciutVisual ? "w-16" : "w-64"} ${ciut && disorot ? "shadow-2xl" : ""}`,
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "panel-batas flex h-14 shrink-0 items-center border-b px-2",
				children: /* @__PURE__ */ jsxs("div", {
					className: "flex h-full w-full items-center",
					children: [/* @__PURE__ */ jsxs(Link, {
						href: "/pengelola",
						onClick: tutupSaatPilih,
						className: `flex items-center gap-2.5 overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out ${ciutVisual ? "pointer-events-none max-w-0 pl-0 opacity-0" : "max-w-[176px] pl-2 opacity-100"}`,
						children: [/* @__PURE__ */ jsx("img", {
							src: "/aset/tanda-sanggar.svg",
							alt: "",
							width: "28",
							height: "28",
							className: "h-7 w-7 shrink-0 rounded-lg"
						}), /* @__PURE__ */ jsx("span", {
							className: "truncate text-sm font-bold tracking-tight",
							children: "Satria Laras"
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: `flex items-center ${ciutVisual ? "w-12 justify-center" : "ml-auto"}`,
						children: [/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => {
								aturDisorot(false);
								ubahCiut();
							},
							"aria-label": ciut ? "Perluas sidebar" : "Ciutkan sidebar",
							"aria-expanded": !ciut,
							title: ciut ? "Perluas sidebar" : "Ciutkan sidebar",
							className: "panel-tombol-hantu hidden h-9 w-9 items-center justify-center rounded-lg transition lg:flex",
							children: /* @__PURE__ */ jsx(Menu, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: tutup,
							"aria-label": "Tutup navigasi",
							className: "panel-tombol-hantu flex h-11 w-11 items-center justify-center rounded-lg transition lg:hidden",
							children: /* @__PURE__ */ jsx(X, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})
						})]
					})]
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flex-1 overflow-x-hidden overflow-y-auto px-2 py-3.5",
				children: /* @__PURE__ */ jsx("nav", {
					className: "space-y-4",
					"aria-label": "Menu utama pengelola",
					children: grupNavigasi.map((grup) => {
						const tertutup = !!grupTertutup[grup.judul];
						return /* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsxs("button", {
							type: "button",
							tabIndex: ciutVisual ? -1 : void 0,
							"aria-expanded": !tertutup,
							onClick: () => aturGrupTertutup((sebelum) => ({
								...sebelum,
								[grup.judul]: !sebelum[grup.judul]
							})),
							className: "panel-grup-tajuk mb-1 flex h-5 w-full items-center px-2 text-left text-xs font-semibold transition",
							children: [/* @__PURE__ */ jsx("span", {
								className: `overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out ${ciutVisual ? "pointer-events-none max-w-0 opacity-0" : "max-w-[160px] opacity-100"}`,
								children: grup.judul
							}), !ciutVisual && /* @__PURE__ */ jsx("span", {
								className: "ml-auto font-mono text-xs",
								"aria-hidden": "true",
								children: tertutup ? "+" : "−"
							})]
						}), !tertutup && /* @__PURE__ */ jsx("div", {
							className: "space-y-0.5",
							children: grup.item.map((item) => {
								const href = `/pengelola${item.path}`;
								const aktif = jalur === href || item.path !== "" && jalur.startsWith(`${href}/`);
								const Ikon = item.ikon;
								return /* @__PURE__ */ jsxs(Link, {
									href,
									onClick: tutupSaatPilih,
									"aria-current": aktif ? "page" : void 0,
									title: ciutVisual ? item.label : void 0,
									className: `group relative flex h-11 items-center rounded-lg transition-colors lg:h-10 ${aktif ? "panel-nav-aktif" : "panel-nav-item"}`,
									children: [/* @__PURE__ */ jsx("span", {
										className: "flex h-11 w-12 shrink-0 items-center justify-center lg:h-10",
										children: /* @__PURE__ */ jsx(Ikon, {
											className: "h-[18px] w-[18px]",
											"aria-hidden": true
										})
									}), /* @__PURE__ */ jsx("span", {
										className: `overflow-hidden pr-2.5 text-sm whitespace-nowrap transition-all duration-300 ease-in-out ${aktif ? "font-semibold" : "font-medium"} ${ciutVisual ? "pointer-events-none max-w-0 opacity-0" : "max-w-[160px] opacity-100"}`,
										children: item.label
									})]
								}, href);
							})
						})] }, grup.judul);
					})
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "panel-footer shrink-0 space-y-0.5 border-t p-2",
				children: [
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: ubahTema,
						"aria-pressed": temaGelap,
						title: ciutVisual ? temaGelap ? "Mode Terang" : "Mode Gelap" : void 0,
						className: "panel-utilitas-hantu flex h-11 w-full items-center rounded-lg text-sm font-medium transition lg:h-9",
						children: [/* @__PURE__ */ jsx("span", {
							className: "flex h-11 w-12 shrink-0 items-center justify-center lg:h-9",
							children: temaGelap ? /* @__PURE__ */ jsx(Sun, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ jsx(Moon, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ jsx("span", {
							className: `overflow-hidden pr-2.5 whitespace-nowrap transition-all duration-300 ease-in-out ${ciutVisual ? "pointer-events-none max-w-0 opacity-0" : "max-w-[160px] opacity-100"}`,
							children: temaGelap ? "Mode Terang" : "Mode Gelap"
						})]
					}),
					/* @__PURE__ */ jsxs("a", {
						href: "/",
						target: "_blank",
						rel: "noopener noreferrer",
						title: ciutVisual ? "Lihat Situs" : void 0,
						className: "panel-utilitas-hantu flex h-11 items-center rounded-lg text-sm font-medium transition lg:h-9",
						children: [/* @__PURE__ */ jsx("span", {
							className: "flex h-11 w-12 shrink-0 items-center justify-center lg:h-9",
							children: /* @__PURE__ */ jsx(ArrowUpRight, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ jsx("span", {
							className: `overflow-hidden pr-2.5 whitespace-nowrap transition-all duration-300 ease-in-out ${ciutVisual ? "pointer-events-none max-w-0 opacity-0" : "max-w-[160px] opacity-100"}`,
							children: "Lihat Situs"
						})]
					}),
					/* @__PURE__ */ jsxs(Link, {
						href: "/pengelola/keluar",
						as: "button",
						method: "post",
						title: ciutVisual ? "Keluar" : void 0,
						className: "panel-keluar-hantu flex h-11 w-full items-center rounded-lg text-sm font-medium transition lg:h-9",
						children: [/* @__PURE__ */ jsx("span", {
							className: "flex h-11 w-12 shrink-0 items-center justify-center lg:h-9",
							children: /* @__PURE__ */ jsx(LogOut, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ jsx("span", {
							className: `overflow-hidden pr-2.5 whitespace-nowrap transition-all duration-300 ease-in-out ${ciutVisual ? "pointer-events-none max-w-0 opacity-0" : "max-w-[160px] opacity-100"}`,
							children: "Keluar"
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "panel-batas mt-1.5 border-t pt-1.5",
						children: /* @__PURE__ */ jsxs(Link, {
							href: "/pengelola/akun",
							onClick: tutupSaatPilih,
							"aria-current": akunAktif ? "page" : void 0,
							title: ciutVisual ? pengelola?.nama || "Akun" : void 0,
							className: `flex h-11 items-center rounded-lg transition lg:h-11 ${akunAktif ? "panel-nav-aktif" : "panel-utilitas-hantu"}`,
							children: [/* @__PURE__ */ jsx("span", {
								className: "flex h-11 w-12 shrink-0 items-center justify-center",
								children: /* @__PURE__ */ jsx("span", {
									className: "panel-avatar inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold",
									children: inisialNama(pengelola?.nama)
								})
							}), /* @__PURE__ */ jsxs("div", {
								className: `flex flex-col justify-center overflow-hidden pr-2.5 text-left whitespace-nowrap transition-all duration-300 ease-in-out ${ciutVisual ? "pointer-events-none max-w-0 opacity-0" : "max-w-[160px] opacity-100"}`,
								children: [/* @__PURE__ */ jsx("span", {
									className: "truncate text-xs font-semibold leading-tight",
									children: pengelola?.nama || "Pengelola"
								}), /* @__PURE__ */ jsx("span", {
									className: `truncate text-[11px] leading-tight ${akunAktif ? "opacity-85" : "panel-teks-muda"}`,
									children: pengelola?.email || "Pengaturan akun"
								})]
							})]
						})
					})
				]
			})
		]
	})] });
}
function TopbarSeluler({ judul, terbuka, bukaMenu }) {
	return /* @__PURE__ */ jsx("header", {
		className: "panel-topbar sticky top-0 z-30 border-b backdrop-blur-md transition-colors lg:hidden",
		children: /* @__PURE__ */ jsx("div", {
			className: "flex h-14 items-center justify-between gap-4 px-4 sm:px-6",
			children: /* @__PURE__ */ jsxs("div", {
				className: "flex min-w-0 items-center gap-3",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: bukaMenu,
					"aria-label": "Buka navigasi",
					"aria-expanded": terbuka,
					className: "panel-tombol-hantu flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-transparent transition active:scale-95",
					children: /* @__PURE__ */ jsx(Menu, {
						className: "h-5 w-5",
						"aria-hidden": "true"
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "panel-teks-muda flex min-w-0 items-center gap-2 text-xs",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "shrink-0 font-semibold",
							children: "Pengelola"
						}),
						/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							children: "/"
						}),
						/* @__PURE__ */ jsx("span", {
							className: "panel-teks-utama truncate font-bold",
							children: judul || "Ringkasan"
						})
					]
				})]
			})
		})
	});
}
function TajukHalaman({ judul, aksi }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "panel-tajuk panel-batas mb-6 flex flex-col gap-3 border-b pb-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-6",
		children: [/* @__PURE__ */ jsx("h1", {
			className: "text-2xl font-bold tracking-tight",
			children: judul
		}), aksi && /* @__PURE__ */ jsx("div", {
			className: "flex shrink-0 flex-wrap items-center gap-2",
			children: aksi
		})]
	});
}
function TataLetakPengelola({ judul, children, aksi }) {
	const { props, url } = usePage();
	const jalur = url.split("?")[0];
	const [terbukaSeluler, aturTerbukaSeluler] = useState(false);
	const [ciut, aturCiut] = useState(() => bacaPenyimpanan(KUNCI_CIUT) === "true");
	const [temaGelap, aturTemaGelap] = useState(() => bacaPenyimpanan(KUNCI_TEMA) === "gelap");
	function ubahCiut() {
		aturCiut((sebelum) => {
			const berikut = !sebelum;
			tulisPenyimpanan(KUNCI_CIUT, String(berikut));
			return berikut;
		});
	}
	function ubahTema() {
		aturTemaGelap((sebelum) => {
			const berikut = !sebelum;
			tulisPenyimpanan(KUNCI_TEMA, berikut ? "gelap" : "terang");
			return berikut;
		});
	}
	useEffect(() => {
		if (!terbukaSeluler) return;
		function tanganiTombol(acara) {
			if (acara.key === "Escape") aturTerbukaSeluler(false);
		}
		window.addEventListener("keydown", tanganiTombol);
		return () => window.removeEventListener("keydown", tanganiTombol);
	}, [terbukaSeluler]);
	return /* @__PURE__ */ jsxs("div", {
		className: "panel min-h-screen antialiased transition-colors duration-200",
		"data-tema": temaGelap ? "gelap" : "terang",
		children: [
			/* @__PURE__ */ jsx(Head, {
				title: `${judul} | Pengelola Sanggar`,
				children: /* @__PURE__ */ jsx("meta", {
					"head-key": "robots",
					name: "robots",
					content: "noindex, nofollow"
				})
			}),
			/* @__PURE__ */ jsx("a", {
				className: "lewati",
				href: "#isi-panel",
				children: "Lewati ke isi utama"
			}),
			/* @__PURE__ */ jsx(SidebarPengelola, {
				terbuka: terbukaSeluler,
				tutup: () => aturTerbukaSeluler(false),
				ciut,
				ubahCiut,
				jalur,
				pengelola: props.pengelola,
				temaGelap,
				ubahTema
			}),
			/* @__PURE__ */ jsxs("div", {
				className: `flex min-h-screen flex-col transition-[padding] duration-300 ${ciut ? "lg:pl-16" : "lg:pl-64"}`,
				children: [/* @__PURE__ */ jsx(TopbarSeluler, {
					judul,
					terbuka: terbukaSeluler,
					bukaMenu: () => aturTerbukaSeluler(true)
				}), /* @__PURE__ */ jsx("main", {
					id: "isi-panel",
					tabIndex: -1,
					className: "panel-utama flex-1 px-4 py-6 sm:px-6 lg:px-8",
					children: /* @__PURE__ */ jsxs("div", {
						className: "mx-auto w-full max-w-6xl",
						children: [
							/* @__PURE__ */ jsx(TajukHalaman, {
								judul,
								aksi
							}),
							props.pesan && /* @__PURE__ */ jsx("p", {
								className: "pesan-simpan",
								role: "status",
								children: props.pesan
							}),
							children
						]
					})
				})]
			})
		]
	});
}
function Kembali({ href, children }) {
	return /* @__PURE__ */ jsxs(Link, {
		href,
		className: "tombol-sekunder",
		children: [/* @__PURE__ */ jsx(ArrowLeft, {
			size: 16,
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsx("span", { children })]
	});
}
function Kolom({ label, galat, children }) {
	const id = useId();
	const deskripsi = galat ? `${id}-galat` : void 0;
	return /* @__PURE__ */ jsxs("div", {
		className: "kolom-formulir",
		children: [
			/* @__PURE__ */ jsx("label", {
				htmlFor: id,
				children: label
			}),
			children(id, deskripsi),
			galat && /* @__PURE__ */ jsx("p", {
				id: deskripsi,
				className: "pesan-galat",
				children: galat
			})
		]
	});
}
function Isian({ label, galat, ...input }) {
	return /* @__PURE__ */ jsx(Kolom, {
		label,
		galat,
		children: (id, deskripsi) => /* @__PURE__ */ jsx("input", {
			...input,
			className: "isian",
			id,
			"aria-invalid": !!galat,
			"aria-describedby": deskripsi,
			onWheel: input.type === "number" ? (acara) => acara.currentTarget.blur() : void 0
		})
	});
}
function IsianTeks({ label, nilai, ubah, galat, baris = 4, wajib = false }) {
	return /* @__PURE__ */ jsx(Kolom, {
		label,
		galat,
		children: (id, deskripsi) => /* @__PURE__ */ jsx("textarea", {
			className: "isian",
			id,
			value: nilai,
			onChange: (acara) => ubah(acara.target.value),
			rows: baris,
			required: wajib,
			"aria-invalid": !!galat,
			"aria-describedby": deskripsi
		})
	});
}
function Simpan({ sedang, children = "Simpan", penuh = false }) {
	return /* @__PURE__ */ jsx("button", {
		type: "submit",
		className: `tombol ${penuh ? "w-full justify-center" : ""}`,
		disabled: sedang,
		children: sedang ? "Menyimpan…" : children
	});
}
function StatusKonten({ status }) {
	const terbit = status === "terbit";
	return /* @__PURE__ */ jsxs("span", {
		className: "status-konten inline-flex items-center gap-1.5",
		"data-status": status,
		children: [/* @__PURE__ */ jsx("span", {
			"aria-hidden": "true",
			className: `h-1.5 w-1.5 rounded-full ${terbit ? "bg-current" : "bg-current opacity-80"}`
		}), terbit ? "Terbit" : "Draf"]
	});
}
export { Simpan as a, Kolom as i, IsianTeks as n, StatusKonten as o, Kembali as r, TataLetakPengelola as s, Isian as t };
