import { o as __toESM } from "../_runtime.mjs";
import { a as getRequestHeader, s as setResponseHeader } from "./ssr.mjs";
import { t as require_cookie } from "../_libs/cookie.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sessions-CfCI6-vS.js
var import_cookie = /* @__PURE__ */ __toESM(require_cookie());
var COOKIE_NAME = "dms_sdm_auth_session";
function setSessionCookie(user) {
	const payload = JSON.stringify({
		user,
		exp: Date.now() + 864e5
	});
	const token = Buffer.from(payload).toString("base64");
	const cookieValue = import_cookie.serialize(COOKIE_NAME, token, {
		httpOnly: true,
		secure: true,
		sameSite: "strict",
		path: "/",
		maxAge: 7200
	});
	setResponseHeader("Set-Cookie", cookieValue);
}
function clearSessionCookie() {
	const cookieValue = import_cookie.serialize(COOKIE_NAME, "", {
		httpOnly: true,
		path: "/",
		maxAge: 0
	});
	setResponseHeader("Set-Cookie", cookieValue);
}
function getUserFromRequest() {
	const cookieHeader = getRequestHeader("cookie");
	if (!cookieHeader) return null;
	const token = import_cookie.parse(cookieHeader)[COOKIE_NAME];
	if (!token) return null;
	try {
		const payload = JSON.parse(Buffer.from(token, "base64").toString("utf-8"));
		if (payload.exp < Date.now()) return null;
		return payload.user;
	} catch {
		return null;
	}
}
//#endregion
export { getUserFromRequest as n, setSessionCookie as r, clearSessionCookie as t };
