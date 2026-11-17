import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { n as createServerFn } from "../server.js";
import { t as createSsrRpc } from "./createSsrRpc-CcJyb_3Y.js";

//#region src/routes/deferred.tsx
var $$splitComponentImporter = () => import("./deferred-ByBExw4_.js");
var personServerFn = createServerFn({ method: "GET" }).inputValidator((d) => d).handler(createSsrRpc("f76e8f8721c12c8547a3ced6a10916f5b5076c1a10dcbeaa607360ce419d0a48"));
var slowServerFn = createServerFn({ method: "GET" }).inputValidator((d) => d).handler(createSsrRpc("fc3988c64f434639dfd4eab3f926b87ee39cc0c14f65b4d0e852c7fd73279a3b"));
var Route = createFileRoute("/deferred")({
	loader: async () => {
		return {
			deferredStuff: new Promise((r) => setTimeout(() => r("Hello deferred!"), 2e3)),
			deferredPerson: slowServerFn({ data: "Tanner Linsley" }),
			person: await personServerFn({ data: "John Doe" })
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});

//#endregion
export { Route as t };
