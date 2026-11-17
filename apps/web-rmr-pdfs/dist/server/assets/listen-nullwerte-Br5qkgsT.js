import { Popover } from "@base-ui/react/popover";
import { useMutation, useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import { Check, ChevronDown, DownloadIcon, FileText, Loader2, Trash2, X } from "lucide-react";
import React, { useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { create } from "zustand";
import { createJSONStorage, persist, subscribeWithSelector } from "zustand/middleware";
import { n as createServerFn } from "../server.js";
import { t as Button, n as cn } from "./button-BMlBZOxl.js";
import { t as Card, n as CardContent, r as CardHeader, i as CardTitle } from "./card-B0Plo5uf.js";
import { t as createSsrRpc } from "./createSsrRpc-CcJyb_3Y.js";
import { a as Command, o as CommandEmpty, s as CommandGroup, c as CommandInput, l as CommandItem, u as CommandList, t as downloadFile, r as makeDownloadUrlForListenNullwerte, p as nullwertMessstellenKeys, n as showFile, f as stringFilterForNumbers } from "./download-CVG_D_1D.js";
import { t as addJobToQueue3ServerFn, a as SelectionDmsSdmDistanzAndRegionCard } from "./queue3-B0xkjKI3.js";
import { t as Separator } from "./separator-BMPiIPQP.js";

//#region src/listen-nullwerte/store/index.ts
var useDmsSdmListenNullwerteStore = create()(subscribeWithSelector(persist((set, get) => ({
	typ: null,
	region: null,
	von: null,
	bis: null,
	setTyp: (typ) => {
		set({
			typ,
			von: null,
			bis: null
		});
		return typ;
	},
	setRegion: (region) => {
		set({
			region,
			von: null,
			bis: null
		});
		return region;
	},
	setVon: (number) => {
		if (isBiggerThan(number, get().bis ?? null)) set({ bis: null });
		set({ von: number });
		return number;
	},
	setBis: (number) => {
		if (isSmallerThan(number, get().von ?? null)) set({ von: null });
		set({ bis: number });
		return number;
	},
	resetAuswahl: () => {
		set({
			von: null,
			bis: null
		});
	},
	reset: () => set({
		typ: null,
		region: null,
		von: null,
		bis: null
	})
}), {
	name: "select-dms-sdm-listen-nullwerte",
	storage: createJSONStorage(() => sessionStorage),
	onRehydrateStorage: () => (_state) => {}
})));
function isBiggerThan(a, b) {
	if (a === null || b === null) return false;
	return a > b;
}
function isSmallerThan(a, b) {
	if (a === null || b === null) return false;
	return a < b;
}
//#endregion
//#region src/api/nullwerteMessungen.ts
var fetchNullwerteMessstellenForRangeServerFn = createServerFn().inputValidator((messstellenRange) => messstellenRange).handler(createSsrRpc("6316fe9079f7e59d3c11afa9e8e4fd7da6e31f955f44af341e14dd5316eb6047"));
var fetchNullwerteMessstellenForRegionServerFn = createServerFn().inputValidator(({ typ, region }) => ({
	typ,
	region
})).handler(createSsrRpc("be8521bfd1e71965174081597be8e04f4969653e2e002bb53335c75bcddaad71"));
//#endregion
//#region src/components/ui/popover.tsx
function Popover$1({ ...props }) {
	return /* @__PURE__ */ jsx(Popover.Root, {
		"data-slot": "popover",
		...props
	});
}
function PopoverTrigger({ ...props }) {
	return /* @__PURE__ */ jsx(Popover.Trigger, {
		"data-slot": "popover-trigger",
		...props
	});
}
function PopoverPortal({ ...props }) {
	return /* @__PURE__ */ jsx(Popover.Portal, {
		"data-slot": "popover-portal",
		...props
	});
}
function PopoverContent({ className, sideOffset = 4, side = "bottom", align = "center", ...props }) {
	return /* @__PURE__ */ jsx(PopoverPortal, { children: /* @__PURE__ */ jsx(Popover.Positioner, {
		sideOffset,
		side,
		align,
		className: "isolate z-50",
		children: /* @__PURE__ */ jsx(Popover.Popup, {
			"data-slot": "popover-content",
			className: cn("z-50 w-72 rounded-xl bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className),
			...props
		})
	}) });
}
//#endregion
//#region src/common/components/select-value/SelectValueDropdown.tsx
function SelectValueDropdown({ label, selected, onSelect, availableValues, width, emptyText, filter, extractValue = (value) => `${value}`, listContains = (list, compareValue) => list.includes(compareValue) }) {
	const [open, setOpen] = useState(false);
	const selectedValue = selected.length > 0 ? extractValue(selected[0]) : "";
	return /* @__PURE__ */ jsxs("div", {
		className: `space-y-2 ${width} flex flex-col items-center text-[17px]`,
		children: [/* @__PURE__ */ jsx("span", {
			className: "text-[17px] font-medium",
			children: label
		}), /* @__PURE__ */ jsxs(Popover$1, {
			open,
			onOpenChange: setOpen,
			children: [/* @__PURE__ */ jsxs(PopoverTrigger, {
				render: /* @__PURE__ */ jsx(Button, {
					variant: "outline",
					className: cn("justify-between font-normal text-[17px] h-10 px-3", width)
				}),
				children: [/* @__PURE__ */ jsx("span", {
					className: "truncate",
					children: selectedValue || "---"
				}), /* @__PURE__ */ jsx(ChevronDown, { className: "ml-2 h-4 w-4 shrink-0 opacity-50" })]
			}), /* @__PURE__ */ jsx(PopoverContent, {
				className: cn("p-0", width),
				children: /* @__PURE__ */ jsxs(Command, {
					filter,
					className: "text-[17px]",
					children: [/* @__PURE__ */ jsx(CommandInput, {
						placeholder: "Filtern...",
						className: "text-[17px]"
					}), /* @__PURE__ */ jsxs(CommandList, {
						className: "max-h-120",
						children: [/* @__PURE__ */ jsx(CommandEmpty, {
							className: "text-[17px]",
							children: emptyText
						}), /* @__PURE__ */ jsx(CommandGroup, { children: availableValues.map((val) => {
							const extractedValue = extractValue(val);
							return /* @__PURE__ */ jsx(CommandItem, {
								onSelect: () => {
									onSelect(val);
									setOpen(false);
								},
								className: "text-[17px]",
								children: /* @__PURE__ */ jsxs("div", {
									className: "flex",
									children: [/* @__PURE__ */ jsx(Check, { className: cn("mr-2 h-4 w-4", listContains(selected, val) ? "opacity-100" : "opacity-0") }), `${extractedValue}`.split(",").map((word, index) => /* @__PURE__ */ jsx("span", {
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
//#endregion
//#region src/listen-nullwerte/components/NullwertMessstellenRange.tsx
var NullwertMessstellenRange = ({ typ, region, von, bis, setVon, setBis }) => {
	const { data, isFetching, isPending } = useQuery({
		queryKey: nullwertMessstellenKeys.typ_region(typ, region),
		queryFn: () => fetchNullwerteMessstellenForRegionServerFn({ data: {
			typ,
			region
		} })
	});
	const messstelleVonOrZero = von ?? 0;
	const messstellenVon = data ?? [];
	const messstellenBis = (data ?? []).filter((m) => m >= messstelleVonOrZero);
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(SelectValueDropdown, {
		label: "von",
		selected: von ? [von] : [],
		onSelect: (num) => {
			setVon(null);
			setTimeout(() => setVon(num), 1);
		},
		availableValues: messstellenVon,
		width: "w-30",
		emptyText: isFetching ? "Fetching" : isPending ? "Pending" : "---",
		filter: stringFilterForNumbers
	}), /* @__PURE__ */ jsx(SelectValueDropdown, {
		label: "bis",
		selected: bis ? [bis] : [],
		onSelect: (num) => {
			setBis(null);
			setTimeout(() => setBis(num), 1);
		},
		availableValues: messstellenBis,
		width: "w-30",
		emptyText: isFetching ? "Fetching" : isPending ? "Pending" : "---",
		filter: stringFilterForNumbers
	})] });
};
//#endregion
//#region src/components/ui/table.tsx
function Table({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "table-container",
		className: "relative w-full overflow-x-auto",
		children: /* @__PURE__ */ jsx("table", {
			"data-slot": "table",
			className: cn("w-full caption-bottom text-sm", className),
			...props
		})
	});
}
function TableHeader({ className, ...props }) {
	return /* @__PURE__ */ jsx("thead", {
		"data-slot": "table-header",
		className: cn("[&_tr]:border-b", className),
		...props
	});
}
function TableBody({ className, ...props }) {
	return /* @__PURE__ */ jsx("tbody", {
		"data-slot": "table-body",
		className: cn("[&_tr:last-child]:border-0", className),
		...props
	});
}
function TableRow({ className, ...props }) {
	return /* @__PURE__ */ jsx("tr", {
		"data-slot": "table-row",
		className: cn("hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors", className),
		...props
	});
}
function TableHead({ className, ...props }) {
	return /* @__PURE__ */ jsx("th", {
		"data-slot": "table-head",
		className: cn("text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
		...props
	});
}
function TableCell({ className, ...props }) {
	return /* @__PURE__ */ jsx("td", {
		"data-slot": "table-cell",
		className: cn("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
		...props
	});
}
//#endregion
//#region src/listen-nullwerte/components/SelectedNullwerte.tsx
var SelectedNullwerte = (messstellenRange) => {
	const { data, isPending, error } = useQuery({
		queryKey: nullwertMessstellenKeys.typ_range(messstellenRange),
		queryFn: () => fetchNullwerteMessstellenForRangeServerFn({ data: messstellenRange })
	});
	if (isPending) return /* @__PURE__ */ jsx("div", { children: "Lade Daten..." });
	if (error) return /* @__PURE__ */ jsxs("div", { children: ["Fehler beim Laden der Daten: ", error.message] });
	return /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsx(TableRow, { children: [
		"Messstelle",
		"Messdatum",
		"Mess-Anlass",
		"Bemerkungen"
	].map((title) => /* @__PURE__ */ jsx(TableHead, {
		className: "font-bold",
		children: title
	}, title)) }) }), /* @__PURE__ */ jsxs(TableBody, { children: [data?.map((row, index) => /* @__PURE__ */ jsxs(TableRow, { children: [
		/* @__PURE__ */ jsx(TableCell, { children: row.Messstelle }),
		/* @__PURE__ */ jsx(TableCell, { children: dayjs(row.Messdatum).format("DD.MM.YYYY HH:mm") }),
		/* @__PURE__ */ jsx(TableCell, { children: row["Mess-Anlass"] }),
		/* @__PURE__ */ jsx(TableCell, {
			className: "whitespace-normal wrap-break-words",
			children: row.Bemerkungen
		})
	] }, `${row.Messstelle}-${row.Messdatum}-${index}`)), data?.length === 0 && /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, {
		colSpan: 4,
		className: "text-center",
		children: "Keine Daten gefunden"
	}) })] })] });
};
//#endregion
//#region src/listen-nullwerte/components/UserActions.tsx
async function createPdfDocument(payload) {
	return await addJobToQueue3ServerFn({ data: payload });
}
var UserActions = ({ typ, region, von, bis, resetAuswahl, reset }) => {
	const [lastClicked, setLastClicked] = React.useState(null);
	const { mutateAsync, data: _data, isPending, error: _error } = useMutation({ mutationFn: async (payload) => {
		return await createPdfDocument(payload);
	} });
	const hasNoSelection = von === null && bis === null;
	const hasNoInput = region === null && hasNoSelection;
	const payload = {
		type: "PayloadListeNullwerte",
		payload: {
			typ,
			region,
			von,
			bis
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-3 text-[17px]",
		children: [
			/* @__PURE__ */ jsxs(Button, {
				disabled: hasNoSelection || isPending,
				variant: "outline",
				className: "justify-start w-full text-[17px]",
				onClick: async () => {
					setLastClicked("showFile");
					await mutateAsync(payload);
					const [url, _filename] = makeDownloadUrlForListenNullwerte(payload.payload);
					showFile(url);
				},
				children: [isPending && lastClicked === "showFile" ? /* @__PURE__ */ jsx(Loader2, { className: "mr-2 h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsx(FileText, { className: "mr-2 h-4 w-4" }), "Liste als PDF anzeigen"]
			}),
			/* @__PURE__ */ jsxs(Button, {
				disabled: hasNoSelection || isPending,
				variant: "outline",
				className: "justify-start w-full text-[17px]",
				onClick: async () => {
					setLastClicked("downloadFile");
					await mutateAsync(payload);
					const [url, filename] = makeDownloadUrlForListenNullwerte(payload.payload);
					downloadFile(url, filename);
				},
				children: [isPending && lastClicked === "downloadFile" ? /* @__PURE__ */ jsx(Loader2, { className: "mr-2 h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsx(DownloadIcon, { className: "mr-2 h-4 w-4" }), "Liste als PDF downloaden"]
			}),
			/* @__PURE__ */ jsx(Separator, {
				orientation: "horizontal",
				className: "v-auto self-stretch"
			}),
			/* @__PURE__ */ jsxs(Button, {
				disabled: hasNoSelection,
				variant: "outline",
				className: "justify-start w-full text-[17px]",
				onClick: () => resetAuswahl(),
				children: [/* @__PURE__ */ jsx(X, { className: "mr-2 h-4 w-4" }), "Auswahl löschen"]
			}),
			/* @__PURE__ */ jsxs(Button, {
				variant: "outline",
				disabled: hasNoInput,
				className: "justify-start w-full text-[17px]",
				onClick: () => reset(),
				children: [/* @__PURE__ */ jsx(Trash2, { className: "mr-2 h-4 w-4" }), "Alle Eingaben löschen"]
			})
		]
	});
};
//#endregion
//#region src/listen-nullwerte/components/ListenNullwerte.tsx
function ListenNullwerte() {
	const selectionState = useDmsSdmListenNullwerteStore();
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-6 p-6 bg-muted/20 min-h-[calc(100vh-4rem)] rounded-xl border",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-2xl font-bold mb-4",
				children: "Listen Nullwerte als PDF"
			}),
			/* @__PURE__ */ jsx(SelectionDmsSdmDistanzAndRegionCard, {
				typ: selectionState.typ,
				region: selectionState.region,
				setTyp: selectionState.setTyp,
				setRegion: selectionState.setRegion,
				withDistanz: true
			}),
			/* @__PURE__ */ jsxs("main", {
				className: "flex flex-col lg:flex-row gap-6",
				children: [
					/* @__PURE__ */ jsxs(Card, {
						className: "shadow-md w-80 flex-none gap-0",
						children: [/* @__PURE__ */ jsx(CardHeader, {
							className: "py-4 border-b mb-4",
							children: /* @__PURE__ */ jsx(CardTitle, {
								className: "text-xl",
								children: "Auswahl der Messstellen"
							})
						}), /* @__PURE__ */ jsx(CardContent, {
							className: "pt-2 flex flex-row items-start justify-center gap-8 font-narrow",
							children: /* @__PURE__ */ jsx(NullwertMessstellenRange, {
								typ: selectionState.typ,
								region: selectionState.region,
								von: selectionState.von,
								bis: selectionState.bis,
								setVon: selectionState.setVon,
								setBis: selectionState.setBis
							})
						})]
					}),
					/* @__PURE__ */ jsxs(Card, {
						className: "shadow-md flex-1 gap-0 min-w-0 max-w-full",
						children: [/* @__PURE__ */ jsx(CardHeader, {
							className: "py-4 border-b mb-4",
							children: /* @__PURE__ */ jsxs(CardTitle, {
								className: "text-xl",
								children: [
									"Nullwerte ",
									selectionState.typ,
									" gemäß Auswahl"
								]
							})
						}), /* @__PURE__ */ jsx(CardContent, {
							className: "pt-2 flex flex-col gap-4 font-narrow min-w-0",
							children: /* @__PURE__ */ jsx(SelectedNullwerte, {
								typ: selectionState.typ,
								von: selectionState.von,
								bis: selectionState.bis
							})
						})]
					}),
					/* @__PURE__ */ jsxs(Card, {
						className: "shadow-md w-75 h-fit gap-2",
						children: [/* @__PURE__ */ jsx(CardHeader, {
							className: "py-4 border-b mb-4",
							children: /* @__PURE__ */ jsx(CardTitle, {
								className: "text-xl",
								children: "Aktionen"
							})
						}), /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx(UserActions, {
							typ: selectionState.typ,
							region: selectionState.region,
							von: selectionState.von,
							bis: selectionState.bis,
							resetAuswahl: selectionState.resetAuswahl,
							reset: selectionState.reset
						}) })]
					})
				]
			})
		]
	});
}
//#endregion
//#region src/routes/listen-nullwerte.tsx?tsr-split=component
var SplitComponent = ListenNullwerte;

//#endregion
export { SplitComponent as component };
