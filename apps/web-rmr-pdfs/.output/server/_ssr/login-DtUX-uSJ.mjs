import { o as __toESM } from "../_runtime.mjs";
import { B as require_react, z as require_jsx_runtime } from "../_libs/@base-ui/react+[...].mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as loginFn, f as Route$18, x as Button$1 } from "./router-Bx2yZgEC.mjs";
import { a as Input$1, i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-DVck6Fd2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-DtUX-uSJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Hashes a password using SHA-256.
* This implementation uses the Web Crypto API, which is available in modern browsers, Node.js, and Bun.
*
* @param password The plain text password to hash.
* @returns A promise that resolves to the hex-encoded SHA-256 hash.
*/
async function hashPassword(password) {
	const msgUint8 = new TextEncoder().encode(password);
	const hashBuffer = await crypto.subtle.digest("SHA-256", msgUint8);
	return Array.from(new Uint8Array(hashBuffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function LoginComponent() {
	const navigate = useNavigate();
	const search = Route$18.useSearch();
	const [error, setError] = (0, import_react.useState)("");
	const handleSubmit = async (e) => {
		e.preventDefault();
		const form = e.currentTarget;
		const username = form.username.value;
		const password = form.password.value;
		try {
			const hashedPassword = await hashPassword(password);
			await loginFn({ data: {
				username,
				password: hashedPassword
			} });
			const redirectTo = search.redirect ?? "/";
			if (redirectTo.startsWith("/download") || redirectTo.startsWith("/messprotokolle/blanko")) {
				window.location.assign(redirectTo);
				return;
			}
			await navigate({ to: redirectTo });
		} catch (err) {
			setError(err instanceof Error ? err.message : typeof err === "string" ? err : "Login fehlgeschlagen");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-screen w-full items-center justify-center bg-gray-50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "w-full max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-2xl text-center",
				children: "Login"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "username",
							className: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
							children: "Username"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input$1, {
							id: "username",
							type: "text",
							required: true
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "password",
							className: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
							children: "Password"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input$1, {
							id: "password",
							type: "password",
							required: true
						})]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-red-500 text-center",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
						type: "submit",
						className: "w-full",
						children: "Sign In"
					})
				]
			}) })]
		})
	});
}
//#endregion
export { LoginComponent as component };
