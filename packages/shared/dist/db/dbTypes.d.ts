import type { Region } from "@packages/shared/common/constants/regions";
import type { DmsOrSdm } from "../common/constants/dmsOrSdm";
export interface PaginationOptions {
    limit?: number;
    offset?: number;
}
export type VonBis<T extends number | string> = {
    von?: T | null;
    bis?: T | null;
};
type WithRegion = {
    region: Region;
};
type WithFromDate = {
    fromDate?: Date;
};
type WithWeginformation = {
    withWeginformation?: boolean;
};
export type WithMesstypDmsOrSdm = {
    messtyp: DmsOrSdm;
};
export type WithMesstypDistanz = {
    messtyp: "Distanz";
};
export type MessstellenRange = VonBis<number> & WithMesstypDmsOrSdm;
export type DistanzstellenRange = VonBis<string> & WithMesstypDistanz;
export type MessstellenRangeWithRegion = MessstellenRange & WithRegion;
export type DistanzstellenRangeWithRegion = DistanzstellenRange & WithRegion;
export type MessstellenRangeWithFromDate = MessstellenRange & WithFromDate & WithWeginformation;
export type DistanzstellenRangeWithFromDate = DistanzstellenRange & WithFromDate & WithWeginformation;
export type MessstellenRangeWithRegionAndFromDate = MessstellenRange & WithRegion & WithFromDate & WithWeginformation;
export type DistanzstellenRangeWithRegionAndFromDate = DistanzstellenRange & WithRegion & WithFromDate & WithWeginformation;
export {};
