import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { t as fetchMessungenServerFn } from "./protokollMessungen-DglOdoCg.js";

//#region src/routes/users.tsx
var $$splitComponentImporter = () => import("./users-IuyltW1P.js");
var Route = createFileRoute("/users")({
	loader: async () => fetchMessungenServerFn(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});

//#endregion
export { Route as t };
