import { Head, Link, useForm } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";
import { t as Isian } from "./pengelola-BYe9jqMx.js";
import { jsx, jsxs } from "react/jsx-runtime";
// resources/js/halaman/pengelola/masuk.tsx
function Masuk() {
	const formulir = useForm({
		email: "",
		password: "",
		remember: false
	});
	function masuk(acara) {
		acara.preventDefault();
		formulir.post("/masuk", { onFinish: () => formulir.reset("password") });
	}
	return /* @__PURE__ */ jsxs("main", {
		className: "masuk flex min-h-screen items-center justify-center bg-[#f7f5f0] p-4 text-[#1b231e]",
		children: [/* @__PURE__ */ jsx(Head, {
			title: "Masuk | Pengelola Sanggar",
			children: /* @__PURE__ */ jsx("meta", {
				"head-key": "robots",
				name: "robots",
				content: "noindex, nofollow"
			})
		}), /* @__PURE__ */ jsxs("div", {
			className: "w-full max-w-md space-y-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "rounded-2xl border border-[#e4ddd0] bg-white p-6 shadow-xs sm:p-8",
				children: [
					/* @__PURE__ */ jsxs(Link, {
						href: "/",
						className: "inline-flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("img", {
							src: "/aset/tanda-sanggar.svg",
							alt: "",
							width: "40",
							height: "40",
							className: "h-10 w-10 rounded-xl"
						}), /* @__PURE__ */ jsxs("span", {
							className: "text-sm leading-tight font-semibold text-[#1b231e]",
							children: [
								"Sanggar Putra",
								/* @__PURE__ */ jsx("br", {}),
								/* @__PURE__ */ jsx("strong", {
									className: "font-bold",
									children: "Satria Laras"
								})
							]
						})]
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "mt-6 text-2xl font-bold tracking-tight text-[#1b231e]",
						children: "Masuk Pengelola"
					}),
					/* @__PURE__ */ jsxs("form", {
						onSubmit: masuk,
						className: "mt-6 space-y-4",
						children: [
							/* @__PURE__ */ jsx(Isian, {
								label: "Surel",
								type: "email",
								name: "email",
								autoComplete: "username",
								required: true,
								value: formulir.data.email,
								onChange: (acara) => formulir.setData("email", acara.target.value),
								galat: formulir.errors.email
							}),
							/* @__PURE__ */ jsx(Isian, {
								label: "Kata sandi",
								type: "password",
								name: "password",
								autoComplete: "current-password",
								required: true,
								value: formulir.data.password,
								onChange: (acara) => formulir.setData("password", acara.target.value),
								galat: formulir.errors.password
							}),
							/* @__PURE__ */ jsxs("label", {
								className: "ingat-akun",
								children: [/* @__PURE__ */ jsx("input", {
									type: "checkbox",
									checked: formulir.data.remember,
									onChange: (acara) => formulir.setData("remember", acara.target.checked)
								}), /* @__PURE__ */ jsx("span", {
									className: "text-sm font-medium text-[#1b231e]",
									children: "Ingat akun ini"
								})]
							}),
							/* @__PURE__ */ jsx("button", {
								className: "inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#9b462b] px-4 text-sm font-semibold text-white transition hover:bg-[#7d341f] disabled:opacity-60",
								type: "submit",
								disabled: formulir.processing,
								children: formulir.processing ? "Memeriksa…" : "Masuk"
							})
						]
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "text-center",
				children: /* @__PURE__ */ jsxs(Link, {
					href: "/",
					className: "inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#9b462b] hover:underline",
					children: [/* @__PURE__ */ jsx(ArrowLeft, {
						size: 16,
						"aria-hidden": "true"
					}), " Kembali ke situs"]
				})
			})]
		})]
	});
}
export { Masuk as default };
