import { Link } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";
import { o as TataLetakPublik, r as JudulPublik } from "./publik-npj8OuzA.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/halaman/publik/wawasan.tsx
function Wawasan({ artikel, ...properti }) {
	return /* @__PURE__ */ jsx(TataLetakPublik, {
		...properti,
		children: /* @__PURE__ */ jsxs("article", { children: [/* @__PURE__ */ jsx(JudulPublik, {
			judul: artikel.judul,
			pengantar: artikel.ringkasan
		}), /* @__PURE__ */ jsx("div", {
			className: "wadah py-12 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "max-w-3xl",
				children: [
					artikel.kategori && /* @__PURE__ */ jsx("p", {
						className: "mb-4 text-sm font-semibold text-[#9b462b]",
						children: artikel.kategori
					}),
					/* @__PURE__ */ jsx("div", {
						className: "space-y-5 text-base leading-[1.8] text-[#202924] sm:text-lg",
						children: artikel.isi?.split(/\n\s*\n/).map((paragraf, i) => /* @__PURE__ */ jsx("p", { children: paragraf }, i))
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-10 border-t border-[#ded3c4] pt-6",
						children: /* @__PURE__ */ jsxs(Link, {
							href: "/wawasan",
							className: "tautan-aksi",
							children: [/* @__PURE__ */ jsx(ArrowLeft, {
								size: 17,
								"aria-hidden": "true"
							}), " Kembali ke Wawasan"]
						})
					})
				]
			})
		})] })
	});
}
export { Wawasan as default };
