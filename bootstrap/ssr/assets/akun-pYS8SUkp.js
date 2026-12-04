import { useForm, usePage } from "@inertiajs/react";
import { a as Simpan, s as TataLetakPengelola, t as Isian } from "./pengelola-BYe9jqMx.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/halaman/pengelola/akun.tsx
function Akun() {
	const { props } = usePage();
	const formulir = useForm({
		current_password: "",
		password: "",
		password_confirmation: ""
	});
	function simpan(acara) {
		acara.preventDefault();
		formulir.put("/pengelola/akun", { onSuccess: () => formulir.reset() });
	}
	return /* @__PURE__ */ jsx(TataLetakPengelola, {
		judul: "Akun",
		children: /* @__PURE__ */ jsxs("div", {
			className: "space-y-8",
			children: [props.pengelola && /* @__PURE__ */ jsxs("section", {
				className: "grid grid-cols-1 gap-4 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8",
				children: [/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h2", {
					className: "text-base font-bold",
					children: "Profil Pengelola"
				}) }), /* @__PURE__ */ jsx("div", {
					className: "panel-kartu rounded-xl border p-5 sm:p-6",
					children: /* @__PURE__ */ jsxs("dl", {
						className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
							className: "panel-teks-muda text-xs font-semibold",
							children: "Nama"
						}), /* @__PURE__ */ jsx("dd", {
							className: "mt-1 text-sm font-semibold",
							children: props.pengelola.nama
						})] }), props.pengelola.email && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
							className: "panel-teks-muda text-xs font-semibold",
							children: "Surel"
						}), /* @__PURE__ */ jsx("dd", {
							className: "mt-1 text-sm font-semibold break-all",
							children: props.pengelola.email
						})] })]
					})
				})]
			}), /* @__PURE__ */ jsxs("section", {
				className: "panel-batas grid grid-cols-1 gap-4 border-t pt-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8",
				children: [/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h2", {
					className: "text-base font-bold",
					children: "Ubah Kata Sandi"
				}) }), /* @__PURE__ */ jsx("form", {
					className: "panel-kartu space-y-4 rounded-xl border p-5 sm:p-6",
					onSubmit: simpan,
					children: /* @__PURE__ */ jsxs("div", {
						className: "max-w-md space-y-4",
						children: [
							/* @__PURE__ */ jsx(Isian, {
								label: "Kata sandi saat ini",
								type: "password",
								autoComplete: "current-password",
								required: true,
								value: formulir.data.current_password,
								onChange: (acara) => formulir.setData("current_password", acara.target.value),
								galat: formulir.errors.current_password
							}),
							/* @__PURE__ */ jsx(Isian, {
								label: "Kata sandi baru",
								type: "password",
								autoComplete: "new-password",
								minLength: 12,
								maxLength: 72,
								required: true,
								value: formulir.data.password,
								onChange: (acara) => formulir.setData("password", acara.target.value),
								galat: formulir.errors.password
							}),
							/* @__PURE__ */ jsx(Isian, {
								label: "Ulangi kata sandi baru",
								type: "password",
								autoComplete: "new-password",
								required: true,
								value: formulir.data.password_confirmation,
								onChange: (acara) => formulir.setData("password_confirmation", acara.target.value)
							}),
							/* @__PURE__ */ jsx("div", {
								className: "pt-1",
								children: /* @__PURE__ */ jsx(Simpan, {
									sedang: formulir.processing,
									children: "Perbarui kata sandi"
								})
							})
						]
					})
				})]
			})]
		})
	});
}
export { Akun as default };
