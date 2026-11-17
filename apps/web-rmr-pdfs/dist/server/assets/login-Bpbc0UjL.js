import { useNavigate } from "@tanstack/react-router";
import * as React$1 from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as Button } from "./button-BMlBZOxl.js";
import { t as Card, n as CardContent, r as CardHeader, i as CardTitle } from "./card-B0Plo5uf.js";
import { t as Input } from "./input-C0W1e0P0.js";
import { t as useAuth } from "./use-auth-BueMXN89.js";

//#region src/routes/login.tsx?tsr-split=component
function LoginComponent() {
	const [username, setUsername] = React$1.useState("");
	const [password, setPassword] = React$1.useState("");
	const [error, setError] = React$1.useState(null);
	const login = useAuth((state) => state.login);
	const navigate = useNavigate();
	const handleSubmit = async (e) => {
		e.preventDefault();
		setError(null);
		if (await login(username, password)) navigate({ to: "/messprotokolle" });
		else setError("Invalid username or password");
	};
	return /* @__PURE__ */ jsx("div", {
		className: "flex h-screen w-full items-center justify-center bg-gray-50",
		children: /* @__PURE__ */ jsxs(Card, {
			className: "w-full max-w-md",
			children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, {
				className: "text-2xl text-center",
				children: "Login"
			}) }), /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "username",
							className: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
							children: "Username"
						}), /* @__PURE__ */ jsx(Input, {
							id: "username",
							type: "text",
							value: username,
							onChange: (e) => setUsername(e.target.value),
							required: true
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "password",
							className: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
							children: "Password"
						}), /* @__PURE__ */ jsx(Input, {
							id: "password",
							type: "password",
							value: password,
							onChange: (e) => setPassword(e.target.value),
							required: true
						})]
					}),
					error && /* @__PURE__ */ jsx("p", {
						className: "text-sm text-red-500 text-center",
						children: error
					}),
					/* @__PURE__ */ jsx(Button, {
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
