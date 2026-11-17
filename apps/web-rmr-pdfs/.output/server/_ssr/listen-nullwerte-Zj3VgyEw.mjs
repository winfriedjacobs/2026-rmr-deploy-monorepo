import { z as require_jsx_runtime } from "../_libs/@base-ui/react+[...].mjs";
import { n as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./authMiddleware-gtUzO4SW.mjs";
import { t as convertDateToFormattedString } from "./formatDate-BOZit2zY.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { i as convertToStringOrEmptyString, w as createSsrRpc } from "./router-Bx2yZgEC.mjs";
import { n as Page, r as PageHeadline, t as Main } from "./PageHeadline-BRCViLJs.mjs";
import { d as SelectionDmsSdmDistanzAndRegion, f as SelectionDmsSdmDistanzAndRegionCard } from "./command-nc6eZhj9.mjs";
import { c as TableCell, d as TableHeader, f as TableRow, o as Table, s as TableBody, u as TableHead } from "./table-DyLdWUqc.mjs";
import { a as LoadingError, c as UserActionsCard, i as LoadingData, n as BasicDistanzstellenRange, o as SelectionCard, r as BasicMessstellenRange, s as UserActions, t as AuswahlErgebnisCard } from "./LoadingError-CizJP6Pp.mjs";
import { i as create, n as persist, r as subscribeWithSelector, t as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/listen-nullwerte-Zj3VgyEw.js
var import_jsx_runtime = require_jsx_runtime();
var fetchNullwerteMessstellenForRangeServerFn = createServerFn().middleware([authMiddleware]).validator((messstellenRangeWithRegion) => messstellenRangeWithRegion).handler(createSsrRpc("163936df83dc05646d028d80e6c52ecf36b15cbb24ff8a990b2f1bd3c2285814"));
var fetchNullwerteDistanzStellenForRangeServerFn = createServerFn().middleware([authMiddleware]).validator((distanzstellenRangeWithRegion) => distanzstellenRangeWithRegion).handler(createSsrRpc("1f526fc239af1610a1c2bf7d746a75abcfe8975264a8f39ff28d632bc9dcfb47"));
var fetchNullwerteMessstellenForRegionServerFn = createServerFn().middleware([authMiddleware]).validator((options) => options).handler(createSsrRpc("329cd5382fa773371a31a4d72f08614d11772de3afdaee087a6cd17f37929706"));
var fetchNullwerteDistanzstellenForRegionServerFn = createServerFn().middleware([authMiddleware]).validator((options) => options).handler(createSsrRpc("5c7b26d9c9096c5373acc6c83bf9e00f46e4994f655d4ef592aa646cb6982e1f"));
var nullwertMessstellenKeys = {
	messtyp: (nameQueryFn, messtyp) => [nameQueryFn, messtyp],
	messtyp_region: (nameQueryFn, messtyp, region) => [
		nameQueryFn,
		messtyp ?? "",
		"region",
		region ?? ""
	],
	messtyp_range: (nameQueryFn, messstellenRangeWithRegion) => [
		nameQueryFn,
		messstellenRangeWithRegion.messtyp,
		"region",
		messstellenRangeWithRegion.region,
		"range",
		messstellenRangeWithRegion.von,
		messstellenRangeWithRegion.bis
	]
};
var NullwertDistanzstellenRange = ({ region, von, bis, setVon, setBis }) => {
	const { data: distanzstellen, isFetching, isPending } = useQuery({
		queryKey: nullwertMessstellenKeys.messtyp_region("fetchNullwerteDistanzstellenForRegionServerFn", "Distanz", region),
		queryFn: () => fetchNullwerteDistanzstellenForRegionServerFn({ data: { region } })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BasicDistanzstellenRange, {
		von,
		bis,
		setVon,
		setBis,
		distanzstellen,
		isFetching,
		isPending
	});
};
var SelectedNullwerteDistanz = (distanzstellenRangeWithRegion) => {
	const { data, isPending, error } = useQuery({
		queryKey: nullwertMessstellenKeys.messtyp_range("fetchNullwerteDistanzStellenForRangeServerFn", distanzstellenRangeWithRegion),
		queryFn: () => fetchNullwerteDistanzStellenForRangeServerFn({ data: distanzstellenRangeWithRegion })
	});
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingData, {});
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingError, { message: error.message });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
		"Messstelle",
		"Messdatum",
		"km",
		"Bemerkungen"
	].map((title) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
		className: `font-bold ${title !== "Bemerkungen" ? "text-center" : ""}`,
		children: title
	}, title)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [data?.map((row, index) => {
		const datumValue = convertDateToFormattedString(row.Datum, "n/a", true);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-center",
				children: row.Messstelle
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-center",
				children: datumValue
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-center",
				children: convertToStringOrEmptyString(row.Kilometer)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "whitespace-normal wrap-break-words",
				children: row.Bemerkungen
			})
		] }, `${row.Messstelle}-${row.Datum || "xxx"}-${index}`);
	}), data?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
		colSpan: 4,
		className: "text-center",
		children: "Keine Daten gefunden"
	}) })] })] });
};
var useListenNullwerteStore = create()(subscribeWithSelector(persist((set, get) => ({
	messtyp: null,
	region: null,
	von: null,
	bis: null,
	fromDate: /* @__PURE__ */ new Date(),
	setMesstyp: (messtyp) => {
		set({
			messtyp,
			von: null,
			bis: null
		});
		return messtyp;
	},
	setRegion: (region) => {
		set({
			region,
			von: null,
			bis: null
		});
		return region;
	},
	setVon: (value) => {
		if (isBiggerThan(value, get().bis ?? null)) set({ bis: null });
		set({ von: value });
		return value;
	},
	setBis: (value) => {
		if (isSmallerThan(value, get().von ?? null)) set({ von: null });
		set({ bis: value });
		return value;
	},
	setFromDate: (fromDate) => {
		set({ fromDate });
		return fromDate;
	},
	resetAuswahl: () => {
		set({
			von: null,
			bis: null
		});
	},
	reset: () => set({
		messtyp: null,
		region: null,
		von: null,
		bis: null,
		fromDate: /* @__PURE__ */ new Date()
	})
}), {
	name: "select-dms-sdm-listen-nullwerte",
	storage: createJSONStorage(() => sessionStorage),
	onRehydrateStorage: () => (state) => {
		if (state?.fromDate) state.fromDate = new Date(state.fromDate);
	}
})));
function isBiggerThan(a, b) {
	if (a === null || b === null) return false;
	return a > b;
}
function isSmallerThan(a, b) {
	if (a === null || b === null) return false;
	return a < b;
}
var NullwertMessstellenRange = ({ messtyp, region, von, bis, setVon, setBis }) => {
	const { data: messstellen, isFetching, isPending } = useQuery({
		queryKey: nullwertMessstellenKeys.messtyp_region("fetchNullwerteMessstellenForRegionServerFn", messtyp, region),
		queryFn: () => fetchNullwerteMessstellenForRegionServerFn({ data: {
			messtyp,
			region
		} })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BasicMessstellenRange, {
		von,
		bis,
		setVon,
		setBis,
		messstellen,
		isFetching,
		isPending
	});
};
var SelectedNullwerteDmsOrSdm = (messstellenRangeWithRegion) => {
	const { data, isPending, error } = useQuery({
		queryKey: nullwertMessstellenKeys.messtyp_range("fetchNullwerteMessstellenForRangeServerFn", messstellenRangeWithRegion),
		queryFn: () => fetchNullwerteMessstellenForRangeServerFn({ data: messstellenRangeWithRegion })
	});
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingData, {});
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingError, { message: error.message });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
		"Messstelle",
		"Messdatum",
		"Mess-Anlass",
		"Bemerkungen"
	].map((title) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
		className: `font-bold ${["Messstelle", "Messdatum"].includes(title) ? "text-center" : ""}`,
		children: title
	}, title)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [data?.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: "text-center",
			children: row.Messstelle
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: "text-center",
			children: convertDateToFormattedString(row.Messdatum, "n/a", true)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: row["Mess-Anlass"] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: "whitespace-normal wrap-break-words",
			children: row.Bemerkungen
		})
	] }, `${row.Messstelle}-${row.Messdatum}-${index}`)), data?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
		colSpan: 4,
		className: "text-center",
		children: "Keine Daten gefunden"
	}) })] })] });
};
function ListenNullwerte() {
	const selectionState = useListenNullwerteStore();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeadline, { children: "Listen Nullwerte als PDF" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectionDmsSdmDistanzAndRegionCard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectionDmsSdmDistanzAndRegion, {
			messtyp: selectionState.messtyp,
			withDistanz: true,
			region: selectionState.region,
			setMesstyp: selectionState.setMesstyp,
			setRegion: selectionState.setRegion
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Main, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectionCard, {
				messtyp: selectionState.messtyp,
				children: selectionState.messtyp === "Distanz" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NullwertDistanzstellenRange, {
					messtyp: selectionState.messtyp,
					region: selectionState.region,
					von: selectionState.von,
					bis: selectionState.bis,
					setVon: selectionState.setVon,
					setBis: selectionState.setBis
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NullwertMessstellenRange, {
					messtyp: selectionState.messtyp,
					region: selectionState.region,
					von: selectionState.von,
					bis: selectionState.bis,
					setVon: selectionState.setVon,
					setBis: selectionState.setBis
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuswahlErgebnisCard, {
				messtyp: selectionState.messtyp,
				nullwerteOderProtokollwerte: "Nullwerte",
				children: selectionState.messtyp === "Distanz" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectedNullwerteDistanz, {
					messtyp: selectionState.messtyp,
					von: selectionState.von,
					bis: selectionState.bis,
					region: selectionState.region
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectedNullwerteDmsOrSdm, {
					messtyp: selectionState.messtyp,
					von: selectionState.von,
					bis: selectionState.bis,
					region: selectionState.region
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserActionsCard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserActions, {
				nullwerteOrMesswerte: "nullwerte",
				messtyp: selectionState.messtyp,
				region: selectionState.region,
				von: selectionState.von,
				bis: selectionState.bis,
				resetAuswahl: selectionState.resetAuswahl,
				reset: selectionState.reset,
				payloadType: "PayloadListeNullwerte"
			}) })
		] })
	] });
}
var SplitComponent = ListenNullwerte;
//#endregion
export { SplitComponent as component };
