import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { n as createServerFn, o as useSession$1 } from "../server.js";
import { t as createServerRpc } from "./createServerRpc-8_EHENG0.js";

//#region src/utils/session.ts
async function getSession() {
	return useSession$1({
		password: "mypassword_must_be_at_least_32_characters_long",
		name: "rmr_session"
	});
}
//#endregion
//#region src/utils/auth.ts?tss-serverfn-split
var USERS = [];
async function loadUsers() {
	try {
		let content = null;
		try {
			const storage = globalThis.useStorage;
			if (typeof storage === "function") content = await storage("assets:credentials").getItem("credentials.yml");
		} catch (_e) {}
		if (!content) {
			const filePath = path.resolve(process.cwd(), "assets/credentials.yml");
			if (fs.existsSync(filePath)) content = fs.readFileSync(filePath, "utf8");
		}
		if (content) {
			USERS = yaml.load(content).users || [];
			console.info(`Successfully loaded ${USERS.length} users into USERS variable.`);
		} else console.warn("Could not find credentials.yml in Nitro storage or filesystem.");
	} catch (error) {
		console.error("Error loading credentials.yml:", error);
	}
}
if (typeof window === "undefined") loadUsers().catch(console.error);
var loginServerFn_createServerFn_handler = createServerRpc({
	id: "0d58af4ab9303b50ced253f641e69d95cf3423514e2b9e9b235f938de03b2312",
	name: "loginServerFn",
	filename: "src/utils/auth.ts"
}, (opts) => loginServerFn.__executeServer(opts));
var loginServerFn = createServerFn({ method: "POST" }).inputValidator((data) => data).handler(loginServerFn_createServerFn_handler, async ({ data }) => {
	const { username, password } = data;
	if (USERS.length === 0) await loadUsers();
	const user = USERS.find((u) => u.username === username && u.password === password);
	if (user) {
		await (await getSession()).update({ username: user.username });
		return {
			success: true,
			username: user.username
		};
	}
	return { success: false };
});
var logoutServerFn_createServerFn_handler = createServerRpc({
	id: "c9d3ae115d1c5a94546231ef34f28311e665e880d8773316bac5331f97df3d14",
	name: "logoutServerFn",
	filename: "src/utils/auth.ts"
}, (opts) => logoutServerFn.__executeServer(opts));
var logoutServerFn = createServerFn({ method: "POST" }).handler(logoutServerFn_createServerFn_handler, async () => {
	await (await getSession()).clear();
});
var getUserServerFn_createServerFn_handler = createServerRpc({
	id: "595209c58ffc968880bd795a03491c7bc6e49c6861105fb020e2df0bb8c5a6e0",
	name: "getUserServerFn",
	filename: "src/utils/auth.ts"
}, (opts) => getUserServerFn.__executeServer(opts));
var getUserServerFn = createServerFn({ method: "GET" }).handler(getUserServerFn_createServerFn_handler, async () => {
	const session = await getSession();
	return session.data.username ? { username: session.data.username } : null;
});

//#endregion
export { getUserServerFn_createServerFn_handler, loginServerFn_createServerFn_handler, logoutServerFn_createServerFn_handler };
