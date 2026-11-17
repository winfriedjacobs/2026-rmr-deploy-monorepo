import { o as __toESM } from "../_runtime.mjs";
import { B as require_react, z as require_jsx_runtime } from "../_libs/@base-ui/react+[...].mjs";
import { a as createKeyForMessprotokoll, n as PATH_PREFIX_MESSPROTOKOLLE_BLANKO, u as toLocalISOStringWithOffset } from "./pdfPaths-Caaon_X0.mjs";
import { t as require_lodash } from "../_libs/lodash.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { c as LoaderCircle, d as FileText, f as Download, g as Check, i as Trash, r as TriangleAlert, t as X } from "../_libs/lucide-react.mjs";
import { C as cn, a as createFileName, b as fetchProtokolleMessstellenForRegionServerFn, n as convertTimestampToLocalForUI, x as Button$1, y as fetchMessungenServerFn } from "./router-Bx2yZgEC.mjs";
import { i as Separator$1, n as Page, r as PageHeadline, t as Main } from "./PageHeadline-BRCViLJs.mjs";
import { a as Input$1, i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-DVck6Fd2.mjs";
import { _ as makeDownloadUrlForMessprotokoll, a as CommandItem, b as stringFilterForNumbers, d as SelectionDmsSdmDistanzAndRegion, f as SelectionDmsSdmDistanzAndRegionCard, i as CommandInput, m as downloadFile, n as CommandEmpty, o as CommandList, p as addJobToQueue3ServerFn, r as CommandGroup, t as Command$1, v as showFile, y as stringFilter } from "./command-nc6eZhj9.mjs";
import { t as protokollMessstellenKeys } from "./queryKeys-CkSkxfhI.mjs";
import { i as create, n as persist, r as subscribeWithSelector, t as createJSONStorage } from "../_libs/zustand.mjs";
import { t as Badge } from "./badge-BW5A1-S1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/messprotokolle-D-bTbGlX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lodash = /* @__PURE__ */ __toESM(require_lodash());
var DownloadPdfButton = ({ url, pdfIsCreated, downloadFilename }) => {
	const disabled = !pdfIsCreated;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
		title: disabled ? "" : "Pdf-Dokument herunterladen",
		disabled,
		variant: "outline",
		size: "icon-sm",
		className: disabled ? "cursor-default pointer-events-auto" : "",
		nativeButton: false,
		render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: url,
			download: downloadFilename,
			rel: "noreferrer"
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { color: pdfIsCreated ? void 0 : "lightgray" })
	});
};
function Loading() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "ml-2 mr-2 h-4 w-4 animate-spin" });
}
var ShowPdfButton = ({ url, pdfIsCreated, pdfCreationFailed }) => {
	const disabled = !pdfIsCreated;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
		title: pdfCreationFailed ? "Pdf-Dokument wurde nicht erstellt" : pdfIsCreated ? "Pdf-Dokument öffnen" : "Pdf-Dokument wird erstellt",
		disabled,
		variant: "outline",
		size: "icon-sm",
		nativeButton: false,
		className: disabled ? "cursor-default pointer-events-auto" : "",
		render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: url,
			target: "_blank",
			rel: "noreferrer"
		}),
		children: pdfCreationFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {}) : pdfIsCreated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {})
	});
};
function UnselectPdfButton({ onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
		variant: "destructive",
		size: "icon-sm",
		onClick,
		title: "Abwählen",
		className: "cursor-pointer",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
	});
}
var classesForMessstellenBadge = "h-[30px] px-3 text-[16px] bg-blue-500 text-white";
function MessstellenBadge({ number }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		className: classesForMessstellenBadge,
		children: number
	});
}
var MessungenUrlsTreeView = ({ messtyp, groupedMessungen, dictPdfOrders, unselectMessung }) => {
	if (groupedMessungen.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "text-muted-foreground text-[17px] italic",
		children: "Keine Messungen ausgewählt."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: {
			fontFamily: "sans-serif",
			lineHeight: "1.6",
			fontSize: "17px"
		},
		children: groupedMessungen.map(([messstelle, dictMessungen]) => {
			const orderedEntries = Object.entries(dictMessungen).sort((a, b) => a[0] > b[0] ? 1 : -1);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: { marginBottom: "1rem" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessstellenBadge, { number: messstelle }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					style: {
						listStyleType: "none",
						margin: "0.2rem 0 0 1.2rem",
						padding: 0
					},
					children: orderedEntries.map(([key, messung]) => {
						const pdfCreationResult = dictPdfOrders[key];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessungListItem, {
							messung,
							pdfCreationResult,
							typ: messtyp || "DMS",
							onUnSelect: () => unselectMessung(messung)
						}, key);
					})
				})]
			}, `${messstelle}`);
		})
	});
};
var MessungListItem = ({ messung, typ, pdfCreationResult, onUnSelect }) => {
	const contentString = convertTimestampToLocalForUI(messung[1]);
	const [url, downloadFilename] = makeDownloadUrlForMessprotokoll(typ, messung);
	const contentStringWithoutComma = contentString.replace(",", "");
	const pdfIsCreated = !pdfCreationResult;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		style: {
			display: "flex",
			alignItems: "center",
			gap: "8px",
			marginBottom: "4px"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				style: { minWidth: "150px" },
				children: contentStringWithoutComma
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShowPdfButton, {
				url,
				pdfIsCreated,
				pdfCreationFailed: pdfCreationResult === "PROCESSING_FAILED"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadPdfButton, {
				url,
				pdfIsCreated,
				downloadFilename
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UnselectPdfButton, { onClick: onUnSelect })
		]
	});
};
var toggleMessung = ({ currentDictMessungen, currentDictPdfOrders, messung }) => {
	const keyMessung = createKeyFromMessungPair(messung);
	const newDictMessungen = { ...currentDictMessungen };
	const newDictPdfOrders = { ...currentDictPdfOrders };
	if (keyMessung in newDictMessungen) {
		delete newDictMessungen[keyMessung];
		delete newDictPdfOrders[keyMessung];
	} else {
		newDictMessungen[keyMessung] = messung;
		newDictPdfOrders[keyMessung] = "SCHEDULED";
	}
	return {
		dictMessungen: newDictMessungen,
		groupedMessungen: groupMessungen(newDictMessungen),
		latestMessungSelected: messung,
		dictPdfOrders: newDictPdfOrders
	};
};
var unselectMessung = ({ currentDictMessungen, currentDictPdfOrders, messung }) => {
	const keyMessung = createKeyFromMessungPair(messung);
	const newDictMessungen = { ...currentDictMessungen };
	const newDictPdfOrders = { ...currentDictPdfOrders };
	if (keyMessung in newDictMessungen) {
		delete newDictMessungen[keyMessung];
		delete newDictPdfOrders[keyMessung];
	}
	return {
		dictMessungen: newDictMessungen,
		groupedMessungen: groupMessungen(newDictMessungen),
		latestMessungSelected: messung,
		dictPdfOrders: newDictPdfOrders
	};
};
function groupMessungen(dictMessungen) {
	const map = /* @__PURE__ */ new Map();
	for (const [key, messung] of Object.entries(dictMessungen)) {
		const [number, _date] = messung;
		if (map.has(number)) {
			const newDictMessungen = {
				...map.get(number) ?? {},
				[key]: messung
			};
			map.set(number, newDictMessungen);
		} else map.set(number, { [key]: messung });
	}
	return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
}
function createKeyFromMessungPair(messungPair) {
	return createKeyForMessprotokoll("DMS", messungPair);
}
function observeStore(store) {
	return store.subscribe((state) => state.dictMessungen, async (_current, _previous) => {
		const messtyp = store.getState().messtyp;
		if (messtyp === null || typeof messtyp === "undefined") return;
		const latestMessungSelected = store.getState().latestMessungSelected;
		if (latestMessungSelected === null || typeof latestMessungSelected === "undefined") return;
		const keyFromMessung = createKeyFromMessungPair(latestMessungSelected);
		if (store.getState().dictPdfOrders[keyFromMessung] !== "SCHEDULED") return;
		const payload = {
			typ: "PayloadMessprotokoll",
			payload: {
				messtyp,
				messstelle: latestMessungSelected[0],
				messdatumUhrzeit: toLocalISOStringWithOffset(latestMessungSelected[1])
			}
		};
		store.getState().pdfCreationStarted(keyFromMessung);
		if ((await addJobToQueue3ServerFn({ data: payload })).status === "error") store.getState().pdfCreationFailed(keyFromMessung);
		else store.getState().pdfCreationSucceeded(keyFromMessung);
	});
}
var useDmsSdmMessprotokolleStore = create()(subscribeWithSelector(persist((set, get) => ({
	messtyp: null,
	region: null,
	numbers: [],
	dictMessungen: {},
	groupedMessungen: [],
	latestMessungSelected: null,
	dictPdfOrders: {},
	setMesstyp: (messtyp) => {
		set({
			messtyp,
			numbers: [],
			dictMessungen: {},
			groupedMessungen: groupMessungen({}),
			dictPdfOrders: {}
		});
		return messtyp;
	},
	setRegion: (region) => {
		set({
			region,
			numbers: []
		});
		return region;
	},
	setNumber: (number) => {
		const newNumbers = number != null ? [number] : [];
		set({ numbers: newNumbers });
		return newNumbers;
	},
	toggleMessung: (messung) => {
		if (!messung) return messung;
		set(toggleMessung({
			currentDictMessungen: get().dictMessungen,
			currentDictPdfOrders: get().dictPdfOrders,
			messung
		}));
		return messung;
	},
	unselectMessung: (messung) => {
		if (!messung) return messung;
		set(unselectMessung({
			currentDictMessungen: get().dictMessungen,
			currentDictPdfOrders: get().dictPdfOrders,
			messung
		}));
		return messung;
	},
	resetMessungen: () => {
		set({
			dictMessungen: {},
			groupedMessungen: groupMessungen({}),
			dictPdfOrders: {}
		});
	},
	reset: () => set({
		messtyp: null,
		region: null,
		numbers: [],
		dictMessungen: {},
		groupedMessungen: groupMessungen({}),
		dictPdfOrders: {}
	}),
	pdfCreationStarted: (key) => {
		const newStatus = "PROCESSING_STARTED";
		set((state) => ({
			...state,
			dictPdfOrders: {
				...state.dictPdfOrders,
				[key]: newStatus
			}
		}));
	},
	pdfCreationSucceeded: (key) => {
		set((state) => {
			const newDictPdfOrders = { ...state.dictPdfOrders };
			delete newDictPdfOrders[key];
			return {
				...state,
				dictPdfOrders: newDictPdfOrders
			};
		});
	},
	pdfCreationFailed: (key) => {
		const newStatus = "PROCESSING_FAILED";
		set((state) => ({
			...state,
			dictPdfOrders: {
				...state.dictPdfOrders,
				[key]: newStatus
			}
		}));
	}
}), {
	name: "select-messprotokolle",
	storage: createJSONStorage(() => sessionStorage),
	onRehydrateStorage: () => (state) => {
		if (typeof state?.dictMessungen === "undefined") return;
		const dictMessungen = Object.entries(state.dictMessungen).reduce((acc, [key, messung]) => {
			const [messstelle, dateString] = messung;
			acc[key] = [messstelle, new Date(dateString)];
			return acc;
		}, {});
		state.dictMessungen = dictMessungen;
		state.groupedMessungen = groupMessungen(dictMessungen);
	}
})));
observeStore(useDmsSdmMessprotokolleStore);
function SelectValue({ label, selected, onSelect, availableValues, width, emptyText, filter, extractValue = (value) => `${value}`, listContains = (list, compareValue) => list.includes(compareValue) }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `space-y-2 ${width} flex flex-col items-center text-[17px]`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[17px] font-medium",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Command$1, {
			filter,
			className: "text-[17px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandInput, {
				placeholder: "Filtern...",
				className: "text-[17px]"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandList, {
				className: "max-h-120",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, {
					className: "text-[17px]",
					children: emptyText
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandGroup, { children: availableValues.map((val) => {
					const extractedValue = extractValue(val);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandItem, {
						onSelect: () => onSelect(val),
						className: "text-[17px]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: cn("mr-2 h-4 w-4", listContains(selected, val) ? "opacity-100" : "opacity-0") }), `${extractedValue}`.split(",").map((word, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-23",
								children: word
							}, index))]
						})
					}, extractedValue);
				}) })]
			})]
		})]
	});
}
var Messstellen = ({ messtyp, region, numbers, setNumber }) => {
	const { data, isFetching, isPending } = useQuery({
		queryKey: protokollMessstellenKeys.messtyp_region("fetchProtokolleMessstellenForRegionServerFn", messtyp, region),
		queryFn: () => fetchProtokolleMessstellenForRegionServerFn({ data: {
			messtyp,
			region
		} })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
		label: "Messstelle",
		selected: numbers,
		onSelect: (num) => {
			setNumber(null);
			setTimeout(() => setNumber(num), 1);
		},
		availableValues: data ?? [],
		width: "w-30",
		emptyText: isFetching ? "Fetching" : isPending ? "Pending" : "Keine Messstelle zur Auswahl.",
		filter: stringFilterForNumbers
	});
};
function areMessungPairsEqual(a, b) {
	if (a === b) return true;
	if (!a || !b) return a === b;
	if (a[0] !== b[0]) return false;
	return a[1]?.getTime() === b[1]?.getTime();
}
function containsMessungPair(arr, target) {
	return arr.some((pair) => areMessungPairsEqual(pair, target));
}
var protokollMessungenKeys = {
	messtyp: (messtyp) => [BASIS, messtyp],
	messtyp_messstelle: (nameQueryFn, messtyp, messstelle) => [
		nameQueryFn,
		messtyp,
		"messstelle",
		messstelle
	]
};
var Messungen = ({ messtyp, dictMessungen, numbers, toggleMessung }) => {
	const [messstelle] = numbers;
	const messungen = Object.values(dictMessungen);
	const { data, isFetching, isPending } = useQuery({
		queryKey: protokollMessungenKeys.messtyp_messstelle("fetchMessungenServerFn", messtyp, messstelle),
		queryFn: () => fetchMessungenServerFn({ data: {
			messtyp,
			messstelle
		} })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
		label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Messungen", import_lodash.default.isNil(messstelle) ? "" : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
			" ",
			"von ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessstellenBadge, { number: messstelle })
		] })] }),
		selected: messungen,
		onSelect: toggleMessung,
		availableValues: data ?? [],
		width: "w-60",
		emptyText: isFetching ? "Fetching" : isPending ? "Pending" : "Keine Messung zur Auswahl.",
		filter: stringFilter,
		extractValue: (messung) => convertTimestampToLocalForUI(messung[1]),
		listContains: containsMessungPair
	});
};
function BlankoProtokoll({ messtyp, numbers }) {
	const [number, setNumber] = (0, import_react.useState)(numbers[0] ?? null);
	(0, import_react.useEffect)(() => {
		setNumber(numbers[0] ?? null);
	}, [numbers[0]]);
	const parseAndSetNumber = (aValue) => {
		const parsedNumber = parseInt(aValue, 10);
		if (Number.isNaN(parsedNumber)) setNumber(null);
		else setNumber(parsedNumber);
	};
	const url = `${PATH_PREFIX_MESSPROTOKOLLE_BLANKO}/${messtyp}/${number}`;
	const classesForInput = `inline-flex w-20 ${classesForMessstellenBadge} font-medium rounded-4xl text-center border-transparent`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
			className: "text-lg font-semibold",
			children: ["Blanko-Protokoll ", messtyp]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-md flex items-center gap-2",
			children: ["für Messstelle *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input$1, {
				type: "text",
				value: `${number ?? ""}`,
				onChange: (e) => parseAndSetNumber(e.target.value),
				className: classesForInput
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
			disabled: import_lodash.default.isNil(messtyp) || import_lodash.default.isNil(number),
			variant: "outline",
			className: `justify-start w-full text-[17px]`,
			onClick: async () => {
				showFile(url);
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "mr-2 h-4 w-4" }), "Anzeigen"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
			disabled: import_lodash.default.isNil(messtyp) || import_lodash.default.isNil(number),
			variant: "outline",
			className: `justify-start w-full text-[17px]`,
			onClick: async () => {
				const downloadFilename = createFileName(messtyp, number);
				downloadFile(url, downloadFilename);
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-2 h-4 w-4" }), "Herunterladen"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted-foreground",
			children: "* Hier kann eine beliebige Messstelle eingegeben werden, oder eine neue, bislang nicht existierende Messstelle."
		})
	] });
}
function cssCursor(disabled) {
	return disabled ? "" : "cursor-pointer";
}
function downloadAll(typ, messungen) {
	messungen.map((messung) => makeDownloadUrlForMessprotokoll(typ, messung)).forEach(([url, downloadFilename], index) => {
		setTimeout(() => {
			downloadFile(url, downloadFilename);
		}, index * 100);
	});
}
var UserActions = ({ messtyp, region, numbers, dictMessungen, dictPdfOrders, resetMessungen, reset }) => {
	const dictPdfOrdersFailed = Object.fromEntries(Object.entries(dictPdfOrders).filter(([_, v]) => v === "PROCESSING_FAILED"));
	const dictPdfOrdersNotFailed = Object.fromEntries(Object.entries(dictPdfOrders).filter(([_, v]) => v !== "PROCESSING_FAILED"));
	const somePdfsNotYetCreated = Object.keys(dictPdfOrdersNotFailed).length > 0;
	const dictMessungenNotFailed = Object.fromEntries(Object.entries(dictMessungen).filter(([k, _]) => !(k in dictPdfOrdersFailed)));
	const messungenNotFailed = Object.values(dictMessungenNotFailed);
	const hasNoSelection = messungenNotFailed.length === 0;
	const hasNoInput = region === null && numbers.length === 0 && hasNoSelection;
	const downloadDisabled = hasNoSelection || somePdfsNotYetCreated;
	const cssCursorDownload = cssCursor(downloadDisabled);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 text-[17px]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
				disabled: downloadDisabled,
				variant: "outline",
				className: `justify-start w-full text-[17px] ${cssCursorDownload}`,
				onClick: () => downloadAll(messtyp || "DMS", messungenNotFailed),
				children: [somePdfsNotYetCreated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-2 h-4 w-4" }), "Alle downloaden"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator$1, {
				orientation: "horizontal",
				className: "v-auto self-stretch"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
				disabled: hasNoSelection,
				variant: "outline",
				className: `justify-start w-full text-[17px] ${cssCursor(hasNoSelection)}`,
				onClick: () => resetMessungen(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-2 h-4 w-4" }), "Auswahl löschen"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
				variant: "outline",
				disabled: hasNoInput,
				className: `justify-start w-full text-[17px] ${cssCursor(hasNoInput)}`,
				onClick: () => reset(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash, { className: "mr-2 h-4 w-4" }), "Alle Eingaben löschen"]
			}),
			numbers?.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator$1, {
				orientation: "horizontal",
				className: "my-7"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlankoProtokoll, {
				messtyp,
				numbers
			})] }) : null
		]
	});
};
function Messprotokolle() {
	const selectionState = useDmsSdmMessprotokolleStore();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeadline, { children: "Messprotokolle als PDF" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectionDmsSdmDistanzAndRegionCard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectionDmsSdmDistanzAndRegion, {
			messtyp: selectionState.messtyp,
			withDistanz: false,
			region: selectionState.region,
			setMesstyp: selectionState.setMesstyp,
			setRegion: selectionState.setRegion
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Main, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "shadow-md w-120 flex-none gap-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					className: "py-4 border-b mb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-xl",
						children: "Messungen auswählen"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "pt-2 flex flex-row items-start justify-center gap-8 font-narrow",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Messstellen, {
							messtyp: selectionState.messtyp,
							region: selectionState.region,
							numbers: selectionState.numbers,
							setNumber: selectionState.setNumber
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator$1, {
							orientation: "vertical",
							className: "h-auto self-stretch"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Messungen, {
							messtyp: selectionState.messtyp,
							dictMessungen: selectionState.dictMessungen,
							numbers: selectionState.numbers,
							toggleMessung: selectionState.toggleMessung
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "shadow-md w-120 flex-none gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					className: "py-4 border-b mb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
						className: "text-xl",
						children: ["Ausgewählte Messungen ", selectionState.messtyp]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessungenUrlsTreeView, {
					messtyp: selectionState.messtyp,
					groupedMessungen: selectionState.groupedMessungen,
					dictPdfOrders: selectionState.dictPdfOrders,
					unselectMessung: selectionState.unselectMessung
				}) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "shadow-md h-fit gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					className: "py-4 border-b mb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-xl",
						children: "Aktionen"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserActions, {
					messtyp: selectionState.messtyp,
					region: selectionState.region,
					numbers: selectionState.numbers,
					dictMessungen: selectionState.dictMessungen,
					dictPdfOrders: selectionState.dictPdfOrders,
					resetMessungen: selectionState.resetMessungen,
					reset: selectionState.reset
				}) })]
			})
		] })
	] });
}
var SplitComponent = Messprotokolle;
//#endregion
export { SplitComponent as component };
