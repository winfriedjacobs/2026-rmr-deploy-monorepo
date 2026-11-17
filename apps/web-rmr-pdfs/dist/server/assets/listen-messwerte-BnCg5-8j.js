import { List } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as Card, n as CardContent, r as CardHeader, i as CardTitle } from "./card-B0Plo5uf.js";
import { a as SelectionDmsSdmDistanzAndRegionCard } from "./queue3-B0xkjKI3.js";
import { t as useDmsSdmMessprotokolleStore } from "./store-DkWy2bDm.js";

//#region src/listen-messwerte/components/ListenMesswerte.tsx
function ListenMesswerte() {
	const selectionState = useDmsSdmMessprotokolleStore();
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-6 p-6 bg-muted/20 min-h-[calc(100vh-4rem)] rounded-xl border",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-2xl font-bold mb-4",
				children: "Listen Messwerte als PDF"
			}),
			/* @__PURE__ */ jsx(SelectionDmsSdmDistanzAndRegionCard, {
				typ: selectionState.typ,
				region: selectionState.region,
				setTyp: selectionState.setTyp,
				setRegion: selectionState.setRegion
			}),
			/* @__PURE__ */ jsx("main", {
				className: "flex flex-col lg:flex-row gap-6",
				children: /* @__PURE__ */ jsxs(Card, {
					className: "shadow-md w-160 flex-none gap-0",
					children: [/* @__PURE__ */ jsx(CardHeader, {
						className: "py-4 border-b mb-4",
						children: /* @__PURE__ */ jsx(CardTitle, {
							className: "text-xl",
							children: "Messlisten Übersicht"
						})
					}), /* @__PURE__ */ jsxs(CardContent, {
						className: "pt-2 flex flex-col gap-4 font-narrow",
						children: [/* @__PURE__ */ jsx("p", { children: "Hier werden zukünftig die \"Liste Messwerte als PDF\" angezeigt." }), /* @__PURE__ */ jsxs("div", {
							className: "p-8 border-2 border-dashed rounded-lg flex items-center justify-center text-muted-foreground",
							children: [/* @__PURE__ */ jsx(List, { className: "mr-2 h-5 w-5" }), "Dummy-Content für Messlisten"]
						})]
					})]
				})
			})
		]
	});
}
//#endregion
//#region src/routes/listen-messwerte.tsx?tsr-split=component
var SplitComponent = ListenMesswerte;

//#endregion
export { SplitComponent as component };
