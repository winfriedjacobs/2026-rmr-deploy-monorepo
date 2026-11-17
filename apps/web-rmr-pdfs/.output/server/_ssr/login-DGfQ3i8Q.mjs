import { n as createServerFn } from "./ssr.mjs";
import { n as getUserFromRequest, r as setSessionCookie, t as clearSessionCookie } from "./sessions-CfCI6-vS.mjs";
import { t as createServerRpc } from "./createServerRpc-CC5qroY7.mjs";
import { t as yaml } from "../_libs/js-yaml.mjs";
import fs from "node:fs";
import path from "node:path";
//#region node_modules/.nitro/vite/services/ssr/assets/login-DGfQ3i8Q.js
var CREDENTIALS = [];
/**
* Loads users from the credentials.yml file.
* This function can use Nitro's storage if available, or fall back to direct file reading.
*/
async function loadUsers() {
	try {
		let content = null;
		try {
			const storage = typeof useStorage === "function" ? useStorage : void 0;
			if (storage) content = await storage("assets:credentials").getItem("credentials.yml");
		} catch (_e) {}
		if (!content) {
			const filePath = path.resolve(process.cwd(), "assets/credentials.yml");
			if (fs.existsSync(filePath)) content = fs.readFileSync(filePath, "utf8");
		}
		if (content) {
			CREDENTIALS = yaml.load(content).users || [];
			console.info(`Successfully loaded ${CREDENTIALS.length} credentials into CREDENTIALS variable.`);
		} else console.warn("Could not find credentials.yml in [Nitro storage] or filesystem.");
	} catch (error) {
		console.error("Error loading credentials.yml:", error);
	}
}
if (typeof window === "undefined") loadUsers().catch(console.error);
async function checkCredentials({ username, password }) {
	if (CREDENTIALS.length === 0) await loadUsers();
	const user = CREDENTIALS.find((u) => u.username === username && u.password === password);
	if (user) return {
		success: true,
		username: user.username
	};
	return { success: false };
}
var fetchUserFn_createServerFn_handler = createServerRpc({
	id: "93d55808db40eda17f443cf8d3a1ac42f2073d24211d4abf1d377fe345654664",
	name: "fetchUserFn",
	filename: "src/api/authenticate/login.ts"
}, (opts) => fetchUserFn.__executeServer(opts));
var fetchUserFn = createServerFn({ method: "GET" }).handler(fetchUserFn_createServerFn_handler, async () => {
	return getUserFromRequest();
});
var loginFn_createServerFn_handler = createServerRpc({
	id: "788da3f4833432b98f208be342aa22a4e83dce996a289f260d4b0fc1bf6e00fc",
	name: "loginFn",
	filename: "src/api/authenticate/login.ts"
}, (opts) => loginFn.__executeServer(opts));
var loginFn = createServerFn({ method: "POST" }).validator((data) => data).handler(loginFn_createServerFn_handler, async ({ data }) => {
	console.log("login data", data);
	const { username, password } = data;
	if ((await checkCredentials({
		username,
		password
	})).success) {
		const user = {
			id: `id-undefined`,
			username: data.username
		};
		setSessionCookie(user);
		return {
			success: true,
			user
		};
	}
	throw new Error("Invalid credentials");
});
var logoutFn_createServerFn_handler = createServerRpc({
	id: "acb3cd4c3bf1a565f41162dba7641c0e3b32102c069305ae7307c1980b792030",
	name: "logoutFn",
	filename: "src/api/authenticate/login.ts"
}, (opts) => logoutFn.__executeServer(opts));
var logoutFn = createServerFn({ method: "POST" }).handler(logoutFn_createServerFn_handler, async () => {
	clearSessionCookie();
	return { success: true };
});
//#endregion
export { fetchUserFn_createServerFn_handler, loginFn_createServerFn_handler, logoutFn_createServerFn_handler };
