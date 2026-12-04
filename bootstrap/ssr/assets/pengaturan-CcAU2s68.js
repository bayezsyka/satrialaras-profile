import { useForm } from "@inertiajs/react";
import { a as Simpan, n as IsianTeks, s as TataLetakPengelola, t as Isian } from "./pengelola-BYe9jqMx.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/halaman/pengelola/pengaturan.tsx
function Pengaturan({ informasi }) {
	const formulir = useForm({
		...informasi,
		keperluan: informasi.keperluan.join("\n")
	});
	const { data, errors, setData } = formulir;
	function isian(kolom, label, wajib = false, tipe = "text") {
		return /* @__PURE__ */ jsx(Isian, {
			label,
			type: tipe,
			value: data[kolom] ?? "",
			galat: errors[kolom],
			required: wajib,
			onChange: (acara) => setData(kolom, acara.target.value)
		});
	}
	function simpan(acara) {
		acara.preventDefault();
		formulir.put("/pengelola/pengaturan", { preserveScroll: true });
	}
	return /* @__PURE__ */ jsx(TataLetakPengelola, {
		judul: "Kontak & Sanggar",
		children: /* @__PURE__ */ jsxs("form", {
			className: "space-y-8",
			onSubmit: simpan,
			children: [
				/* @__PURE__ */ jsxs("section", {
					className: "grid grid-cols-1 gap-4 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8",
					children: [/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h2", {
						className: "text-base font-bold",
						children: "Identitas & Alamat"
					}) }), /* @__PURE__ */ jsxs("div", {
						className: "panel-kartu space-y-4 rounded-xl border p-5 sm:p-6",
						children: [
							isian("semboyan", "Semboyan", true),
							/* @__PURE__ */ jsx(IsianTeks, {
								label: "Alamat lengkap",
								nilai: data.alamat,
								galat: errors.alamat,
								wajib: true,
								ubah: (nilai) => setData("alamat", nilai),
								baris: 2
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "formulir-ganda",
								children: [
									isian("desa", "Desa", true),
									isian("kecamatan", "Kecamatan", true),
									isian("kabupaten", "Kabupaten", true)
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ jsxs("section", {
					className: "panel-batas grid grid-cols-1 gap-4 border-t pt-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8",
					children: [/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h2", {
						className: "text-base font-bold",
						children: "Narahubung & WhatsApp"
					}) }), /* @__PURE__ */ jsxs("div", {
						className: "panel-kartu space-y-4 rounded-xl border p-5 sm:p-6",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "formulir-ganda",
							children: [
								isian("narahubung", "Nama narahubung", true),
								isian("email", "Surel", true, "email"),
								isian("nomor_whatsapp", "Nomor WhatsApp (kode negara)", true, "tel"),
								isian("tampilan_whatsapp", "Nomor WhatsApp yang ditampilkan", true, "tel")
							]
						}), /* @__PURE__ */ jsx(IsianTeks, {
							label: "Keperluan kontak (satu per baris)",
							nilai: data.keperluan,
							galat: errors.keperluan,
							ubah: (nilai) => setData("keperluan", nilai)
						})]
					})]
				}),
				/* @__PURE__ */ jsxs("section", {
					className: "panel-batas grid grid-cols-1 gap-4 border-t pt-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8",
					children: [/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h2", {
						className: "text-base font-bold",
						children: "Media Sosial"
					}) }), /* @__PURE__ */ jsx("div", {
						className: "panel-kartu space-y-4 rounded-xl border p-5 sm:p-6",
						children: /* @__PURE__ */ jsxs("div", {
							className: "formulir-ganda",
							children: [
								isian("instagram", "Nama akun Instagram"),
								isian("tautan_instagram", "Tautan Instagram", false, "url"),
								isian("twitter", "Nama akun Twitter"),
								isian("tautan_twitter", "Tautan Twitter", false, "url"),
								isian("facebook", "Nama akun Facebook"),
								isian("tautan_facebook", "Tautan Facebook", false, "url")
							]
						})
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "panel-batas flex justify-end border-t pt-6",
					children: /* @__PURE__ */ jsx(Simpan, { sedang: formulir.processing })
				})
			]
		})
	});
}
export { Pengaturan as default };
