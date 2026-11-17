import { o as __toESM } from "../_runtime.mjs";
import { A as DialogPopup, B as require_react, D as DialogTitle$1, E as DialogTrigger$1, M as DialogClose$1, N as DialogBackdrop, O as DialogRoot, a as MenuPopup, c as MenuCheckboxItem, i as MenuPortal, j as DialogDescription$1, k as DialogPortal$1, n as MenuRoot, o as MenuItem, r as MenuPositioner, s as MenuCheckboxItemIndicator, t as MenuTrigger, z as require_jsx_runtime } from "../_libs/@base-ui/react+[...].mjs";
import { n as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./authMiddleware-gtUzO4SW.mjs";
import { t as require_lodash } from "../_libs/lodash.mjs";
import { t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { _ as Calendar, c as LoaderCircle, g as Check, n as Upload, o as Save, r as TriangleAlert, t as X, u as Info } from "../_libs/lucide-react.mjs";
import { a as objectType, i as numberType, n as dateType, o as stringType } from "../_libs/zod.mjs";
import { C as cn, g as TooltipTrigger, h as TooltipContent, m as Tooltip$1, n as convertTimestampToLocalForUI, r as makeDateFromYearMonthDayHourMinuteSecond, w as createSsrRpc, x as Button$1 } from "./router-Bx2yZgEC.mjs";
import { i as Separator$1, n as Page, r as PageHeadline, t as Main } from "./PageHeadline-BRCViLJs.mjs";
import { a as Input$1, i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./card-DVck6Fd2.mjs";
import { t as Calendar$1 } from "./calendar-Vd2gCn-E.mjs";
import { a as PopoverTrigger, c as TableCell, d as TableHeader, f as TableRow, i as PopoverTitle, l as TableFooter, n as PopoverContent, o as Table, r as PopoverHeader, s as TableBody, t as Popover$1, u as TableHead } from "./table-DyLdWUqc.mjs";
import { i as create, r as subscribeWithSelector } from "../_libs/zustand.mjs";
import { t as Badge } from "./badge-BW5A1-S1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/messkoffer-DlDhOIRJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lodash = /* @__PURE__ */ __toESM(require_lodash());
function Dialog$1({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogRoot, {
		"data-slot": "dialog",
		...props
	});
}
function DialogTrigger({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger$1, {
		"data-slot": "dialog-trigger",
		...props
	});
}
function DialogPortal({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPortal$1, {
		"data-slot": "dialog-portal",
		...props
	});
}
function DialogClose({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose$1, {
		"data-slot": "dialog-close",
		...props
	});
}
function DialogOverlay({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogBackdrop, {
		"data-slot": "dialog-overlay",
		className: cn("fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0", className),
		...props
	});
}
function DialogContent({ className, children, showCloseButton = true, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPopup, {
		"data-slot": "dialog-content",
		className: cn("fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className),
		...props,
		children: [children, showCloseButton && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose$1, {
			"data-slot": "dialog-close",
			render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
				variant: "ghost",
				className: "absolute top-2 right-2",
				size: "icon-sm"
			}),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "Close"
			})]
		})]
	})] });
}
function DialogHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "dialog-header",
		className: cn("flex flex-col gap-2", className),
		...props
	});
}
function DialogFooter({ className, showCloseButton = false, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-slot": "dialog-footer",
		className: cn("-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end", className),
		...props,
		children: [children, showCloseButton && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose$1, {
			render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, { variant: "outline" }),
			children: "Close"
		})]
	});
}
function DialogTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
		"data-slot": "dialog-title",
		className: cn("font-heading text-base leading-none font-medium", className),
		...props
	});
}
function DialogDescription({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
		"data-slot": "dialog-description",
		className: cn("text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground", className),
		...props
	});
}
function LegendeContent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 bg-white rounded border border-gray-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[17px]",
					children: "Die Zeile ist fehlerfrei und kann importiert werden."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 bg-red-300 rounded shrink-0" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[17px]",
						children: "Daten-/Importfehler; fehlerhafte Zellen rot gerahmt:"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-6 h-6 bg-red-500 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3.5 h-3.5 m-1.25 bg-white rounded-xs" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 bg-violet-300 rounded shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[17px]",
					children: "Messung für diese Messstelle / dieses Datum bereits vorhanden"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 bg-yellow-300 rounded shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[17px]",
					children: "Ohne Nullmessung für diese Messstelle"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 bg-gray-300 rounded shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[17px]",
					children: "Fehler ignorieren, Zeile nicht importieren"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 bg-green-200 rounded shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[17px]",
					children: "Der Daten-/Importfehler in dieser Zeile wurde korrigiert"
				})]
			})
		]
	});
}
function CardLegende() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "shadow-md w-160 flex-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
			className: "py-4 border-b mb-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-xl",
				children: "Legende"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "pt-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LegendeContent, {})
		})]
	});
}
function OverviewTable({ reduced }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-3 bg-white border border-gray-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-3 bg-green-200  shrink-0" })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Importierbare Zeilen:" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [reduced.IMPORTABLE?.length ?? 0, " Zeilen"] })
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 bg-green-200 rounded shrink-0" }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
				"Importierbare Zeilen, die vorhandene Werte ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"in der Datenbank ersetzen:"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [reduced.IMPORTABLE_REPLACE?.length ?? 0, " Zeilen"] })
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 bg-gray-300 rounded shrink-0" }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Zeilen die beim Import ausgelassen werden:" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [reduced.OMITTED?.length ?? 0, " Zeilen"] })
		] })
	] });
}
async function waitSeconds(numberOfSeconds) {
	await new Promise((resolve) => setTimeout(resolve, numberOfSeconds * 1e3));
}
function ImportDialogInnerContent({ reduced, setIsDialogOpen }) {
	const [progress, setProgress] = (0, import_react.useState)(null);
	const { mutate, isPending } = useMutation({ mutationFn: async () => {
		for await (const statusStep of runImportInSteps(reduced)) setProgress(statusStep);
	} });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OverviewTable, { reduced }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator$1, { className: "my-4" }),
			progress !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 text-sm font-medium text-blue-900",
					children: [progress[0] === "PENDING" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Import läuft...: " })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-green-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Import abgeschlossen: " })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-semibold",
						children: [
							"Zeile ",
							progress[1],
							" von insgesamt ",
							countImportable(reduced)
						]
					})]
				})
			}),
			importIsFinished(reduced, progress) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
				disabled: isPending,
				onClick: () => setIsDialogOpen(false),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}), "Fertig mit importieren! Schließen"]
			}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
					disabled: isPending,
					onClick: () => mutate(reduced),
					children: [isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {}), "Import starten"]
				}),
				"\xA0 \xA0",
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
					disabled: isPending,
					variant: "secondary",
					onClick: () => setIsDialogOpen(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}), "Nicht importieren"]
				})
			] })
		]
	});
}
async function* runImportInSteps(reduced) {
	console.log("Import started", reduced);
	let counter = 0;
	for await (const [status, _elem] of iterateReduced(reduced)) {
		if (status === "PENDING") counter++;
		yield [status, counter];
	}
	console.log("Import finished", reduced);
}
async function* iterateReduced(reduced) {
	for (const elem of reduced.IMPORTABLE ?? []) {
		yield ["PENDING", elem];
		await waitSeconds(2);
		yield ["FINISHED", elem];
		await waitSeconds(2);
	}
	for (const elem of reduced.IMPORTABLE_REPLACE ?? []) {
		yield ["PENDING", elem];
		await waitSeconds(2);
		yield ["FINISHED", elem];
		await waitSeconds(2);
	}
}
function countImportable(reduced) {
	return (reduced.IMPORTABLE ?? []).length + (reduced.IMPORTABLE_REPLACE ?? []).length;
}
function importIsFinished(reduced, current) {
	if (current === null) return false;
	const [pendingOrFinished, count] = current;
	if (pendingOrFinished === "PENDING") return false;
	return countImportable(reduced) === count;
}
var MesskofferImportDataSchema = objectType({
	intern1: stringType().describe("intern1"),
	intern2: numberType().int().describe("intern2"),
	Messstelle: numberType().int().describe("Messstelle"),
	tagUndMonat: numberType().int().describe("Tag und Monat"),
	jahr: numberType().int().describe("Jahr"),
	stundeUndMinute: numberType().int().describe("Stunde und Minute"),
	sekunde: numberType().describe("Sekunde"),
	MessdatumUhrzeit: dateType().optional().describe("Messdatum/-Uhrzeit"),
	PersonalNr: numberType().int().describe("Personal-Nr"),
	Laengsdehnung1: numberType().describe("Längsdehnung 1"),
	Laengsdehnung2: numberType().describe("Längsdehnung 2"),
	Laengsdehnung3: numberType().describe("Längsdehnung 3"),
	Laengsdehnung4: numberType().describe("Längsdehnung 4"),
	Umfangsdehnung1: numberType().describe("Umfangsdehnung 1"),
	Umfangsdehnung4: numberType().describe("Umfangsdehnung 4"),
	IsowertLaengsdehnung1: numberType().describe("Iso-Längsdehnung 1"),
	IsowertLaengsdehnung2: numberType().describe("Iso-Längsdehnung 2"),
	IsowertLaengsdehnung3: numberType().describe("Iso-Längsdehnung 3"),
	IsowertLaengsdehnung4: numberType().describe("Iso-Längsdehnung 4"),
	IsowertUmfangsdehnung1: numberType().describe("Iso-Umfangsdehnung 1"),
	IsowertUmfangsdehnung4: numberType().describe("Iso-Umfangsdehnung 4"),
	Feuchte: numberType().describe("Feuchte"),
	Temperatur: numberType().describe("Temperatur")
});
var BASIC_DATEIMPORT_FIELDS = [
	"jahr",
	"tagUndMonat",
	"stundeUndMinute",
	"sekunde"
];
var BASIC_DATEIMPORT_FIELDS_DESCRIPTIONS = BASIC_DATEIMPORT_FIELDS.reduce((acc, field) => {
	acc[field] = MesskofferImportDataSchema.shape[field].description;
	return acc;
}, {});
var disabledFieldsInRows = [
	"intern1",
	"intern2",
	"jahr",
	"stundeUndMinute",
	"sekunde",
	"tagUndMonat",
	"Feuchte"
];
var spaltenNamenVorne = [
	"Messstelle",
	"Messdatum/-Uhrzeit",
	"PersonalNr"
];
var spaltenLaengsdehnung = ["Längsdehnung", [
	1,
	2,
	3,
	4
]];
var spaltenUmfangsdehnung = ["Umfangsdehnung", [1, 4]];
var spaltenIsoLaengsdehnung = ["Iso-Längsdehnung", [
	1,
	2,
	3,
	4
]];
var spaltenIsoUmfangsdehnung = ["Iso-Umfangsdehnung", [1, 4]];
var spaltenNamenHinten = ["Temperatur"];
spaltenNamenVorne.length + spaltenLaengsdehnung[1].length + spaltenUmfangsdehnung[1].length + spaltenIsoLaengsdehnung[1].length + spaltenIsoUmfangsdehnung[1].length + spaltenNamenHinten.length;
var keysAndHeadersOfMesskofferImportDataSchema = Object.entries(MesskofferImportDataSchema.shape).map(([key, value]) => [key, value._def.description ?? "xx"]).filter(([key, _]) => key !== void 0 && !disabledFieldsInRows.includes(key));
function ImportStatusIcon({ toBeIgnored }) {
	return toBeIgnored === "IMPORT" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : toBeIgnored === "OMIT" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { "data-icon": "inline-start" });
}
var importColor = "bg-green-100";
var importColorHead = "bg-green-200";
var omitColor = "bg-gray-100";
var omitColorHead = "bg-gray-200";
function IdenticalMessstelleUndDatumErrorCell({ color, importData, error, onToBeIgnoredChanged, toBeIgnored }) {
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
		className: `text-center border border-border ${color}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog$1, {
			open: isOpen,
			onOpenChange: setIsOpen,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, { render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IdenticalMessstelleUndDatumErrorButton, { toBeIgnored }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyDialogContent, {
				importData,
				error,
				toBeIgnored,
				onToBeIgnoredChanged,
				isOpen
			})]
		})
	});
}
function IdenticalMessstelleUndDatumErrorButton(props) {
	if (props.toBeIgnored === "IMPORT") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip$1, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, { render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyButton, { ...props }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, { children: "Diese Datenzeile wird importiert und ersetzt den entsprechenden vorhandenen Eintrag." })] });
	if (props.toBeIgnored === "OMIT") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip$1, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, { render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyButton, { ...props }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, { children: "Diese Datenzeile wird nicht importiert." })] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyButton, { ...props });
}
function MyDialogContent({ importData, error, onToBeIgnoredChanged, toBeIgnored, isOpen }) {
	const { identicalMessstellenAndMessdatumUhrzeit } = error;
	const [action, setAction] = (0, import_react.useState)(toBeIgnored);
	(0, import_react.useEffect)(() => {
		if (isOpen && toBeIgnored) setAction(toBeIgnored);
	}, [isOpen, toBeIgnored]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
		className: "max-w-[75vw] sm:max-w-250 h-[75vh] flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Messung vorhanden" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Für diese Messstelle und dieses Datum ist bereits ein Eintrag in der Datenbank vorhanden (auf die Minute genau identisch)." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Bitte wählen Sie aus:" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					type: "a",
					className: "list-[lower-alpha] list-inside space-y-1 marker:font-bold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Importieren:" }), " Diese Messung wird in die Datenbank importiert und ersetzt den entsprechenden vorhandenen Eintrag."] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Vorhandenen Datensatz behalten:" }), " Diese Messung wird ignoriert und nicht in die Datenbank importiert."] })]
				})
			] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyTable, {
				importData,
				identicalMessstellenAndMessdatumUhrzeit,
				action,
				setAction
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, {
				className: "sm:justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
					disabled: action === toBeIgnored,
					render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
						variant: action === null ? "outline" : "default",
						className: action === null ? "" : "bg-blue-600 hover:bg-blue-700"
					}),
					onClick: () => onToBeIgnoredChanged(action),
					children: "Auswahl übernehmen"
				})
			})
		]
	});
}
function MyTable({ importData, identicalMessstellenAndMessdatumUhrzeit, action, setAction }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
		className: "w-full",
		containerClassName: "rounded-md border overflow-auto flex-1 min-h-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
				className: "sticky top-0 bg-popover z-10 [&_th]:sticky [&_th]:top-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
					className: "border-b bg-muted/50",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "px-4 py-2 text-left font-medium bg-popover",
							children: "Feldname"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: cn("px-4 py-2 text-left font-medium bg-popover", action === "IMPORT" && importColorHead),
							children: "Import-Datensatz"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: cn("px-4 py-2 text-left font-medium bg-popover", action === "OMIT" && omitColorHead),
							children: "Vorhandener Datensatz (Datenbank)"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: Object.values(keysAndHeadersOfMesskofferImportDataSchema).map(([key, header]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
				className: "border-b last:border-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "px-4 py-2 font-medium",
						children: header
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: `px-4 py-2 ${action === "IMPORT" ? importColor : ""}`,
						children: fixContent(importData[key])
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: `px-4 py-2 ${action === "OMIT" ? omitColor : ""}`,
						children: fixContent(identicalMessstellenAndMessdatumUhrzeit[key])
					})
				]
			}, key)) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableFooter, {
				className: "sticky bottom-0 bg-popover z-10 [&_td]:sticky [&_td]:bottom-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { className: "px-4 py-2 font-medium bg-popover" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: cn("px-4 py-2 font-medium bg-popover", action === "IMPORT" && importColor),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
							variant: action === "IMPORT" ? "default" : "outline",
							onClick: () => setAction(action === "IMPORT" ? null : "IMPORT"),
							children: "Importieren"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: cn("px-4 py-2 font-medium bg-popover", action === "OMIT" && omitColor),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
							variant: action === "OMIT" ? "default" : "outline",
							onClick: () => setAction(action === "OMIT" ? null : "OMIT"),
							children: "Vorhandenen Datensatz behalten"
						})
					})
				] })
			})
		]
	});
}
function fixContent(contentValue) {
	if (contentValue === null || contentValue === void 0) return "";
	if (typeof contentValue === "string" || typeof contentValue === "number") return contentValue.toString();
	try {
		return convertTimestampToLocalForUI(contentValue);
	} catch (_error) {
		return "???";
	}
}
function MyButton(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
		variant: "outline",
		...props,
		className: cn("text-center rounded-full bg-white hover:bg-gray-100 cursor-pointer shadow-xs", props.className, props.toBeIgnored === "IMPORT" ? "bg-green-200" : ""),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportStatusIcon, { toBeIgnored: props.toBeIgnored }), " Messung vorhanden"]
	});
}
var selectMessstellenWithoutNullwerteDMSServerFn = createServerFn().middleware([authMiddleware]).validator((messstellen) => messstellen).handler(createSsrRpc("d4a575eee36e480a1c24e4229d5dcfef1c916908db8e182e957b38fd25797cdf"));
var serverFnSelectDmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit = createServerFn().middleware([authMiddleware]).validator((selectMessungen) => selectMessungen).handler(createSsrRpc("c11d92c2ba2dcefce62327010474acf1f91fcdeb96ac66ebe7b6e3e129fcb89b"));
async function checkForMessstelleUndDatumVorhanden(rows, errors) {
	const startListe = import_lodash.default.zip(rows, errors).map(([row, error]) => {
		if (import_lodash.default.isNil(error)) return row ?? null;
		return null;
	});
	const batches = import_lodash.default.chunk(startListe, 10);
	let dmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit = [];
	for (const batch of batches) {
		const batchResult = await serverFnSelectDmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit({ data: batch });
		dmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit = [...dmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit, ...batchResult];
	}
	const newErrors = dmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit.map((val) => import_lodash.default.isNil(val) ? null : { identicalMessstellenAndMessdatumUhrzeit: val });
	return [rows, import_lodash.default.zip(errors, newErrors).map(([existingError, newError]) => import_lodash.default.isNil(newError) ? existingError : newError)];
}
async function checkForOhneNullmessung(parsedRows, errors) {
	const messstellenWithoutNullwerteDMS = await selectMessstellenWithoutNullwerteDMSServerFn({ data: import_lodash.default.zip(parsedRows, errors).filter(([_row, error]) => import_lodash.default.isNil(error)).map(([row, _error]) => row?.Messstelle).filter((messstelle) => !import_lodash.default.isNil(messstelle)) });
	if (messstellenWithoutNullwerteDMS.size) {
		const newErrors = [...errors];
		parsedRows.forEach((row, index) => {
			const { Messstelle } = row;
			if (messstellenWithoutNullwerteDMS.has(Messstelle)) newErrors[index] = { messstelleWithoutNullwerteDMS: Messstelle };
		});
		return [parsedRows, newErrors];
	} else return [parsedRows, errors];
}
var createMesskofferDataTableStore = (initialState) => create()(subscribeWithSelector((set, get) => ({
	rows: initialState?.rows ?? [],
	errors: initialState?.errors ?? [],
	fixedErrorRows: initialState?.fixedErrorRows ?? [],
	ignoredErrorRows: initialState?.ignoredErrorRows ?? [],
	setRows: (rows) => set({ rows }),
	setErrors: (errors) => set({ errors }),
	setFixedErrorRows: (fixedErrorRows) => set({ fixedErrorRows }),
	setIgnoredErrorRows: (ignoredErrorRows) => set({ ignoredErrorRows }),
	updateFixedErrorRows: (rowIndex, isFixed) => set((state) => {
		const newFixedErrorRows = [...state.fixedErrorRows];
		newFixedErrorRows[rowIndex] = isFixed;
		return { fixedErrorRows: newFixedErrorRows };
	}),
	updateIgnoredErrorRows: (rowIndex, toBeIgnored) => set((state) => {
		const newIgnoredErrorRows = [...state.ignoredErrorRows];
		newIgnoredErrorRows[rowIndex] = toBeIgnored;
		return { ignoredErrorRows: newIgnoredErrorRows };
	}),
	onRequestRowUpdate: async (validatedRow, rowIndex) => {
		let newRows = [...get().rows];
		newRows[rowIndex] = validatedRow;
		let newErrors = [...get().errors];
		delete newErrors[rowIndex];
		[newRows, newErrors] = await checkForOhneNullmessung(newRows, newErrors);
		[newRows, newErrors] = await checkForMessstelleUndDatumVorhanden(newRows, newErrors);
		const newFixedErrorRows = [...get().fixedErrorRows];
		newFixedErrorRows[rowIndex] = true;
		set({
			rows: newRows,
			errors: newErrors,
			fixedErrorRows: newFixedErrorRows
		});
	},
	reset: () => set({
		rows: [],
		errors: [],
		fixedErrorRows: [],
		ignoredErrorRows: []
	})
})));
var useMesskofferDataTableStore = createMesskofferDataTableStore();
function convertStringOrNumberOrDateToString(dateOrString) {
	if (!dateOrString) return "";
	else if (import_lodash.default.isString(dateOrString)) return dateOrString;
	else if (import_lodash.default.isNumber(dateOrString)) return `${dateOrString}`;
	else if (import_lodash.default.isDate(dateOrString)) return dateOrString.toLocaleString();
	else return "---";
}
function cellContent(row, key) {
	const value = row[key];
	return convertStringOrNumberOrDateToString(value);
}
function IdenticalMessstelleUndDatumErrorRow({ rowIndex, row, error }) {
	const { ignoredErrorRows, updateIgnoredErrorRows } = useMesskofferDataTableStore();
	const toBeIgnored = ignoredErrorRows[rowIndex] ?? null;
	const rowNumber = rowIndex + 1;
	const color = toBeIgnored === "OMIT" ? "bg-gray-100" : toBeIgnored === "IMPORT" ? "bg-green-100" : "bg-violet-100";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: `text-center border border-border ${color}`,
			children: rowNumber
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IdenticalMessstelleUndDatumErrorCell, {
			color,
			importData: row,
			error,
			onToBeIgnoredChanged: (newValue) => updateIgnoredErrorRows(rowIndex, newValue),
			toBeIgnored
		}),
		keysAndHeadersOfMesskofferImportDataSchema.map(([key, _]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: `text-center border border-border ${color}`,
			children: cellContent(row, key)
		}, key))
	] });
}
function DropdownMenu({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuRoot, {
		"data-slot": "dropdown-menu",
		...props
	});
}
function DropdownMenuTrigger({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuTrigger, {
		"data-slot": "dropdown-menu-trigger",
		...props
	});
}
function DropdownMenuContent({ align = "start", alignOffset = 0, side = "bottom", sideOffset = 4, className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuPositioner, {
		className: "isolate z-50 outline-none",
		align,
		alignOffset,
		side,
		sideOffset,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuPopup, {
			"data-slot": "dropdown-menu-content",
			className: cn("z-50 max-h-(--available-height) w-(--anchor-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0 data-closed:zoom-out-95", className),
			...props
		})
	}) });
}
function DropdownMenuItem({ className, inset, variant = "default", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
		"data-slot": "dropdown-menu-item",
		"data-inset": inset,
		"data-variant": variant,
		className: cn("group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive", className),
		...props
	});
}
function DropdownMenuCheckboxItem({ className, children, checked, inset, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MenuCheckboxItem, {
		"data-slot": "dropdown-menu-checkbox-item",
		"data-inset": inset,
		className: cn("relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-1.5 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
		checked,
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "pointer-events-none absolute left-2 flex items-center justify-center",
			"data-slot": "dropdown-menu-checkbox-item-indicator",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuCheckboxItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) })
		}), children]
	});
}
function ImportErrorActionCell({ color, onToBeIgnoredChanged, toBeIgnored, countIssues, onRequestRowUpdate }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
		className: `text-center border border-border ${color}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportFehlerButtonWithTooltip$1, { toBeIgnored }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyDropdownMenuContent$2, {
			countIssues,
			checked: toBeIgnored,
			onCheckedChange: onToBeIgnoredChanged,
			onRequestRowUpdate
		})] })
	});
}
function ImportFehlerButtonWithTooltip$1(props) {
	if (props.toBeIgnored) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip$1, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, { render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportFehlerButton$1, { ...props }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, { children: "Diese Datenzeile wird nicht importiert." })] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportFehlerButton$1, { ...props });
}
function ImportFehlerButton$1(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
		variant: "outline",
		...props,
		className: cn("text-center rounded-full bg-white hover:bg-gray-100 cursor-pointer shadow-xs", props.className),
		children: [
			" ",
			props.toBeIgnored ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { "data-icon": "inline-start" }),
			" ",
			"Import-Fehler"
		]
	});
}
function MyDropdownMenuContent$2({ countIssues, checked, onCheckedChange, onRequestRowUpdate }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
		className: "w-84",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-2 py-1.5 text-sm text-muted-foreground",
				children: [
					"Diese Daten-Zeile enthält ",
					countIssues,
					" ",
					countIssues === 1 ? "Feld, das " : "Felder, die ",
					"so nicht importiert werden ",
					countIssues === 1 ? "kann" : "können",
					" (rot gerahmt).",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"Bitte ",
					countIssues === 1 ? "dies" : "diese",
					" durch Eingabe korrigieren, oder die gesamte Zeile auslassen (=\xA0nicht importieren)."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
				className: "cursor-pointer",
				disabled: checked,
				onClick: onRequestRowUpdate,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), "Änderungen für diese Zeile übernehmen"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuCheckboxItem, {
				className: "cursor-pointer",
				checked,
				onCheckedChange: () => {
					onCheckedChange(!checked);
				},
				children: "Diese Zeile auslassen und nicht importieren"
			})
		]
	});
}
var ImportErrorContext = (0, import_react.createContext)(null);
function useImportErrorFromContext() {
	const context = (0, import_react.useContext)(ImportErrorContext);
	if (!context) throw new Error("useImportErrorFromContext must be used within an ImportErrorContext.Provider");
	return context;
}
function ImportIssueCellInput({ overrideValue, setOverrideValue, onBlur }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input$1, {
		className: "text-center rounded-md bg-white text-[12px] font-narrow w-20",
		value: overrideValue,
		onChange: (e) => {
			const newValue = e.target.value;
			setOverrideValue(newValue);
		},
		onBlur
	});
}
function calculateResultingDate(date, hours, minutes, seconds) {
	if (!date || Number.isNaN(date.getTime())) return;
	const resultingDate = new Date(date);
	resultingDate.setHours(Number.parseInt(hours, 10) || 0);
	resultingDate.setMinutes(Number.parseInt(minutes, 10) || 0);
	resultingDate.setSeconds(Number.parseInt(seconds, 10) || 0);
	return resultingDate;
}
var createImportIssueCellDateStore = () => create((set) => ({
	date: void 0,
	hours: "00",
	minutes: "00",
	seconds: "00",
	resultingDate: void 0,
	setDate: (date) => set((state) => ({
		date,
		resultingDate: calculateResultingDate(date, state.hours, state.minutes, state.seconds)
	})),
	setHours: (hours) => set((state) => ({
		hours,
		resultingDate: calculateResultingDate(state.date, hours, state.minutes, state.seconds)
	})),
	setMinutes: (minutes) => set((state) => ({
		minutes,
		resultingDate: calculateResultingDate(state.date, state.hours, minutes, state.seconds)
	})),
	setSeconds: (seconds) => set((state) => ({
		seconds,
		resultingDate: calculateResultingDate(state.date, state.hours, state.minutes, seconds)
	}))
}));
var defaultSelector = (state) => state;
function useImportIssueCellDateStore(selector) {
	const [useStore] = (0, import_react.useState)(() => createImportIssueCellDateStore());
	return useStore(selector ?? defaultSelector);
}
function ImportIssueCellInputForDate({ overrideValue, setOverrideValue }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const { date, hours, minutes, seconds, setDate, setHours, setMinutes, setSeconds, resultingDate } = useImportIssueCellDateStore();
	(0, import_react.useEffect)(() => {
		setDate(null);
		setHours(null);
		setMinutes(null);
		setSeconds(null);
	}, [
		setDate,
		setHours,
		setMinutes,
		setSeconds
	]);
	const updateDateTime = (newDate, newHours, newMinutes, newSeconds) => {
		if (newDate) setOverrideValue(resultingDateTime(newDate, newHours, newMinutes, newSeconds));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportIssueCellButtonForDate, { overrideValue: resultingDate?.toLocaleString() ?? (overrideValue ? String(overrideValue) : "") }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyDropdownMenuContent$1, {
			date,
			setDate: (newDate) => {
				setDate(newDate);
				updateDateTime(newDate, hours, minutes, seconds);
			},
			hours,
			setHours: (newHours) => {
				setHours(newHours);
				updateDateTime(date, newHours, minutes, seconds);
			},
			minutes,
			setMinutes: (newMinutes) => {
				setMinutes(newMinutes);
				updateDateTime(date, hours, newMinutes, seconds);
			},
			seconds,
			setSeconds: (newSeconds) => {
				setSeconds(newSeconds);
				updateDateTime(date, hours, minutes, newSeconds);
			},
			onClose: () => setOpen(false)
		})]
	});
}
function ImportIssueCellButtonForDate(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
		className: cn("text-center rounded-full bg-white hover:bg-gray-100 text-black text-[12px] font-narrow w-50 cursor:pointer shadow-xs", props.className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { "data-icon": "inline-start" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "w-3/4 truncate",
			children: props.overrideValue
		})]
	});
}
function MyDropdownMenuContent$1({ date, setDate, hours, setHours, minutes, setMinutes, seconds, setSeconds, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
		className: "flex flex-col gap-4 p-4 w-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-semibold",
								children: "Korrekturdaten:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator$1, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
								mode: "single",
								selected: date,
								onSelect: setDate,
								captionLayout: "dropdown"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-sm font-medium",
									htmlFor: "no_reference",
									children: "Zeit (HH:MM:SS)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2 items-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimeNumberInput, {
											value: hours,
											setValue: setHours,
											min: 0,
											max: 23,
											placeholder: "HH"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ":" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimeNumberInput, {
											value: minutes,
											setValue: setMinutes,
											min: 0,
											max: 59,
											placeholder: "MM"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ":" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimeNumberInput, {
											value: seconds,
											setValue: setSeconds,
											min: 0,
											max: 59,
											placeholder: "SS"
										})
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator$1, { orientation: "vertical" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OriginalDefectiveData, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator$1, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, {
				type: "button",
				variant: "outline",
				className: "w-full cursor-pointer",
				onClick: onClose,
				children: "Schließen"
			})
		]
	});
}
function resultingDateTime(newDate, newHours, newMinutes, newSeconds) {
	const dateTime = new Date(newDate);
	dateTime.setHours(Number.parseInt(newHours, 10) || 0);
	dateTime.setMinutes(Number.parseInt(newMinutes, 10) || 0);
	dateTime.setSeconds(Number.parseInt(newSeconds, 10) || 0);
	return dateTime;
}
function TimeNumberInput({ value, setValue, min, max, placeholder }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input$1, {
		type: "number",
		min: `${min}`,
		max: `${max}`,
		value,
		onChange: (e) => {
			const newValue = e.target.value;
			if (newValue === "" || Number(newValue) >= min && Number(newValue) <= max) setValue(newValue.padStart(2, "0"));
		},
		className: "w-16 text-center text-sm",
		placeholder
	});
}
function OriginalDefectiveData() {
	const { row: originalRow, error } = useImportErrorFromContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 p-4 bg-red-50 rounded-md",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-semibold",
				children: "Originale (fehlerhafte) Daten:"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator$1, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: Object.entries(BASIC_DATEIMPORT_FIELDS_DESCRIPTIONS).map(([key, description]) => {
				const cellContent = error?.[key]?.rawValue ?? originalRow?.[key] ?? "";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					className: "border border-border",
					children: [description, ":"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "border border-border",
					children: String(cellContent)
				})] }, key);
			}) }) })
		]
	});
}
function ImportIssueCell({ cellContent, issue, toBeIgnored, onOverrideValueChanged }) {
	const [overrideValue, setOverrideValue] = (0, import_react.useState)(issue?.rawValue ?? "");
	const active = !toBeIgnored && issue !== void 0;
	let color;
	if (toBeIgnored) color = issue === void 0 ? "bg-gray-100" : "bg-gray-300";
	else color = issue === void 0 ? "bg-red-100" : "bg-red-500";
	if (issue?.key === "MessdatumUhrzeit") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
		className: `text-center ${color}`,
		children: !active ? issue === void 0 ? convertStringOrNumberOrDateToString(convertStringOrNumberOrDateToString(cellContent)) : convertStringOrNumberOrDateToString(convertStringOrNumberOrDateToString(overrideValue)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportIssueCellInputForDate, {
			overrideValue,
			setOverrideValue: (val) => {
				setOverrideValue(val);
				onOverrideValueChanged(val);
			}
		})
	});
	else return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
		className: `text-center ${color}`,
		children: !active ? issue === void 0 ? convertStringOrNumberOrDateToString(cellContent) : convertStringOrNumberOrDateToString(overrideValue) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportIssueCellInput, {
			overrideValue: convertStringOrNumberOrDateToString(overrideValue),
			setOverrideValue,
			onBlur: () => onOverrideValueChanged(overrideValue)
		})
	});
}
function createEmptyMesskofferCsvRow() {
	return new Array(22).fill("");
}
function createEmptyMesskofferRawData() {
	return convertArrayOfStringsToRawDataObject(createEmptyMesskofferCsvRow());
}
function convertArrayOfStringsToRawDataObject(messkofferCsvRow) {
	return {
		intern1: messkofferCsvRow[0],
		intern2: messkofferCsvRow[1],
		Messstelle: messkofferCsvRow[2],
		tagUndMonat: messkofferCsvRow[3],
		jahr: messkofferCsvRow[4],
		stundeUndMinute: messkofferCsvRow[5],
		sekunde: messkofferCsvRow[6],
		PersonalNr: messkofferCsvRow[7],
		Laengsdehnung1: messkofferCsvRow[8],
		Laengsdehnung2: messkofferCsvRow[10],
		Laengsdehnung3: messkofferCsvRow[11],
		Laengsdehnung4: messkofferCsvRow[12],
		Umfangsdehnung1: messkofferCsvRow[9],
		Umfangsdehnung4: messkofferCsvRow[13],
		IsowertLaengsdehnung1: messkofferCsvRow[14],
		IsowertLaengsdehnung2: messkofferCsvRow[15],
		IsowertLaengsdehnung3: messkofferCsvRow[16],
		IsowertLaengsdehnung4: messkofferCsvRow[17],
		IsowertUmfangsdehnung1: messkofferCsvRow[18],
		IsowertUmfangsdehnung4: messkofferCsvRow[19],
		Feuchte: messkofferCsvRow[20],
		Temperatur: messkofferCsvRow[21]
	};
}
function parseRawRecord(rawData) {
	const unvalidatedData = {
		intern1: rawData.intern1,
		intern2: Number.parseInt(rawData.intern2, 10),
		Messstelle: Number.parseInt(rawData.Messstelle, 10),
		tagUndMonat: Number.parseInt(rawData.tagUndMonat, 10),
		jahr: Number.parseInt(rawData.jahr, 10),
		stundeUndMinute: Number.parseInt(rawData.stundeUndMinute, 10),
		sekunde: Number.parseFloat(rawData.sekunde),
		PersonalNr: Number.parseInt(rawData.PersonalNr, 10),
		Laengsdehnung1: Number.parseFloat(rawData.Laengsdehnung1),
		Laengsdehnung2: Number.parseFloat(rawData.Laengsdehnung2),
		Laengsdehnung3: Number.parseFloat(rawData.Laengsdehnung3),
		Laengsdehnung4: Number.parseFloat(rawData.Laengsdehnung4),
		Umfangsdehnung1: Number.parseFloat(rawData.Umfangsdehnung1),
		Umfangsdehnung4: Number.parseFloat(rawData.Umfangsdehnung4),
		IsowertLaengsdehnung1: Number.parseFloat(rawData.IsowertLaengsdehnung1),
		IsowertLaengsdehnung2: Number.parseFloat(rawData.IsowertLaengsdehnung2),
		IsowertLaengsdehnung3: Number.parseFloat(rawData.IsowertLaengsdehnung3),
		IsowertLaengsdehnung4: Number.parseFloat(rawData.IsowertLaengsdehnung4),
		IsowertUmfangsdehnung1: Number.parseFloat(rawData.IsowertUmfangsdehnung1),
		IsowertUmfangsdehnung4: Number.parseFloat(rawData.IsowertUmfangsdehnung4),
		Feuchte: Number.parseFloat(rawData.Feuchte),
		Temperatur: Number.parseFloat(rawData.Temperatur)
	};
	const parseResult = MesskofferImportDataSchema.safeParse(unvalidatedData);
	let data;
	const error = {};
	if (parseResult.success) data = parseResult.data;
	else {
		data = unvalidatedData;
		(parseResult.error.issues ?? []).forEach((zodIssue) => {
			const issueKey = zodIssue.path[0];
			if (typeof issueKey !== "string") throw new Error(`Unexpected error key type: ${typeof issueKey}`);
			const rawValue = rawData[issueKey];
			error[issueKey] = {
				key: issueKey,
				rawValue,
				message: zodIssue.message,
				description: "description:..."
			};
		});
	}
	data.MessdatumUhrzeit = addMessdatumUhrzeit(data, error);
	return [data, error];
}
function parsePartialRawRecord(rawData) {
	const originalKeys = Object.keys(rawData);
	const [data, error] = parseRawRecord({
		...createEmptyMesskofferRawData(),
		...rawData
	});
	const partialData = {};
	const partialError = {};
	originalKeys.forEach((key) => {
		if (data[key] !== void 0) partialData[key] = data[key];
		if (error[key] !== void 0) partialError[key] = error[key];
	});
	return [partialData, partialError];
}
function parseFileContent(text) {
	const parsedRows = [];
	const errors = [];
	text.split("\n").filter((line) => line.trim() !== "").map((line) => {
		return line.split(",").map((cell) => cell.trim());
	}).map(convertArrayOfStringsToRawDataObject).forEach((rawRecord, index) => {
		const [data, error] = parseRawRecord(rawRecord);
		parsedRows[index] = data;
		if (Object.keys(error).length) errors[index] = error;
	});
	return [parsedRows, errors];
}
function addMessdatumUhrzeit(data, error) {
	const issueKeysRelatedToMessdatumUhrzeit = [];
	for (const key in BASIC_DATEIMPORT_FIELDS) if (key in error) issueKeysRelatedToMessdatumUhrzeit.push(key);
	let result;
	const keyMessdatumUhrzeit = "MessdatumUhrzeit";
	if (issueKeysRelatedToMessdatumUhrzeit.length) error[keyMessdatumUhrzeit] = {
		key: keyMessdatumUhrzeit,
		rawValue: makeRawDataStringForMessdatumUhrzeit(data),
		message: `Fehlerhafte Werte bei: ${issueKeysRelatedToMessdatumUhrzeit.join(", ")}`,
		description: ""
	};
	else {
		const { year, month, day, hour, minute, second } = extractMessdatumValues(data);
		let isValid;
		[result, isValid] = makeDateFromYearMonthDayHourMinuteSecond({
			year,
			month,
			day,
			hour,
			minute,
			second
		});
		if (!isValid) {
			result = void 0;
			error[keyMessdatumUhrzeit] = {
				key: keyMessdatumUhrzeit,
				rawValue: makeRawDataStringForMessdatumUhrzeit(data),
				message: `Fehlerhafte Werte bei: ${issueKeysRelatedToMessdatumUhrzeit.join(", ")}`,
				description: ""
			};
		}
	}
	return result;
}
function makeRawDataStringForMessdatumUhrzeit(data) {
	const { year, month, day, hour, minute, second } = extractMessdatumValues(data);
	return `${day}.${month}.${year} ${hour}:${minute}:${second}`;
}
function extractMessdatumValues(data) {
	const { jahr: year, sekunde: second } = data;
	const day = Math.trunc(data.tagUndMonat / 100);
	return {
		year,
		month: data.tagUndMonat % 100,
		day,
		hour: Math.trunc(data.stundeUndMinute / 100),
		minute: data.stundeUndMinute % 100,
		second
	};
}
function ImportErrorRow({ rowIndex, row: originalRow, error: originalError }) {
	const { ignoredErrorRows, onRequestRowUpdate, updateIgnoredErrorRows } = useMesskofferDataTableStore();
	const toBeIgnored = ignoredErrorRows[rowIndex] ?? null;
	const [row, setRow] = (0, import_react.useState)(originalRow);
	const [error, setError] = (0, import_react.useState)(originalError);
	const [errorStateOverwritten, setErrorStateOverwritten] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		setRow(originalRow);
		setError(originalError);
	}, [originalRow, originalError]);
	const overwriteErrorState = (key, newValue) => {
		setErrorStateOverwritten({
			...errorStateOverwritten,
			[key]: newValue
		});
	};
	const rowNumber = rowIndex + 1;
	const color = toBeIgnored === "OMIT" ? "bg-gray-100" : "bg-red-100";
	const countIssues = Object.keys(error ?? {}).filter((key) => !BASIC_DATEIMPORT_FIELDS.includes(key)).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportErrorContext, {
		value: {
			row,
			error
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: `text-center border border-border ${color}`,
				children: rowNumber
			}, rowIndex),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportErrorActionCell, {
				color,
				onToBeIgnoredChanged: (newBoolean) => updateIgnoredErrorRows(rowIndex, newBoolean ? "OMIT" : null),
				toBeIgnored: toBeIgnored === "OMIT",
				countIssues,
				onRequestRowUpdate: async () => {
					const [validatedRow, newError] = validate({
						row,
						error,
						errorStateOverwritten
					});
					setRow(validatedRow);
					setError(newError);
					if (Object.keys(newError).length === 0) await onRequestRowUpdate?.(validatedRow, rowIndex);
				}
			}),
			keysAndHeadersOfMesskofferImportDataSchema.map(([key, _]) => {
				const cellContent = row[key];
				const issue = error[key];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportIssueCell, {
					cellContent,
					issue,
					toBeIgnored: toBeIgnored === "OMIT",
					onOverrideValueChanged: (val) => overwriteErrorState(key, val)
				}, key);
			})
		] })
	});
}
function validate(params) {
	const { row, error, errorStateOverwritten } = params;
	const [data, errorFromParse] = parsePartialRawRecord(errorStateOverwritten);
	const updatedRow = {
		...row,
		...data
	};
	const mergedError = mergeOldAnNewError({
		oldError: error,
		newError: errorFromParse,
		keysFromParsedState: Object.keys(data)
	});
	if (isValidDate(errorStateOverwritten.MessdatumUhrzeit)) {
		updatedRow.MessdatumUhrzeit = errorStateOverwritten.MessdatumUhrzeit;
		delete mergedError.MessdatumUhrzeit;
		disabledFieldsInRows.forEach((field) => {
			delete updatedRow[field];
			delete mergedError[field];
		});
	}
	return [updatedRow, mergedError];
}
function mergeOldAnNewError({ oldError, newError, keysFromParsedState }) {
	const oldErrorCopy = { ...oldError };
	keysFromParsedState.forEach((key) => {
		delete oldErrorCopy[key];
	});
	return {
		...oldErrorCopy,
		...newError
	};
}
function isValidDate(dateStringOrDate) {
	if (dateStringOrDate === null || dateStringOrDate === void 0) return false;
	const testDate = new Date(dateStringOrDate);
	return !Number.isNaN(testDate.getTime());
}
function WithoutNullwerteDMSErrorCell({ color, onToBeIgnoredChanged, toBeIgnored }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
		className: `text-center border border-border ${color}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportFehlerButtonWithTooltip, { toBeIgnored }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyDropdownMenuContent, {
			checked: toBeIgnored === "OMIT",
			onCheckedChange: onToBeIgnoredChanged
		})] })
	});
}
function ImportFehlerButtonWithTooltip(props) {
	if (props.toBeIgnored === "OMIT") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip$1, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, { render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportFehlerButton, { ...props }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, { children: "Diese Datenzeile wird nicht importiert." })] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportFehlerButton, { ...props });
}
function ImportFehlerButton(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
		variant: "outline",
		...props,
		className: cn("text-center rounded-full bg-white hover:bg-gray-100 cursor-pointer shadow-xs", props.className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportStatusIcon, { toBeIgnored: props.toBeIgnored }), " DMS-Nullmessung fehlt"]
	});
}
function MyDropdownMenuContent({ checked, onCheckedChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
		className: "w-84",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-2 py-1.5 text-sm text-muted-foreground",
			children: "Diese Daten-Zeile enthält eine Messstelle, für die es keine DMS-Nullmessung gibt. Bitte entweder eine DMS-Nullmessung hierfür anlegen, oder die gesamte Zeile auslassen (=\xA0nicht importieren)."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuCheckboxItem, {
			className: "cursor-pointer",
			checked,
			onCheckedChange: () => {
				onCheckedChange(!checked);
			},
			children: "Diese Zeile auslassen und nicht importieren"
		})]
	});
}
function WithoutNullwerteDMSErrorRow({ rowIndex, row }) {
	const { ignoredErrorRows, updateIgnoredErrorRows } = useMesskofferDataTableStore();
	const toBeIgnored = ignoredErrorRows[rowIndex] ?? null;
	const rowNumber = rowIndex + 1;
	const color = toBeIgnored === "OMIT" ? "bg-gray-100" : "bg-yellow-100";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: `text-center border border-border ${color}`,
			children: rowNumber
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WithoutNullwerteDMSErrorCell, {
			color,
			onToBeIgnoredChanged: (newBool) => updateIgnoredErrorRows(rowIndex, newBool ? "OMIT" : null),
			toBeIgnored
		}),
		keysAndHeadersOfMesskofferImportDataSchema.map(([key, _]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: `text-center border border-border ${color}`,
			children: cellContent(row, key)
		}, key))
	] });
}
function errorIsIdenticalMessstelleUndDatumError(error) {
	return "identicalMessstellenAndMessdatumUhrzeit" in error;
}
function errorIsWithoutNullwerteDMSError(error) {
	return "messstelleWithoutNullwerteDMS" in error;
}
function errorIsImportError(error) {
	if (errorIsWithoutNullwerteDMSError(error) || errorIsIdenticalMessstelleUndDatumError(error)) return false;
	return true;
}
function ErrorRow({ row: originalRow, rowIndex, error }) {
	if (errorIsWithoutNullwerteDMSError(error)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WithoutNullwerteDMSErrorRow, {
		row: originalRow,
		rowIndex
	}, rowIndex);
	else if (errorIsIdenticalMessstelleUndDatumError(error)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IdenticalMessstelleUndDatumErrorRow, {
		row: originalRow,
		rowIndex,
		error
	}, rowIndex);
	else if (errorIsImportError(error)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportErrorRow, {
		row: originalRow,
		rowIndex,
		error
	}, rowIndex);
	else return null;
}
function ImportOkStatusBadge({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
		variant: "outline",
		className: "text-[10pt] border border-gray-500 bg-green-100 ",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), children]
	});
}
function MesskofferDataTableRow({ row, rowIndex, isFixed }) {
	const rowNumber = rowIndex + 1;
	const classNameForTableCells = `text-center border border-border${isFixed ? " bg-green-100" : ""}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: classNameForTableCells,
			children: rowNumber
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: classNameForTableCells,
			children: isFixed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip$1, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportOkStatusBadge, { children: "Korrigiert" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, {
				alignOffset: 50,
				children: "Import-Fehler wurde korrigiert"
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportOkStatusBadge, { children: "Import möglich" })
		}),
		keysAndHeadersOfMesskofferImportDataSchema.map(([key, _]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: classNameForTableCells,
			children: cellContent(row, key)
		}, key))
	] });
}
function MesskofferDataTableBody() {
	const { rows, errors, fixedErrorRows } = useMesskofferDataTableStore();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((row, rowIndex) => {
		const errorOrNull = errors[rowIndex] ?? null;
		return errorOrNull ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorRow, {
			error: errorOrNull,
			row,
			rowIndex
		}, rowIndex) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MesskofferDataTableRow, {
			row,
			rowIndex,
			isFixed: fixedErrorRows[rowIndex] ?? false
		}, rowIndex);
	}) });
}
function MesskofferDataTableHeader() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
			className: "text-center border border-border",
			rowSpan: 2,
			children: "Zeile"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableHead, {
			className: "text-center border border-border",
			rowSpan: 2,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Fehler-Typ und" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Behandlung" })]
		}),
		spaltenNamenVorne.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
			className: "text-center border border-border",
			rowSpan: 2,
			children: name
		}, name)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
			colSpan: spaltenLaengsdehnung[1].length,
			className: "text-center border border-border",
			children: spaltenLaengsdehnung[0]
		}, spaltenLaengsdehnung[0]),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
			colSpan: spaltenUmfangsdehnung[1].length,
			className: "text-center border border-border",
			children: spaltenUmfangsdehnung[0]
		}, spaltenUmfangsdehnung[0]),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
			colSpan: spaltenIsoLaengsdehnung[1].length,
			className: "text-center border border-border",
			children: spaltenIsoLaengsdehnung[0]
		}, spaltenIsoLaengsdehnung[0]),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
			colSpan: spaltenIsoUmfangsdehnung[1].length,
			className: "text-center border border-border",
			children: spaltenIsoUmfangsdehnung[0]
		}, spaltenIsoUmfangsdehnung[0]),
		spaltenNamenHinten.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
			className: "text-center border border-border",
			rowSpan: 2,
			children: name
		}, name))
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
		spaltenLaengsdehnung[1].map((number) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: "text-center border border-border",
			children: number
		}, number)),
		spaltenUmfangsdehnung[1].map((number) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: "text-center border border-border",
			children: number
		}, number)),
		spaltenIsoLaengsdehnung[1].map((number) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: "text-center border border-border",
			children: number
		}, number)),
		spaltenIsoUmfangsdehnung[1].map((number) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: "text-center border border-border",
			children: number
		}, number))
	] })] });
}
function MesskofferDataTable() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
		className: "border-collapse border border-border",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MesskofferDataTableHeader, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MesskofferDataTableBody, {})]
	});
}
function MesskofferDateiUpload() {
	const { setRows, setErrors } = useMesskofferDataTableStore();
	const [file, setFile] = (0, import_react.useState)(null);
	const handleFileChange = (event) => {
		const selectedFile = event.target.files?.[0];
		if (selectedFile) {
			if (selectedFile.name.toLowerCase().endsWith(".dat")) {
				setFile(selectedFile);
				setRows([]);
				setErrors([]);
			} else {
				alert("Bitte wählen Sie eine .dat Datei aus.");
				event.target.value = "";
				setFile(null);
				setRows([]);
				setErrors([]);
			}
		}
	};
	const handleUpload = () => {
		if (!file) return;
		const reader = new FileReader();
		reader.onload = async (e) => {
			const text = e.target?.result;
			let [parsedRows, errors] = parseFileContent(text);
			[parsedRows, errors] = await checkForOhneNullmessung(parsedRows, errors);
			[parsedRows, errors] = await checkForMessstelleUndDatumVorhanden(parsedRows, errors);
			setRows(parsedRows);
			setErrors(errors);
		};
		reader.readAsText(file);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 w-full max-w-md",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: "messkoffer-upload",
				className: "text-[17px] font-medium",
				children: "Messkoffer-Datei auswählen (.dat)"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input$1, {
				id: "messkoffer-upload",
				type: "file",
				accept: ".dat",
				onChange: handleFileChange,
				className: "cursor-pointer"
			})]
		}), file && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-[17px] text-muted-foreground",
				children: [
					"Ausgewählt:",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-foreground",
						children: file.name
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
				onClick: handleUpload,
				className: "cursor-pointer text-[17px] w-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "mr-2 h-4 w-4" }), "Laden & Anzeigen"]
			})]
		})]
	});
}
function importRowIsImportable(importRow) {
	if (import_lodash.default.isNil(importRow.error)) return "IMPORTABLE";
	if (importRow.importOmitOrNull === "IMPORT") return "IMPORTABLE_REPLACE";
	if (importRow.importOmitOrNull === "OMIT") return "OMITTED";
	return "NOT_IMPORTABLE";
}
function makeImportRow([row, error, fixedImport, importOmitOrNull]) {
	return {
		row: row ?? null,
		error: error ?? null,
		fixedImport: fixedImport ?? false,
		importOmitOrNull: importOmitOrNull ?? null
	};
}
function MesskofferPage() {
	const { rows, reset } = useMesskofferDataTableStore();
	const [uploadKey, setUploadKey] = (0, import_react.useState)(0);
	const handleReset = () => {
		reset();
		setUploadKey((prev) => prev + 1);
	};
	const showMessdaten = rows.length > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeadline, { children: "Messkoffer" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Main, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-row gap-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "shadow-md w-160 flex-none gap-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					className: "py-4 border-b mb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-xl",
						children: "Datei mit Messkofferdaten importieren"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
					className: "pt-2 flex flex-row items-start justify-center gap-8 font-narrow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MesskofferDateiUpload, {}, uploadKey)
				})]
			}), showMessdaten && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardLegende, {})]
		}), showMessdaten && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "shadow-md w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataCardHeader, { handleReset }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MesskofferDataTable, {}) })]
		})]
	}) })] });
}
function ImportAbbrechenButton({ onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
		variant: "secondary",
		onClick,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}), "Import abbrechen"]
	});
}
function ImportierenButton({ reduced }) {
	const [isDialogOpen, setIsDialogOpen] = (0, import_react.useState)(false);
	const handleImport = () => {
		setIsDialogOpen(true);
	};
	const canNotImport = (reduced.IMPORTABLE?.length ?? 0) + (reduced.IMPORTABLE_REPLACE?.length ?? 0) === 0 || (reduced.NOT_IMPORTABLE?.length ?? 0) > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog$1, {
		open: isDialogOpen,
		onOpenChange: setIsDialogOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTrigger, {
			disabled: canNotImport,
			render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button$1, { onClick: handleImport }),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {}), "Importieren"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Import Dialog" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportDialogInnerContent, {
				reduced,
				setIsDialogOpen
			})]
		})]
	});
}
function DataCardHeader({ handleReset }) {
	const { rows, errors, fixedErrorRows, ignoredErrorRows } = useMesskofferDataTableStore();
	const reduced = import_lodash.default.zip(rows, errors, fixedErrorRows, ignoredErrorRows).map(makeImportRow).map((importRow) => [importRowIsImportable(importRow), importRow]).reduce((acc, pair) => {
		const [isImportable, importRow] = pair;
		if (!acc[isImportable]) acc[isImportable] = [];
		acc[isImportable].push(importRow);
		return acc;
	}, {});
	console.log("reduced", reduced);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
		className: "py-4 border-b mb-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-row items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "text-xl",
				children: "Vorschau der Messdaten"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "italic flex items-center gap-2",
						children: "Zum Importieren müssen alle Zeilen entweder weiss, grün oder grau sein."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover$1, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
						openOnHover: true,
						className: "cursor-pointer inline-flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-6 h-6" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
						side: "bottom",
						align: "end",
						className: "w-125 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverHeader, {
							className: "mb-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTitle, {
								className: "text-base font-semibold",
								children: "Übersicht der Zeilen"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoImprtableStatus, { reduced })]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportAbbrechenButton, { onClick: handleReset }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportierenButton, { reduced })
				]
			})]
		})
	});
}
function InfoImprtableStatus({ reduced }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-3 bg-white border border-gray-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-3 bg-green-200  shrink-0" })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Importierbare Zeilen:" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [reduced.IMPORTABLE?.length ?? 0, " Zeilen"] })
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 bg-green-200 rounded shrink-0" }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
				"Importierbare Zeilen, die vorhandene Werte ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"in der Datenbank ersetzen:"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [reduced.IMPORTABLE_REPLACE?.length ?? 0, " Zeilen"] })
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 bg-gray-300 rounded shrink-0" }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Zeilen die beim Import ausgelassen werden:" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [reduced.OMITTED?.length ?? 0, " Zeilen"] })
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-2 bg-red-300  shrink-0" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-2 bg-violet-300  shrink-0" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-2 bg-yellow-300  shrink-0" })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: "Nicht importierbare Zeilen:" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [reduced.NOT_IMPORTABLE?.length ?? 0, " Zeilen"] })
		] })
	] });
}
//#endregion
export { MesskofferPage as component };
