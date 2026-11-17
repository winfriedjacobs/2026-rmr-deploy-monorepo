import type {
  DistanzstellenRangeWithRegionAndFromDate,
  MessstellenRangeWithRegionAndFromDate,
} from "@packages/shared/db/dbTypes.ts";
import type {
  MesswerteDistanz,
  MesswerteDistanzOriginal,
} from "@packages/shared/db/interfaces/messwerteDistanz.ts";
import type { ProtokollDMS } from "@packages/shared/db/interfaces/protokollDMS.ts";
import type { ProtokollDMSOriginal } from "@packages/shared/db/interfaces/protokollDMSOriginal.ts";
import type { ProtokollSDM } from "@packages/shared/db/interfaces/protokollSDM.ts";
import type { ProtokollSDMOriginal } from "@packages/shared/db/interfaces/protokollSDMOriginal.ts";

export type MessstellenRangeFor<T extends TMesswertePair> =
  T["messwerteOriginal"] extends MesswerteDistanzOriginal
    ? DistanzstellenRangeWithRegionAndFromDate
    : MessstellenRangeWithRegionAndFromDate;

export type ProtokollDMSForReport = Pick<
  ProtokollDMS,
  | "Messstelle"
  | "KriteriumPressung"
  | "KriteriumZerrung"
  | "Bemerkungen"
  | "Wetter"
> & {
  messdatumUhrzeit: string;
  laengsdehnung: string;
  biegeanteil: string;
  grenzwertIstUeberschritten: boolean;
  vglSdm: string;
};

export type ProtokollSDMForReport = Pick<
  ProtokollSDM,
  | "Messstelle"
  | "KriteriumPressung"
  | "KriteriumZerrung"
  | "Bemerkungen"
  | "Wetter"
> & {
  messdatumUhrzeit: string;
  laengsdehnung: string;
  biegeanteil: string;
  grenzwertIstUeberschritten: boolean;
  vglDms: string;
};
export type TDmsOrSdmMesswertePair =
  | { messwerte: ProtokollDMS; messwerteOriginal: ProtokollDMSOriginal }
  | {
      messwerte: ProtokollDMSForReport;
      messwerteOriginal: ProtokollDMSOriginal;
    }
  | { messwerte: ProtokollSDM; messwerteOriginal: ProtokollSDMOriginal }
  | {
      messwerte: ProtokollSDMForReport;
      messwerteOriginal: ProtokollSDMOriginal;
    };

export type TMesswertePair =
  | TDmsOrSdmMesswertePair
  | {
      messwerte: MesswerteDistanz;
      messwerteOriginal: MesswerteDistanzOriginal;
    };
