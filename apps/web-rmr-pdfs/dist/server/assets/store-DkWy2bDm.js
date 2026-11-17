import { t as addJobToQueue3ServerFn, n as createKeyForMessprotokoll } from "./queue3-B0xkjKI3.js";
import "./date-gsUn4wvx.js";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat.js";
import { create } from "zustand";
import { createJSONStorage, persist, subscribeWithSelector } from "zustand/middleware";
import "dayjs/locale/de.js";
//#region src/messprotokolle/store/handleMessungProps.ts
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
//#endregion
//#region src/utils/date.ts
dayjs.extend(customParseFormat);
dayjs.locale("de");
/**
* Converts a given date to an ISO string format with optional milliseconds and timezone offset.
*
* If option.withTimezone is false, the result is a local ISO string without timezone offset.
*
* @param {Date|string} [date=new Date()] - The date to be formatted. Accepts a Date object or an ISO string.
* @param {Object} [options={ withMilliseconds: false, withTimezone: false }] - Formatting options for the output string.
* @param {boolean} [options.withMilliseconds=false] - Determines whether milliseconds should be included in the output.
* @param {boolean} [options.withTimezone=true] - Determines whether the timezone offset should be included in the output.
* @return {string} The formatted ISO string representing the date, adjusted based on the specified options.
*/
function toLocalISOStringWithOffset(date = /* @__PURE__ */ new Date(), options = {
	withMilliseconds: false,
	withTimezone: false
}) {
	const { withMilliseconds = false, withTimezone = true } = options;
	const postfix = withTimezone ? "Z" : "";
	const formatString = withMilliseconds ? `YYYY-MM-DDTHH:mm:ss.SSS${postfix}` : `YYYY-MM-DDTHH:mm:ss${postfix}`;
	return dayjs(date).format(formatString);
}
//#endregion
//#region src/messprotokolle/store/observer.ts
function observeStore(store) {
	return store.subscribe((state) => state.dictMessungen, async (_current, _previous) => {
		const latestMessungSelected = store.getState().latestMessungSelected;
		if (latestMessungSelected === null || typeof latestMessungSelected === "undefined") return;
		const keyFromMessung = createKeyFromMessungPair(latestMessungSelected);
		if (store.getState().dictPdfOrders[keyFromMessung] !== "SCHEDULED") return;
		const payload = {
			type: "PayloadMessprotokoll",
			payload: {
				dmsOrSdm: "DMS",
				messstelle: latestMessungSelected[0],
				messdatumUhrzeit: toLocalISOStringWithOffset(latestMessungSelected[1])
			}
		};
		store.getState().pdfCreationStarted(keyFromMessung);
		if ((await addJobToQueue3ServerFn({ data: payload })).status === "error") store.getState().pdfCreationFailed(keyFromMessung);
		else store.getState().pdfCreationSucceeded(keyFromMessung);
	});
}
//#endregion
//#region src/messprotokolle/store/index.ts
var useDmsSdmMessprotokolleStore = create()(subscribeWithSelector(persist((set, get) => ({
	typ: null,
	region: null,
	numbers: [],
	dictMessungen: {},
	groupedMessungen: [],
	latestMessungSelected: null,
	dictPdfOrders: {},
	setTyp: (typ) => {
		set({
			typ,
			numbers: [],
			dictMessungen: {},
			groupedMessungen: groupMessungen({}),
			dictPdfOrders: {}
		});
		return typ;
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
		typ: null,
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

//#endregion
export { useDmsSdmMessprotokolleStore as t };
