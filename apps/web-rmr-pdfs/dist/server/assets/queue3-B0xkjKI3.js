import { jsx, jsxs } from "react/jsx-runtime";
import { n as createServerFn } from "../server.js";
import { t as Button, n as cn } from "./button-BMlBZOxl.js";
import { t as Card, n as CardContent, i as CardTitle } from "./card-B0Plo5uf.js";
import { t as createSsrRpc } from "./createSsrRpc-CcJyb_3Y.js";
import { t as LIST_OF_REGIONS } from "./regions-DT5kjU6f.js";
import "@base-ui/react/merge-props";
import "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import dayjs from "dayjs";

//#region ../../packages/shared/src/common/constants/dmsOrSdm.ts
var DMS_SDM = ["DMS", "SDM"];
var DMS_SDM_DISTANZ = [...DMS_SDM, "Distanz"];
//#endregion
//#region src/components/ui/button-group.tsx
var buttonGroupVariants = cva("flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-lg [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1", {
	variants: { orientation: {
		horizontal: "*:data-slot:rounded-r-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-lg! [&>[data-slot]~[data-slot]]:rounded-l-none [&>[data-slot]~[data-slot]]:border-l-0",
		vertical: "flex-col *:data-slot:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-lg! [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0"
	} },
	defaultVariants: { orientation: "horizontal" }
});
function ButtonGroup({ className, orientation, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		role: "group",
		"data-slot": "button-group",
		"data-orientation": orientation,
		className: cn(buttonGroupVariants({ orientation }), className),
		...props
	});
}
//#endregion
//#region src/common/components/SelectionDmsSdmDistanzAndRegion.tsx
var SelectionDmsSdmDistanzAndRegion = ({ typ, region, setTyp, setRegion, withDistanz }) => {
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-row flex-wrap items-center gap-x-12 gap-y-4 text-[17px]",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex flex-row items-center gap-3",
			children: [/* @__PURE__ */ jsx("div", {
				className: "text-[17px] font-medium",
				children: "Typ"
			}), /* @__PURE__ */ jsx(ButtonGroup, {
				orientation: "horizontal",
				children: (withDistanz ? DMS_SDM_DISTANZ : DMS_SDM).map((currentTyp) => /* @__PURE__ */ jsx(Button, {
					variant: typ === currentTyp ? "default" : "outline",
					onClick: () => setTyp(currentTyp),
					className: "text-[17px]",
					children: currentTyp
				}, currentTyp))
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "flex flex-row items-center gap-3",
			children: [/* @__PURE__ */ jsx("div", {
				className: "text-[17px] font-medium",
				children: "Bereich"
			}), /* @__PURE__ */ jsx(ButtonGroup, {
				orientation: "horizontal",
				children: LIST_OF_REGIONS.map((r) => /* @__PURE__ */ jsx(Button, {
					variant: region === r ? "default" : "outline",
					onClick: () => setRegion(r),
					className: "text-[17px]",
					children: r
				}, r))
			})]
		})]
	});
};
//#endregion
//#region src/common/components/SelectionDmsSdmDistanzAndRegionCard.tsx
var SelectionDmsSdmDistanzAndRegionCard = ({ typ, region, setTyp, setRegion, withDistanz }) => {
	return /* @__PURE__ */ jsx(Card, {
		className: "shadow-md gap-1",
		children: /* @__PURE__ */ jsxs(CardContent, {
			className: "p-6 flex flex-row flex-wrap items-center gap-x-12 gap-y-4",
			children: [/* @__PURE__ */ jsx(CardTitle, {
				className: "text-xl",
				children: "Filter"
			}), /* @__PURE__ */ jsx(SelectionDmsSdmDistanzAndRegion, {
				typ,
				withDistanz,
				region,
				setTyp,
				setRegion
			})]
		})
	});
};
//#endregion
//#region ../../packages/shared/src/common/constants/paths.ts
var pathToPdfDocs = "./pdfs";
var pathToPdfMessprotokolle = `${pathToPdfDocs}/messprotokolle`;
var pathToPdfListenNullwerte = `${pathToPdfDocs}/listen-nullwerte`;
`${pathToPdfDocs}`;
//#endregion
//#region ../../packages/shared/src/common/paths/pdfPaths.ts
var TEMPLATE_FOR_FILENAME = "YYYY-MM-DDTHH.mm.ss";
function joinPaths(...parts) {
	return parts.join("/").replace(/\/+/g, "/");
}
var createKeyForMessprotokoll = (dmsOrSdm, messung) => {
	const [messstelle, messdatumUhrzeitForFilenameOriginal] = messung;
	return `${dmsOrSdm}_${messstelle}_${dayjs(messdatumUhrzeitForFilenameOriginal).format(TEMPLATE_FOR_FILENAME)}`;
};
var createKeyForListenNullwerte = (messstellenRange) => {
	const { typ, von, bis } = messstellenRange;
	return `nullwerte-${typ}-${von}-${bis}`;
};
var createFilenameForMessprotokoll = (dmsOrSdm, messung) => {
	return `${createKeyForMessprotokoll(dmsOrSdm, messung)}.pdf`;
};
var createFilenameForListenNullwerte = (messstellenRange) => {
	return `${createKeyForListenNullwerte(messstellenRange)}.pdf`;
};
function makePathAndPathFilenameForMessprotokoll(dmsOrSdm, messung) {
	const [messstelle, _messdatumUhrzeit] = messung;
	const filename = createFilenameForMessprotokoll(dmsOrSdm, messung);
	const path = joinPaths(pathToPdfMessprotokolle, dmsOrSdm.toLowerCase(), `${messstelle}`);
	return {
		path,
		filename,
		pathFilename: joinPaths(path, filename)
	};
}
function makePathAndPathFilenameForListenNullwerte(messstellenRange) {
	const { typ } = messstellenRange;
	const outputPath = joinPaths(pathToPdfListenNullwerte, typ.toLowerCase());
	const filename = createFilenameForListenNullwerte(messstellenRange);
	return {
		path: outputPath,
		filename,
		pathFilename: joinPaths(outputPath, filename)
	};
}
//#endregion
//#region src/api/queue3.ts
var addJobToQueue3ServerFn = createServerFn({ method: "POST" }).inputValidator((payload) => payload).handler(createSsrRpc("5e91c370ad541afaeea2a416fb1cbbdb8b9075de27efb64e0244bb8d4f5b1ef6"));

//#endregion
export { addJobToQueue3ServerFn as t, createKeyForMessprotokoll as n, makePathAndPathFilenameForListenNullwerte as r, makePathAndPathFilenameForMessprotokoll as i, SelectionDmsSdmDistanzAndRegionCard as a };
