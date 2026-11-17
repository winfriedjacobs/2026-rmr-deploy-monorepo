import { o as __toESM } from "../_runtime.mjs";
import { B as require_react, z as require_jsx_runtime } from "../_libs/@base-ui/react+[...].mjs";
import { t as require_lodash } from "../_libs/lodash.mjs";
import { t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { c as LoaderCircle, d as FileText, f as Download, g as Check, h as ChevronDown, i as Trash, t as X } from "../_libs/lucide-react.mjs";
import { C as cn, x as Button$1 } from "./router-Bx2yZgEC.mjs";
import { i as Separator$1 } from "./PageHeadline-BRCViLJs.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-DVck6Fd2.mjs";
import { a as CommandItem, b as stringFilterForNumbers, g as makeDownloadUrlForListeNullwerte, h as makeDownloadUrlForListeMesswerte, i as CommandInput, m as downloadFile, n as CommandEmpty, o as CommandList, p as addJobToQueue3ServerFn, r as CommandGroup, t as Command$1, v as showFile, y as stringFilter } from "./command-nc6eZhj9.mjs";
import { a as PopoverTrigger, n as PopoverContent, t as Popover$1 } from "./table-DyLdWUqc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LoadingError-CizJP6Pp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lodash = /* @__PURE__ */ __toESM(require_lodash());
async function createPdfDocument(payload) {
	return await addJobToQueue3ServerFn({ data: payload });
}
var UserActions = ({ nullwerteOrMesswerte, messtyp, region, von, bis, fromDate, withWeginformation, resetAuswahl, reset, payloadType }) => {
	const [lastClicked, setLastClicked] = import_react.useState(null);
	const { mutateAsync, data: _data, isPending, error: _error } = useMutation({ mutationFn: async (payload) => {
		return await createPdfDocument(payload);
	} });
	const hasNoSelection = import_lodash.default.isNil(von) && import_lodash.default.isNil(bis) && import_lodash.default.isNil(fromDate);
	const hasNoInput = region === null && hasNoSelection;
	const payload = {
		typ: payloadType,
		payload: {
			messtyp,
			region,
			von,
			bis,
			fromDate: fromDate ?? "",
			withWeginformation
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 text-[17px]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
				disabled: hasNoSelection || isPending,
				variant: "outline",
				className: "justify-start w-full text-[17px]",
				onClick: async () => {
					const makeDownloadUrl = nullwerteOrMesswerte === "nullwerte" ? makeDownloadUrlForListeNullwerte : nullwerteOrMesswerte === "messwerte" ? makeDownloadUrlForListeMesswerte : () => {
						alert("can not create download link");
						return ["", ""];
					};
					setLastClicked("showFile");
					await mutateAsync(payload);
					const [url, _filename] = makeDownloadUrl(payload.payload);
					showFile(url);
				},
				children: [isPending && lastClicked === "showFile" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "mr-2 h-4 w-4" }), "Liste als PDF anzeigen"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
				disabled: hasNoSelection || isPending,
				variant: "outline",
				className: "justify-start w-full text-[17px]",
				onClick: async () => {
					const makeDownloadUrl = nullwerteOrMesswerte === "nullwerte" ? makeDownloadUrlForListeNullwerte : nullwerteOrMesswerte === "messwerte" ? makeDownloadUrlForListeMesswerte : () => alert("can not create download link");
					setLastClicked("downloadFile");
					await mutateAsync(payload);
					const [url, filename] = makeDownloadUrl(payload.payload);
					downloadFile(url, filename);
				},
				children: [isPending && lastClicked === "downloadFile" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-2 h-4 w-4" }), "Liste als PDF downloaden"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator$1, {
				orientation: "horizontal",
				className: "v-auto self-stretch"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
				disabled: hasNoSelection,
				variant: "outline",
				className: "justify-start w-full text-[17px]",
				onClick: () => resetAuswahl(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-2 h-4 w-4" }), "Auswahl löschen"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
				variant: "outline",
				disabled: hasNoInput,
				className: "justify-start w-full text-[17px]",
				onClick: () => reset(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash, { className: "mr-2 h-4 w-4" }), "Alle Eingaben löschen"]
			})
		]
	});
};
var AuswahlErgebnisCard = ({ children, messtyp, nullwerteOderProtokollwerte }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
	className: "shadow-md flex-1 gap-0 min-w-0 max-w-full",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
		className: "py-4 border-b mb-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
			className: "text-xl",
			children: [
				nullwerteOderProtokollwerte,
				" ",
				messtyp,
				" gemäß Auswahl"
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
		className: "pt-2 flex flex-col gap-4 font-narrow min-w-0",
		children
	})]
});
var SelectionCard = ({ children, messtyp }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
	className: `shadow-md w-${messtyp === "Distanz" ? 110 : 80} flex-none gap-0`,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
		className: "py-4 border-b mb-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
			className: "text-xl",
			children: "Auswahl der Messstellen"
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
		className: "pt-2 flex flex-col items-start justify-center gap-8 font-narrow",
		children
	})]
});
/**
* UserActionsCard is a React functional component designed to display a container for a UserActions child component.
* It provides a styled card layout that includes a header section titled "Aktionen" and a content
* area that renders the children passed to the component.
*
* Props:
* @prop {React.ReactNode} children - The content to be displayed inside the card's content area.
*/
var UserActionsCard = ({ children }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "shadow-md w-75 h-fit gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
			className: "py-4 border-b mb-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-xl",
				children: "Aktionen"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children })]
	});
};
function SelectValueDropdown({ label, selected, onSelect, availableValues, width, emptyText, filter, extractValue = (value) => `${value}`, listContains = (list, compareValue) => list.includes(compareValue) }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const selectedValue = selected.length > 0 ? extractValue(selected[0]) : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `space-y-2 ${width} flex flex-col items-left text-[17px]`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[14px] font-medium pl-1",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover$1, {
			open,
			onOpenChange: setOpen,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverTrigger, {
				render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
					variant: "outline",
					className: cn("justify-between font-normal text-[17px] h-10 px-3", width)
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate",
					children: selectedValue || "---"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "ml-2 h-4 w-4 shrink-0 opacity-50" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
				className: cn("p-0", width),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Command$1, {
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
								onSelect: () => {
									onSelect(val);
									setOpen(false);
								},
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
				})
			})]
		})]
	});
}
var BasicDistanzstellenRange = ({ von, bis, setVon, setBis, distanzstellen, isFetching, isPending }) => {
	const distanzstellenVonOrZero = von ?? "";
	const distanzstellenVon = distanzstellen ?? [];
	const distanzstellenBis = (distanzstellen ?? []).filter((m) => m >= distanzstellenVonOrZero);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-2 flex flex-row items-start justify-center gap-8 font-narrow",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValueDropdown, {
			label: "von",
			selected: von ? [von] : [],
			onSelect: (value) => {
				setVon(value);
			},
			availableValues: distanzstellenVon,
			width: "w-45",
			emptyText: isFetching ? "Fetching" : isPending ? "Pending" : "---",
			filter: stringFilter
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValueDropdown, {
			label: "bis",
			selected: bis ? [bis] : [],
			onSelect: (num) => {
				setBis(num);
			},
			availableValues: distanzstellenBis,
			width: "w-45",
			emptyText: isFetching ? "Fetching" : isPending ? "Pending" : "---",
			filter: stringFilter
		})]
	});
};
var BasicMessstellenRange = ({ von, bis, setVon, setBis, messstellen, isFetching, isPending }) => {
	const messstelleVonOrZero = von ?? 0;
	const messstellenVon = messstellen ?? [];
	const messstellenBis = (messstellen ?? []).filter((m) => m >= messstelleVonOrZero);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-2 flex flex-row items-start justify-center gap-8 font-narrow",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValueDropdown, {
			label: "von",
			selected: von ? [von] : [],
			onSelect: (num) => {
				setVon(num);
			},
			availableValues: messstellenVon,
			width: "w-30",
			emptyText: isFetching ? "Fetching" : isPending ? "Pending" : "---",
			filter: stringFilterForNumbers
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValueDropdown, {
			label: "bis",
			selected: bis ? [bis] : [],
			onSelect: (num) => {
				setBis(num);
			},
			availableValues: messstellenBis,
			width: "w-30",
			emptyText: isFetching ? "Fetching" : isPending ? "Pending" : "---",
			filter: stringFilterForNumbers
		})]
	});
};
var LoadingData = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Lade Daten..." });
var LoadingError = ({ message }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Fehler beim Laden der Daten: ", message] });
//#endregion
export { LoadingError as a, UserActionsCard as c, LoadingData as i, BasicDistanzstellenRange as n, SelectionCard as o, BasicMessstellenRange as r, UserActions as s, AuswahlErgebnisCard as t };
