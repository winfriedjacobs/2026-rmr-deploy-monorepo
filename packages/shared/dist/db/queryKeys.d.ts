import type { DmsOrSdm, DmsOrSdmOrDistanz } from "../common/constants/dmsOrSdm";
import type { Region } from "../common/constants/regions";
import type { MessstellenRange } from "./dbTypes";
export declare const nullwertMessstellenKeys: {
	typ: (typ: DmsOrSdmOrDistanz) => string[];
	typ_region: (typ: DmsOrSdmOrDistanz, region: Region) => string[];
	typ_range: (
		messstellenRange: MessstellenRange,
	) => (string | number | null | undefined)[];
};
export declare const protokollMessstellenKeys: {
	typ: (typ: DmsOrSdmOrDistanz) => string[];
	typ_region: (typ: DmsOrSdmOrDistanz, region: Region) => string[];
	typ_range: (
		messstellenRange: MessstellenRange,
	) => (string | number | null | undefined)[];
};
export declare const protokollMessungenKeys: {
	typ: (typ: DmsOrSdm) => string[];
	typ_messstelle: (typ: DmsOrSdm, messstelle: number) => (string | number)[];
};
