import { o as __toESM } from "../_runtime.mjs";
import { B as require_react, l as SwitchThumb, u as SwitchRoot, z as require_jsx_runtime } from "../_libs/@base-ui/react+[...].mjs";
import { n as createServerFn } from "./ssr.mjs";
import { n as require_dayjs_min, t as require_customParseFormat } from "../_libs/dayjs.mjs";
import { o as dayDateFormatForUI } from "./pdfPaths-Caaon_X0.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as authMiddleware } from "./authMiddleware-gtUzO4SW.mjs";
import { t as convertDateToFormattedString } from "./formatDate-BOZit2zY.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { _ as Calendar, t as X } from "../_libs/lucide-react.mjs";
import { C as cn, i as convertToStringOrEmptyString, w as createSsrRpc } from "./router-Bx2yZgEC.mjs";
import { n as Page, r as PageHeadline, t as Main } from "./PageHeadline-BRCViLJs.mjs";
import { c as InputGroupAddon, d as SelectionDmsSdmDistanzAndRegion, f as SelectionDmsSdmDistanzAndRegionCard, l as InputGroupButton, s as InputGroup, u as InputGroupInput } from "./command-nc6eZhj9.mjs";
import { t as de } from "../_libs/date-fns.mjs";
import { t as Calendar$1 } from "./calendar-Vd2gCn-E.mjs";
import { a as PopoverTrigger, c as TableCell, d as TableHeader, f as TableRow, n as PopoverContent, o as Table, s as TableBody, t as Popover$1, u as TableHead } from "./table-DyLdWUqc.mjs";
import { a as LoadingError, c as UserActionsCard, i as LoadingData, n as BasicDistanzstellenRange, o as SelectionCard, r as BasicMessstellenRange, s as UserActions, t as AuswahlErgebnisCard } from "./LoadingError-CizJP6Pp.mjs";
import { t as protokollMessstellenKeys } from "./queryKeys-CkSkxfhI.mjs";
import { i as create, n as persist, r as subscribeWithSelector, t as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/listen-messwerte-DwJKwTMS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_dayjs_min = /* @__PURE__ */ __toESM(require_dayjs_min());
var import_customParseFormat = /* @__PURE__ */ __toESM(require_customParseFormat());
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		"data-slot": "label",
		className: cn("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", className),
		...props
	});
}
var fieldVariants = cva("group/field flex w-full gap-2 data-[invalid=true]:text-destructive", {
	variants: { orientation: {
		vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
		horizontal: "flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
		responsive: "flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px"
	} },
	defaultVariants: { orientation: "vertical" }
});
function Field({ className, orientation = "vertical", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "group",
		"data-slot": "field",
		"data-orientation": orientation,
		className: cn(fieldVariants({ orientation }), className),
		...props
	});
}
function FieldLabel({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
		"data-slot": "field-label",
		className: cn("group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-data-checked:border-primary/30 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border *:data-[slot=field]:p-2.5 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10", "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col", className),
		...props
	});
}
import_dayjs_min.default.extend(import_customParseFormat.default);
var DATE_FORMAT = "DD.MM.YYYY";
function DatePickerInput({ label, value: valueProp, onChange, className }) {
	const [open, setOpen] = import_react.useState(false);
	const [date, setDate] = import_react.useState(valueProp || void 0);
	const [month, setMonth] = import_react.useState(valueProp || void 0);
	const [value, setValue] = import_react.useState(dayDateFormatForUI(valueProp));
	import_react.useEffect(() => {
		const d = valueProp || void 0;
		setDate(d);
		setValue(dayDateFormatForUI(valueProp));
		if (d) setMonth(d);
	}, [valueProp]);
	const id = (0, import_react.useId)();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
		className: cn("mx-auto w-48", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldLabel, {
			htmlFor: id,
			className: "text-[14px] pl-1",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputGroup, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputGroupInput, {
			id,
			value,
			placeholder: "DD.MM.YYYY",
			onChange: (e) => {
				const inputValue = e.target.value;
				setValue(inputValue);
				if (!inputValue) {
					setDate(void 0);
					onChange(null);
					return;
				}
				const parsedDate = (0, import_dayjs_min.default)(inputValue, DATE_FORMAT, "de");
				if (parsedDate.isValid()) {
					const d = parsedDate.toDate();
					setDate(d);
					setMonth(d);
					onChange(d);
				}
			},
			onKeyDown: (e) => {
				if (e.key === "ArrowDown") {
					e.preventDefault();
					setOpen(true);
				}
			}
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputGroupAddon, {
			align: "inline-end",
			children: [value && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputGroupButton, {
				variant: "ghost",
				size: "icon-xs",
				"aria-label": "Clear date",
				onClick: () => {
					setDate(void 0);
					setValue("");
					onChange(null);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Clear date"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover$1, {
				open,
				onOpenChange: setOpen,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputGroupButton, {
					variant: "ghost",
					size: "icon-xs",
					"aria-label": "Select date",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Select date"
					})]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
					className: "w-auto overflow-hidden p-0",
					align: "end",
					alignOffset: -8,
					sideOffset: 10,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
						mode: "single",
						selected: date,
						month,
						onMonthChange: setMonth,
						locale: de,
						onSelect: (selectedDate) => {
							const d = selectedDate || void 0;
							setDate(d);
							setValue(dayDateFormatForUI(d));
							if (d) setMonth(d);
							onChange(selectedDate || null);
							setOpen(false);
						}
					})
				})]
			})]
		})] })]
	});
}
function Switch$1({ className, size = "default", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchRoot, {
		"data-slot": "switch",
		"data-size": size,
		className: cn("peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50", className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, {
			"data-slot": "switch-thumb",
			className: "pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] dark:data-checked:bg-primary-foreground group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 dark:data-unchecked:bg-foreground"
		})
	});
}
var useListenMesswerteStore = create()(subscribeWithSelector(persist((set, get) => ({
	messtyp: null,
	region: null,
	von: null,
	bis: null,
	fromDate: /* @__PURE__ */ new Date(),
	withWeginformation: true,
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
	setMitWeginformation: (checked) => {
		set({ withWeginformation: checked });
		return checked;
	},
	resetAuswahl: () => {
		set({
			von: null,
			bis: null,
			fromDate: null
		});
	},
	reset: () => set({
		messtyp: null,
		region: null,
		von: null,
		bis: null,
		fromDate: null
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
var fetchMesswerteDistanzstellenForRegionServerFn = createServerFn().middleware([authMiddleware]).validator((options) => options).handler(createSsrRpc("33e0bd59b4ed6d8914d772e0fd6410252732b9c7580e08953b81236a4e2accb8"));
var fetchMesswerteDistanzStellenForRangeServerFn = createServerFn().middleware([authMiddleware]).validator((distanzstellenRangeWithRegionAndFromDate) => distanzstellenRangeWithRegionAndFromDate).handler(createSsrRpc("09262ffce412b255352717eb656a18844f3b2db0033c145aed832a6ff7e12562"));
var fetchMesswerteMessstellenForRangeServerFn = createServerFn().middleware([authMiddleware]).validator((messstellenRangeWithRegionAndFromDate) => messstellenRangeWithRegionAndFromDate).handler(createSsrRpc("3008a9f8bf03674b1b5f0172d827ef4b8e5e1450933b533bfeea9778b6de8803"));
var fetchMesswerteMessstellenForRegionServerFn = createServerFn().middleware([authMiddleware]).validator((options) => options).handler(createSsrRpc("911977916f483787612af74bc3ecf716981166ec40d1121edf4c85d25e214470"));
var MesswertDistanzstellenRange = ({ messtyp, region, von, bis, setVon, setBis }) => {
	const { data: distanzstellen, isFetching, isPending } = useQuery({
		queryKey: protokollMessstellenKeys.messtyp_region("fetchMesswerteDistanzstellenForRegionServerFn", messtyp, region),
		queryFn: () => fetchMesswerteDistanzstellenForRegionServerFn({ data: { region } })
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
var MesswertMessstellenRange = ({ messtyp, region, von, bis, setVon, setBis }) => {
	const { data: messstellen, isFetching, isPending } = useQuery({
		queryKey: protokollMessstellenKeys.messtyp_region("fetchMesswerteMessstellenForRegionServerFn", messtyp, region),
		queryFn: () => fetchMesswerteMessstellenForRegionServerFn({ data: {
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
var SelectedMesswerteDistanz = (distanzstellenRangeWithRegionAndFromDate) => {
	const { data, isPending, error } = useQuery({
		queryKey: protokollMessstellenKeys.messtyp_range("fetchMesswerteDistanzStellenForRangeServerFn", distanzstellenRangeWithRegionAndFromDate),
		queryFn: () => fetchMesswerteDistanzStellenForRangeServerFn({ data: distanzstellenRangeWithRegionAndFromDate })
	});
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingData, {});
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingError, { message: error.message });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
		"Messstelle",
		"Datum",
		"km",
		"Bemerkungen"
	].map((title) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
		className: `font-bold ${title !== "Bemerkungen" ? "text-center" : ""}`,
		children: title
	}, title)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [data?.map((row, index) => {
		const datumValue = convertDateToFormattedString(row.Datum, "n/a", false);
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
var SelectedMesswerteDmsOrSdm = (messstellenRangeWithRegionAndFromDate) => {
	const { data, isPending, error } = useQuery({
		queryKey: protokollMessstellenKeys.messtyp_range("fetchMesswerteMessstellenForRangeServerFn", messstellenRangeWithRegionAndFromDate),
		queryFn: () => fetchMesswerteMessstellenForRangeServerFn({ data: messstellenRangeWithRegionAndFromDate })
	});
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingData, {});
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingError, { message: error.message });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: [
		"Messstelle",
		"MessdatumUhrzeit",
		"Mess-Anlass",
		"Bemerkungen"
	].map((title) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
		className: `font-bold ${["Messstelle", "MessdatumUhrzeit"].includes(title) ? "text-center" : ""}`,
		children: title
	}, title)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [data?.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: "text-center",
			children: row.Messstelle
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
			className: "text-center",
			children: convertDateToFormattedString(row.MessdatumUhrzeit, "n/a", false)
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
function ListenMesswerte() {
	const selectionState = useListenMesswerteStore();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeadline, { children: "Listen Messwerte als PDF" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectionDmsSdmDistanzAndRegionCard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectionDmsSdmDistanzAndRegion, {
			messtyp: selectionState.messtyp,
			withDistanz: true,
			region: selectionState.region,
			setMesstyp: selectionState.setMesstyp,
			setRegion: selectionState.setRegion
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Main, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectionCard, {
				messtyp: selectionState.messtyp,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatePickerInput, {
						label: "Ab Datum",
						value: selectionState.fromDate,
						onChange: selectionState.setFromDate,
						className: "w-75"
					}) }),
					selectionState.messtyp === "Distanz" ? "" : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center space-x-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
							id: "mit-weginformation",
							checked: selectionState.withWeginformation,
							onCheckedChange: (checked) => selectionState.setMitWeginformation(checked)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "mit-weginformation",
							children: "Mit Weginformationen"
						})]
					}),
					selectionState.messtyp === "Distanz" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MesswertDistanzstellenRange, {
						messtyp: selectionState.messtyp,
						region: selectionState.region,
						von: selectionState.von,
						bis: selectionState.bis,
						fromDate: selectionState.fromDate,
						setVon: selectionState.setVon,
						setBis: selectionState.setBis,
						setFromDate: selectionState.setFromDate
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MesswertMessstellenRange, {
						messtyp: selectionState.messtyp,
						region: selectionState.region,
						von: selectionState.von,
						bis: selectionState.bis,
						fromDate: selectionState.fromDate,
						setVon: selectionState.setVon,
						setBis: selectionState.setBis,
						setFromDate: selectionState.setFromDate
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuswahlErgebnisCard, {
				messtyp: selectionState.messtyp,
				nullwerteOderProtokollwerte: "Messwerte",
				children: selectionState.messtyp === "Distanz" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectedMesswerteDistanz, {
					messtyp: selectionState.messtyp,
					von: selectionState.von,
					bis: selectionState.bis,
					fromDate: selectionState.fromDate,
					region: selectionState.region
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectedMesswerteDmsOrSdm, {
					messtyp: selectionState.messtyp,
					von: selectionState.von,
					bis: selectionState.bis,
					fromDate: selectionState.fromDate,
					region: selectionState.region
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserActionsCard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserActions, {
				nullwerteOrMesswerte: "messwerte",
				messtyp: selectionState.messtyp,
				region: selectionState.region,
				von: selectionState.von,
				bis: selectionState.bis,
				fromDate: selectionState.fromDate,
				withWeginformation: selectionState.withWeginformation,
				resetAuswahl: selectionState.resetAuswahl,
				reset: selectionState.reset,
				payloadType: "PayloadListeMesswerte"
			}) })
		] })
	] });
}
var SplitComponent = ListenMesswerte;
//#endregion
export { SplitComponent as component };
