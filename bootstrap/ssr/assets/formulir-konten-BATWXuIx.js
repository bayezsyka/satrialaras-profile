import { router, useForm } from "@inertiajs/react";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { a as Simpan, i as Kolom, n as IsianTeks, r as Kembali, s as TataLetakPengelola, t as Isian } from "./pengelola-BYe9jqMx.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// resources/js/halaman/pengelola/formulir-konten.tsx
function FormulirKonten({ jenis, judul, konten, kategori }) {
	const alamat = `/pengelola/${jenis}`;
	const formulir = useForm({
		judul: konten?.judul ?? "",
		kategori: konten?.kategori ?? "",
		ringkasan: konten?.ringkasan ?? "",
		isi: konten?.isi ?? "",
		tanggal: konten?.tanggal ?? "",
		lokasi: konten?.lokasi ?? "",
		format: konten?.format ?? "",
		lakon: konten?.lakon ?? "",
		cocok_untuk: konten?.cocok_untuk?.join("\n") ?? "",
		keunggulan: konten?.keunggulan?.join("\n") ?? "",
		kebutuhan: konten?.kebutuhan?.join("\n") ?? "",
		ajakan: konten?.ajakan ?? "",
		berkas: null,
		teks_alternatif: konten?.teks_alternatif ?? "",
		tautan: konten?.tautan ?? "",
		status: konten?.status ?? "draf",
		urutan: konten?.urutan.toString() ?? "0"
	});
	const { data, errors, setData } = formulir;
	const terbit = data.status === "terbit";
	const [hapus, aturHapus] = useState(false);
	const halaman = konten ? `Ubah ${judul}` : `Tambah ${judul}`;
	function simpan(acara) {
		acara.preventDefault();
		if (konten && jenis === "galeri") {
			formulir.transform((isian) => ({
				...isian,
				_method: "PUT"
			}));
			formulir.post(`${alamat}/${konten.id}`, { forceFormData: true });
		} else if (konten) formulir.put(`${alamat}/${konten.id}`);
		else formulir.post(alamat, { forceFormData: jenis === "galeri" });
	}
	function hapusKonten() {
		if (!konten || !window.confirm(`Hapus “${konten.judul}”?`)) return;
		router.delete(`${alamat}/${konten.id}`, {
			onStart: () => aturHapus(true),
			onFinish: () => aturHapus(false)
		});
	}
	function isian(kolom, label, wajib = false) {
		return /* @__PURE__ */ jsx(Isian, {
			label,
			value: data[kolom],
			galat: errors[kolom],
			required: wajib,
			type: kolom === "tautan" ? "url" : "text",
			list: kolom === "kategori" ? "kategori-konten" : void 0,
			onChange: (acara) => setData(kolom, acara.target.value)
		});
	}
	function teks(kolom, label, wajib = false, baris = 4) {
		return /* @__PURE__ */ jsx(IsianTeks, {
			label,
			nilai: data[kolom],
			galat: errors[kolom],
			wajib,
			baris,
			ubah: (nilai) => setData(kolom, nilai)
		});
	}
	return /* @__PURE__ */ jsx(TataLetakPengelola, {
		judul: halaman,
		aksi: /* @__PURE__ */ jsx(Kembali, {
			href: alamat,
			children: judul
		}),
		children: /* @__PURE__ */ jsxs("form", {
			onSubmit: simpan,
			className: "grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "panel-kartu space-y-5 rounded-xl border p-5 sm:p-6",
				children: [
					isian("judul", "Judul", true),
					jenis !== "program" && /* @__PURE__ */ jsxs(Fragment, { children: [isian("kategori", "Kategori"), /* @__PURE__ */ jsx("datalist", {
						id: "kategori-konten",
						children: kategori.map((item) => /* @__PURE__ */ jsx("option", { value: item }, item))
					})] }),
					teks("ringkasan", jenis === "galeri" ? "Keterangan foto" : "Ringkasan", jenis === "wawasan" && terbit),
					jenis === "program" && /* @__PURE__ */ jsxs(Fragment, { children: [teks("isi", "Deskripsi program", terbit, 5), /* @__PURE__ */ jsxs("div", {
						className: "formulir-ganda",
						children: [
							teks("cocok_untuk", "Cocok untuk (satu per baris)"),
							teks("keunggulan", "Keunggulan (satu per baris)"),
							teks("kebutuhan", "Kebutuhan umum (satu per baris)"),
							isian("ajakan", "Teks ajakan diskusi WhatsApp")
						]
					})] }),
					jenis === "jadwal" && /* @__PURE__ */ jsxs("div", {
						className: "formulir-ganda",
						children: [
							/* @__PURE__ */ jsx(Isian, {
								label: "Tanggal",
								type: "date",
								min: "1900-01-01",
								max: "2099-12-31",
								required: terbit,
								value: data.tanggal,
								galat: errors.tanggal,
								onChange: (acara) => setData("tanggal", acara.target.value)
							}),
							isian("lokasi", "Lokasi", terbit),
							isian("format", "Format pementasan"),
							isian("lakon", "Lakon")
						]
					}),
					jenis === "galeri" && /* @__PURE__ */ jsxs(Fragment, { children: [
						konten?.foto && /* @__PURE__ */ jsx("div", {
							className: "panel-batas overflow-hidden rounded-lg border p-2",
							children: /* @__PURE__ */ jsx("img", {
								src: konten.foto,
								alt: konten.teks_alternatif || konten.judul,
								className: "foto-kelola rounded-md"
							})
						}),
						/* @__PURE__ */ jsx(Isian, {
							label: konten?.foto ? "Ganti foto (JPG, PNG, WebP)" : "Foto (JPG, PNG, WebP)",
							type: "file",
							required: terbit && !konten?.foto,
							accept: "image/jpeg,image/png,image/webp",
							galat: errors.berkas,
							onChange: (acara) => setData("berkas", acara.target.files?.[0] ?? null)
						}),
						formulir.progress && /* @__PURE__ */ jsx("progress", {
							"aria-label": "Progres unggah",
							value: formulir.progress.percentage ?? 0,
							max: "100",
							className: "w-full"
						}),
						isian("teks_alternatif", "Teks alternatif foto")
					] }),
					jenis === "video" && isian("tautan", "Tautan video (HTTPS)", terbit),
					jenis === "wawasan" && teks("isi", "Isi lengkap tulisan", false, 14)
				]
			}), /* @__PURE__ */ jsxs("aside", {
				className: "panel-kartu space-y-5 rounded-xl border p-5 lg:sticky lg:top-6",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "panel-batas border-b pb-3 text-sm font-bold",
						children: "Publikasi"
					}),
					/* @__PURE__ */ jsx(Kolom, {
						label: "Status publikasi",
						galat: errors.status,
						children: (id, deskripsi) => /* @__PURE__ */ jsxs("select", {
							className: "isian",
							id,
							value: data.status,
							"aria-describedby": deskripsi,
							onChange: (acara) => setData("status", acara.target.value === "terbit" ? "terbit" : "draf"),
							children: [/* @__PURE__ */ jsx("option", {
								value: "draf",
								children: "Simpan sebagai draf"
							}), /* @__PURE__ */ jsx("option", {
								value: "terbit",
								children: "Terbitkan di situs"
							})]
						})
					}),
					jenis !== "jadwal" && /* @__PURE__ */ jsx(Isian, {
						label: "Urutan tampil (0 paling awal)",
						type: "number",
						min: 0,
						max: 1e4,
						required: true,
						value: data.urutan,
						galat: errors.urutan,
						onChange: (acara) => setData("urutan", acara.target.value)
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "panel-batas flex flex-col gap-2.5 border-t pt-4",
						children: [/* @__PURE__ */ jsx(Simpan, {
							sedang: formulir.processing,
							penuh: true,
							children: terbit ? "Simpan dan terbitkan" : "Simpan draf"
						}), konten && /* @__PURE__ */ jsxs("button", {
							className: "tombol-hapus w-full justify-center",
							type: "button",
							onClick: hapusKonten,
							disabled: hapus || formulir.processing,
							children: [
								/* @__PURE__ */ jsx(Trash2, {
									size: 15,
									"aria-hidden": "true"
								}),
								" ",
								hapus ? "Menghapus…" : "Hapus konten"
							]
						})]
					})
				]
			})]
		})
	});
}
export { FormulirKonten as default };
