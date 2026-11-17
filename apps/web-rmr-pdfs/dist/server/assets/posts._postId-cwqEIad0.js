import { createFileRoute, lazyRouteComponent } from "@tanstack/react-router";
import { t as fetchPost } from "./posts-C7SclXub.js";

//#region src/routes/posts.$postId.tsx
var $$splitNotFoundComponentImporter = () => import("./posts._postId-DyzeaElz.js");
var $$splitComponentImporter = () => import("./posts._postId-C-GzElBQ.js");
var $$splitErrorComponentImporter = () => import("./posts._postId-BsvJafO3.js");
var Route = createFileRoute("/posts/$postId")({
	loader: ({ params: { postId } }) => fetchPost({ data: postId }),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});

//#endregion
export { Route as t };
