import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { t as fetchPost } from "./posts-C7SclXub.js";

//#region src/routes/posts_.$postId.deep.tsx
var $$splitComponentImporter = () => import("./posts_._postId.deep-CF4M2v1e.js");
var $$splitErrorComponentImporter = () => import("./posts_._postId.deep-B87PyMg1.js");
var Route = createFileRoute("/posts_/$postId/deep")({
	loader: async ({ params: { postId } }) => fetchPost({ data: postId }),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});

//#endregion
export { Route as t };
