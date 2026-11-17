import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import { Check, Download, DownloadIcon, FileText, Loader2, Trash2, TriangleAlert, X } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as Button, n as cn } from "./button-BMlBZOxl.js";
import { t as Card, n as CardContent, r as CardHeader, i as CardTitle } from "./card-B0Plo5uf.js";
import { a as Command, o as CommandEmpty, s as CommandGroup, c as CommandInput, l as CommandItem, u as CommandList, t as downloadFile, i as makeDownloadUrlForMessprotokoll, m as protokollMessstellenKeys, h as protokollMessungenKeys, d as stringFilter, f as stringFilterForNumbers } from "./download-CVG_D_1D.js";
import { t as fetchMessungenServerFn, n as fetchProtokolleMessstellenForRegionServerFn } from "./protokollMessungen-DglOdoCg.js";
import { a as SelectionDmsSdmDistanzAndRegionCard } from "./queue3-B0xkjKI3.js";
import { t as Separator } from "./separator-BMPiIPQP.js";
import { t as useDmsSdmMessprotokolleStore } from "./store-DkWy2bDm.js";

//#region ../../packages/shared/src/common/convert.ts
var convertTimestampToLocalForUI = (isoTimestamp) => {
	const dayjsTimestamp = dayjs(isoTimestamp);
	return dayjsTimestamp.isValid() ? dayjsTimestamp.format("DD.MM.YYYY, HH:mm:ss") : "n/a";
};
//#endregion
//#region src/common/components/atoms/DownloadPdfButton.tsx
var DownloadPdfButton = ({ url, pdfIsCreated, downloadFilename }) => {
	const disabled = !pdfIsCreated;
	return /* @__PURE__ */ jsx(Button, {
		title: disabled ? "" : "Pdf-Dokument herunterladen",
		disabled,
		variant: "outline",
		size: "icon-sm",
		className: disabled ? "cursor-default pointer-events-auto" : "",
		nativeButton: false,
		render: /* @__PURE__ */ jsx("a", {
			href: url,
			download: downloadFilename,
			rel: "noreferrer"
		}),
		children: /* @__PURE__ */ jsx(Download, { color: pdfIsCreated ? void 0 : "lightgray" })
	});
};
//#endregion
//#region src/common/components/atoms/Loading.tsx
function Loading() {
	return /* @__PURE__ */ jsx(Loader2, { className: "ml-2 mr-2 h-4 w-4 animate-spin" });
}
//#endregion
//#region src/common/components/atoms/ShowPdfButton.tsx
var ShowPdfButton = ({ url, pdfIsCreated, pdfCreationFailed }) => {
	const disabled = !pdfIsCreated;
	return /* @__PURE__ */ jsx(Button, {
		title: pdfCreationFailed ? "Pdf-Dokument wurde nicht erstellt" : pdfIsCreated ? "Pdf-Dokument öffnen" : "Pdf-Dokument wird erstellt",
		disabled,
		variant: "outline",
		size: "icon-sm",
		nativeButton: false,
		className: disabled ? "cursor-default pointer-events-auto" : "",
		render: /* @__PURE__ */ jsx("a", {
			href: url,
			target: "_blank",
			rel: "noreferrer"
		}),
		children: pdfCreationFailed ? /* @__PURE__ */ jsx(TriangleAlert, {}) : pdfIsCreated ? /* @__PURE__ */ jsx(FileText, {}) : /* @__PURE__ */ jsx(Loading, {})
	});
};
//#endregion
//#region src/common/components/atoms/UnselectPdfButton.tsx
function UnselectPdfButton({ onClick }) {
	return /* @__PURE__ */ jsx(Button, {
		variant: "destructive",
		size: "icon-sm",
		onClick,
		title: "Abwählen",
		className: "cursor-pointer",
		children: /* @__PURE__ */ jsx(X, {})
	});
}
//#endregion
//#region src/messprotokolle/components/MessungenUrlsTreeView.tsx
var MessungenUrlsTreeView = ({ typ, groupedMessungen, dictPdfOrders, unselectMessung }) => {
	if (groupedMessungen.length === 0) return /* @__PURE__ */ jsx("div", {
		className: "text-muted-foreground text-[17px] italic",
		children: "Keine Messungen ausgewählt."
	});
	return /* @__PURE__ */ jsx("div", {
		style: {
			fontFamily: "sans-serif",
			lineHeight: "1.6",
			fontSize: "17px"
		},
		children: groupedMessungen.map(([messstelle, dictMessungen]) => {
			const orderedEntries = Object.entries(dictMessungen).sort((a, b) => a[0] > b[0] ? 1 : -1);
			return /* @__PURE__ */ jsxs("div", {
				style: { marginBottom: "1rem" },
				children: [/* @__PURE__ */ jsx("strong", {
					style: { fontSize: "1.1rem" },
					children: messstelle
				}), /* @__PURE__ */ jsx("ul", {
					style: {
						listStyleType: "none",
						margin: "0.2rem 0 0 1.2rem",
						padding: 0
					},
					children: orderedEntries.map(([key, messung]) => {
						const pdfCreationResult = dictPdfOrders[key];
						return /* @__PURE__ */ jsx(MessungListItem, {
							messung,
							pdfCreationResult,
							typ: typ || "DMS",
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
	return /* @__PURE__ */ jsxs("li", {
		style: {
			display: "flex",
			alignItems: "center",
			gap: "8px",
			marginBottom: "4px"
		},
		children: [
			/* @__PURE__ */ jsx("span", {
				style: { minWidth: "150px" },
				children: contentStringWithoutComma
			}),
			/* @__PURE__ */ jsx(ShowPdfButton, {
				url,
				pdfIsCreated,
				pdfCreationFailed: pdfCreationResult === "PROCESSING_FAILED"
			}),
			/* @__PURE__ */ jsx(DownloadPdfButton, {
				url,
				pdfIsCreated,
				downloadFilename
			}),
			/* @__PURE__ */ jsx(UnselectPdfButton, { onClick: onUnSelect })
		]
	});
};
//#endregion
//#region src/common/components/select-value/SelectValue.tsx
function SelectValue({ label, selected, onSelect, availableValues, width, emptyText, filter, extractValue = (value) => `${value}`, listContains = (list, compareValue) => list.includes(compareValue) }) {
	return /* @__PURE__ */ jsxs("div", {
		className: `space-y-2 ${width} flex flex-col items-center text-[17px]`,
		children: [/* @__PURE__ */ jsx("span", {
			className: "text-[17px] font-medium",
			children: label
		}), /* @__PURE__ */ jsxs(Command, {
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
						onSelect: () => onSelect(val),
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
		})]
	});
}
//#endregion
//#region src/messprotokolle/components/Messstellen.tsx
var Messstellen = ({ typ, region, numbers, setNumber }) => {
	const { data, isFetching, isPending } = useQuery({
		queryKey: protokollMessstellenKeys.typ_region(typ, region),
		queryFn: () => fetchProtokolleMessstellenForRegionServerFn({ data: {
			typ,
			region
		} })
	});
	return /* @__PURE__ */ jsx(SelectValue, {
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
//#endregion
//#region ../../packages/shared/src/common/domainLogic/dmsSdm.ts
function areMessungPairsEqual(a, b) {
	if (a === b) return true;
	if (!a || !b) return a === b;
	if (a[0] !== b[0]) return false;
	return a[1]?.getTime() === b[1]?.getTime();
}
function containsMessungPair(arr, target) {
	return arr.some((pair) => areMessungPairsEqual(pair, target));
}
//#endregion
//#region src/messprotokolle/components/Messungen.tsx
var Messungen = ({ typ, dictMessungen, numbers, toggleMessung }) => {
	const [messstelle] = numbers;
	const messungen = Object.values(dictMessungen);
	const { data, isFetching, isPending } = useQuery({
		queryKey: protokollMessungenKeys.typ_messstelle(typ, messstelle),
		queryFn: () => fetchMessungenServerFn({ data: {
			typ,
			messstelle
		} })
	});
	return /* @__PURE__ */ jsx(SelectValue, {
		label: /* @__PURE__ */ jsxs("span", { children: ["Messungen", messstelle === void 0 || messstelle === null ? "" : /* @__PURE__ */ jsxs("span", { children: [
			" ",
			"von ",
			/* @__PURE__ */ jsx("strong", { children: messstelle })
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
//#endregion
//#region src/messprotokolle/components/UserActions.tsx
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
var UserActions = ({ typ, region, numbers, dictMessungen, dictPdfOrders, resetMessungen, reset }) => {
	const dictPdfOrdersFailed = Object.fromEntries(Object.entries(dictPdfOrders).filter(([_, v]) => v === "PROCESSING_FAILED"));
	const dictPdfOrdersNotFailed = Object.fromEntries(Object.entries(dictPdfOrders).filter(([_, v]) => v !== "PROCESSING_FAILED"));
	const somePdfsNotYetCreated = Object.keys(dictPdfOrdersNotFailed).length > 0;
	const dictMessungenNotFailed = Object.fromEntries(Object.entries(dictMessungen).filter(([k, _]) => !(k in dictPdfOrdersFailed)));
	const messungenNotFailed = Object.values(dictMessungenNotFailed);
	const hasNoSelection = messungenNotFailed.length === 0;
	const hasNoInput = region === null && numbers.length === 0 && hasNoSelection;
	const downloadDisabled = hasNoSelection || somePdfsNotYetCreated;
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-3 text-[17px]",
		children: [
			/* @__PURE__ */ jsxs(Button, {
				disabled: downloadDisabled,
				variant: "outline",
				className: `justify-start w-full text-[17px] ${cssCursor(downloadDisabled)}`,
				onClick: () => downloadAll(typ || "DMS", messungenNotFailed),
				children: [somePdfsNotYetCreated ? /* @__PURE__ */ jsx(Loader2, { className: "mr-2 h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsx(DownloadIcon, { className: "mr-2 h-4 w-4" }), "Alle downloaden"]
			}),
			/* @__PURE__ */ jsx(Separator, {
				orientation: "horizontal",
				className: "v-auto self-stretch"
			}),
			/* @__PURE__ */ jsxs(Button, {
				disabled: hasNoSelection,
				variant: "outline",
				className: `justify-start w-full text-[17px] ${cssCursor(hasNoSelection)}`,
				onClick: () => resetMessungen(),
				children: [/* @__PURE__ */ jsx(X, { className: "mr-2 h-4 w-4" }), "Auswahl löschen"]
			}),
			/* @__PURE__ */ jsxs(Button, {
				variant: "outline",
				disabled: hasNoInput,
				className: `justify-start w-full text-[17px] ${cssCursor(hasNoInput)}`,
				onClick: () => reset(),
				children: [/* @__PURE__ */ jsx(Trash2, { className: "mr-2 h-4 w-4" }), "Alle Eingaben löschen"]
			})
		]
	});
};
//#endregion
//#region src/messprotokolle/components/DmsSdmMessprotokolleSelectionForm.tsx
function DmsSdmMessprotokolleSelectionForm() {
	const selectionState = useDmsSdmMessprotokolleStore();
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col gap-6 p-6 bg-muted/20 min-h-[calc(100vh-4rem)] rounded-xl border",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-2xl font-bold mb-4",
				children: "Messprotokolle als PDF"
			}),
			/* @__PURE__ */ jsx(SelectionDmsSdmDistanzAndRegionCard, {
				typ: selectionState.typ,
				region: selectionState.region,
				setTyp: selectionState.setTyp,
				setRegion: selectionState.setRegion,
				withDistanz: false
			}),
			/* @__PURE__ */ jsxs("main", {
				className: "flex flex-col lg:flex-row gap-6",
				children: [
					/* @__PURE__ */ jsxs(Card, {
						className: "shadow-md w-120 flex-none gap-0",
						children: [/* @__PURE__ */ jsx(CardHeader, {
							className: "py-4 border-b mb-4",
							children: /* @__PURE__ */ jsx(CardTitle, {
								className: "text-xl",
								children: "Messungen auswählen"
							})
						}), /* @__PURE__ */ jsxs(CardContent, {
							className: "pt-2 flex flex-row items-start justify-center gap-8 font-narrow",
							children: [
								/* @__PURE__ */ jsx(Messstellen, {
									typ: selectionState.typ,
									region: selectionState.region,
									numbers: selectionState.numbers,
									setNumber: selectionState.setNumber
								}),
								/* @__PURE__ */ jsx(Separator, {
									orientation: "vertical",
									className: "h-auto self-stretch"
								}),
								/* @__PURE__ */ jsx(Messungen, {
									typ: selectionState.typ,
									dictMessungen: selectionState.dictMessungen,
									numbers: selectionState.numbers,
									toggleMessung: selectionState.toggleMessung
								})
							]
						})]
					}),
					/* @__PURE__ */ jsxs(Card, {
						className: "shadow-md w-120 flex-none gap-2",
						children: [/* @__PURE__ */ jsx(CardHeader, {
							className: "py-4 border-b mb-4",
							children: /* @__PURE__ */ jsxs(CardTitle, {
								className: "text-xl",
								children: ["Ausgewählte Messungen ", selectionState.typ]
							})
						}), /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx(MessungenUrlsTreeView, {
							typ: selectionState.typ,
							groupedMessungen: selectionState.groupedMessungen,
							dictPdfOrders: selectionState.dictPdfOrders,
							unselectMessung: selectionState.unselectMessung
						}) })]
					}),
					/* @__PURE__ */ jsxs(Card, {
						className: "shadow-md h-fit gap-2",
						children: [/* @__PURE__ */ jsx(CardHeader, {
							className: "py-4 border-b mb-4",
							children: /* @__PURE__ */ jsx(CardTitle, {
								className: "text-xl",
								children: "Aktionen"
							})
						}), /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx(UserActions, {
							typ: selectionState.typ,
							region: selectionState.region,
							numbers: selectionState.numbers,
							dictMessungen: selectionState.dictMessungen,
							dictPdfOrders: selectionState.dictPdfOrders,
							resetMessungen: selectionState.resetMessungen,
							reset: selectionState.reset
						}) })]
					})
				]
			})
		]
	});
}
//#endregion
//#region src/routes/messprotokolle.index.tsx?tsr-split=component
function DmsSdmPdfsComponent() {
	return /* @__PURE__ */ jsx(DmsSdmMessprotokolleSelectionForm, {});
}

//#endregion
export { DmsSdmPdfsComponent as component };
