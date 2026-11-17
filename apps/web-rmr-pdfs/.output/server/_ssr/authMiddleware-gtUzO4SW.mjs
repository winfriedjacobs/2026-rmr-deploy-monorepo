import { t as createMiddleware } from "./ssr.mjs";
import { n as getUserFromRequest } from "./sessions-CfCI6-vS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/authMiddleware-gtUzO4SW.js
var authMiddleware = createMiddleware().server(async ({ next }) => {
	const user = getUserFromRequest();
	if (!user) throw new Error("Unauthorized");
	return next({ context: { user } });
});
//#endregion
export { authMiddleware as t };
