import { Mail, MapPin, MessageCircle } from "lucide-react";
import { a as tajukKatalog } from "./halaman-statis-BhzmmSln.js";
import { c as TautanLuar, o as TataLetakPublik, r as JudulPublik, u as whatsapp } from "./publik-npj8OuzA.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/halaman/publik/kontak.tsx
function Kontak(properti) {
	const { sanggar } = properti;
	const tajuk = tajukKatalog.kontak;
	const peta = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sanggar.alamat)}`;
	const media = [
		[
			"Instagram",
			sanggar.instagram,
			sanggar.tautan_instagram
		],
		[
			"Twitter",
			sanggar.twitter,
			sanggar.tautan_twitter
		],
		[
			"Facebook",
			sanggar.facebook,
			sanggar.tautan_facebook
		]
	].filter(([, akun]) => akun);
	return /* @__PURE__ */ jsxs(TataLetakPublik, {
		...properti,
		children: [/* @__PURE__ */ jsx(JudulPublik, {
			judul: tajuk.judul,
			pengantar: tajuk.pengantar
		}), /* @__PURE__ */ jsx("div", {
			className: "wadah py-12 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr]",
				children: [/* @__PURE__ */ jsxs("section", {
					className: "rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6 sm:p-8",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "font-tajuk text-3xl font-medium text-[#202924]",
							children: "Narahubung Resmi"
						}),
						/* @__PURE__ */ jsxs("dl", {
							className: "mt-6 divide-y divide-[#ded3c4]",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center",
									children: [/* @__PURE__ */ jsx("dt", {
										className: "text-sm font-semibold text-[#4b554d]",
										children: "Narahubung"
									}), /* @__PURE__ */ jsx("dd", {
										className: "font-semibold text-[#202924]",
										children: sanggar.narahubung
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center",
									children: [/* @__PURE__ */ jsx("dt", {
										className: "text-sm font-semibold text-[#4b554d]",
										children: "WhatsApp"
									}), /* @__PURE__ */ jsx("dd", { children: /* @__PURE__ */ jsx(TautanLuar, {
										href: whatsapp(sanggar.nomor_whatsapp, `Halo ${sanggar.nama}, saya ingin berdiskusi mengenai program budaya atau kolaborasi bersama sanggar.`),
										children: sanggar.tampilan_whatsapp
									}) })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center",
									children: [/* @__PURE__ */ jsx("dt", {
										className: "text-sm font-semibold text-[#4b554d]",
										children: "Surel"
									}), /* @__PURE__ */ jsx("dd", { children: /* @__PURE__ */ jsxs("a", {
										className: "tautan-aksi break-all",
										href: `mailto:${sanggar.email}`,
										children: [/* @__PURE__ */ jsx(Mail, {
											size: 16,
											"aria-hidden": "true"
										}), sanggar.email]
									}) })]
								})
							]
						}),
						sanggar.keperluan.length > 0 && /* @__PURE__ */ jsxs("div", {
							className: "mt-6 border-t border-[#ded3c4] pt-6",
							children: [/* @__PURE__ */ jsx("h3", {
								className: "text-sm font-bold text-[#202924]",
								children: "Keperluan yang Dapat Dihubungi"
							}), /* @__PURE__ */ jsx("ul", {
								className: "mt-3 flex flex-wrap gap-2",
								children: sanggar.keperluan.map((item, i) => /* @__PURE__ */ jsx("li", {
									className: "rounded-lg border border-[#ded3c4] bg-[#f1e9da]/70 px-3 py-1.5 text-sm font-medium text-[#202924]",
									children: item
								}, i))
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-6 pt-2",
							children: /* @__PURE__ */ jsxs(TautanLuar, {
								href: whatsapp(sanggar.nomor_whatsapp, `Halo ${sanggar.nama}, saya ingin berdiskusi mengenai program budaya atau kolaborasi bersama sanggar.`),
								tombol: true,
								children: [/* @__PURE__ */ jsx(MessageCircle, {
									size: 17,
									"aria-hidden": "true"
								}), " Hubungi via WhatsApp"]
							})
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ jsxs("section", {
						className: "rounded-2xl bg-[#203830] p-6 text-[#fcf9f2] sm:p-8",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-[#f0c58f]",
								children: /* @__PURE__ */ jsx(MapPin, {
									size: 20,
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "font-tajuk mt-4 text-3xl font-medium text-[#fcf9f2]",
								children: "Alamat Sanggar"
							}),
							/* @__PURE__ */ jsx("address", {
								className: "mt-3 max-w-md text-base leading-relaxed text-[#dce3dc]",
								children: sanggar.alamat
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-6",
								children: /* @__PURE__ */ jsx(TautanLuar, {
									href: peta,
									tombol: true,
									children: "Buka Google Maps"
								})
							})
						]
					}), media.length > 0 && /* @__PURE__ */ jsxs("section", {
						className: "rounded-2xl border border-[#ded3c4] bg-[#fffdf8] p-6 sm:p-8",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-tajuk text-2xl font-medium text-[#202924]",
							children: "Media Sosial"
						}), /* @__PURE__ */ jsx("dl", {
							className: "mt-4 divide-y divide-[#ded3c4]",
							children: media.map(([nama, akun, tautan]) => /* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between gap-4 py-3",
								children: [/* @__PURE__ */ jsx("dt", {
									className: "text-sm font-semibold text-[#4b554d]",
									children: nama
								}), /* @__PURE__ */ jsx("dd", {
									className: "text-sm font-medium",
									children: tautan ? /* @__PURE__ */ jsx(TautanLuar, {
										href: tautan,
										children: akun
									}) : akun
								})]
							}, nama))
						})]
					})]
				})]
			})
		})]
	});
}
export { Kontak as default };
