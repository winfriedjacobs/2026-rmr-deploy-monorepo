import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";

//#region src/routes/users.$userId.tsx
var $$splitNotFoundComponentImporter = () => import("./users._userId-DKpovWjC.js");
var $$splitComponentImporter = () => import("./users._userId-CtboMUig.js");
var $$splitErrorComponentImporter = () => import("./users._userId-B-9sYFU6.js");
var Route = createFileRoute("/users/$userId")({
	loader: async ({ params: { userId } }) => {
		try {
			const res = await fetch(`/api/users/${userId}`);
			if (!res.ok) throw new Error("Unexpected status code");
			return await res.json();
		} catch {
			throw new Error("Failed to fetch user");
		}
	},
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});

//#endregion
export { Route as t };
