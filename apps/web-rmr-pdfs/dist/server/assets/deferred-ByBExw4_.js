import { Await } from "@tanstack/react-router";
import { Suspense, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as Route } from "./deferred-HW7Tyq9c.js";

//#region src/routes/deferred.tsx?tsr-split=component
function Deferred() {
	const [count, setCount] = useState(0);
	const { deferredStuff, deferredPerson, person } = Route.useLoaderData();
	return /* @__PURE__ */ jsxs("div", {
		className: "p-2",
		children: [
			/* @__PURE__ */ jsxs("div", {
				"data-testid": "regular-person",
				children: [
					person.name,
					" - ",
					person.randomNumber
				]
			}),
			/* @__PURE__ */ jsx(Suspense, {
				fallback: /* @__PURE__ */ jsx("div", { children: "Loading person..." }),
				children: /* @__PURE__ */ jsx(Await, {
					promise: deferredPerson,
					children: (data) => /* @__PURE__ */ jsxs("div", {
						"data-testid": "deferred-person",
						children: [
							data.name,
							" - ",
							data.randomNumber
						]
					})
				})
			}),
			/* @__PURE__ */ jsx(Suspense, {
				fallback: /* @__PURE__ */ jsx("div", { children: "Loading stuff..." }),
				children: /* @__PURE__ */ jsx(Await, {
					promise: deferredStuff,
					children: (data) => /* @__PURE__ */ jsx("h3", {
						"data-testid": "deferred-stuff",
						children: data
					})
				})
			}),
			/* @__PURE__ */ jsxs("div", { children: ["Count: ", count] }),
			/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => setCount(count + 1),
				children: "Increment"
			}) })
		]
	});
}

//#endregion
export { Deferred as component };
