import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { create } from "zustand";
import { n as createServerFn } from "../server.js";
import { t as createSsrRpc } from "./createSsrRpc-CcJyb_3Y.js";

//#region src/utils/auth.ts
var USERS = [];
/**
* Loads users from the credentials.yml file.
* This function can use Nitro's storage if available, or fall back to direct file reading.
*/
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
var loginServerFn = createServerFn({ method: "POST" }).inputValidator((data) => data).handler(createSsrRpc("0d58af4ab9303b50ced253f641e69d95cf3423514e2b9e9b235f938de03b2312"));
var logoutServerFn = createServerFn({ method: "POST" }).handler(createSsrRpc("c9d3ae115d1c5a94546231ef34f28311e665e880d8773316bac5331f97df3d14"));
var getUserServerFn = createServerFn({ method: "GET" }).handler(createSsrRpc("595209c58ffc968880bd795a03491c7bc6e49c6861105fb020e2df0bb8c5a6e0"));
//#endregion
//#region src/hooks/use-auth.ts
var useAuth = create((set) => ({
	isAuthenticated: false,
	username: null,
	login: async (username, password) => {
		const result = await loginServerFn({ data: {
			username,
			password
		} });
		if (result.success) {
			set({
				isAuthenticated: true,
				username: result.username
			});
			return true;
		}
		return false;
	},
	logout: async () => {
		await logoutServerFn();
		set({
			isAuthenticated: false,
			username: null
		});
	},
	setUser: (username) => set({
		isAuthenticated: !!username,
		username
	})
}));

//#endregion
export { getUserServerFn as n, useAuth as t };
