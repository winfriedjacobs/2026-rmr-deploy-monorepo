import { getNordWestHomberg } from "@packages/shared/common/domainLogic/nordWestHomberg";
import { NOT_AVAILABLE } from "@packages/shared/constants";
import type { DocModelBottom } from "@packages/shared/db/interfaces/docModel.ts";
import type {
  PreviousCurrentDMS,
  PreviousCurrentNullDMS,
} from "@packages/shared/db/interfaces/previousCurrentNullDMS";
import type {
  TLaengsdehnung,
  TUmfangsdehnung,
} from "@packages/shared/db/interfaces/protokollDMS";
import type {
  DocModelDehnungsMessungDMS,
  DocModelHeadDMS,
  DocModelIsolationsMessungDMS,
  TDocModelDMS,
} from "../interfaces/docModel";
import type {
  AktuelleDMSMessung,
  DMSMesswerteSetMitDatum,
  DMSMesswerteSetMitDatumOnlyNulls,
} from "../interfaces/messungen";
import {
  empty_dms_messwerte_set_and_datum,
  extractLetzteMessung,
  extractNullwertMessung,
  translateAktuelleMessung,
} from "./pcnToDocModelTranslator";

function extractHeadData(pcn: PreviousCurrentDMS): DocModelHeadDMS {
  const aktuelleMessung: AktuelleDMSMessung = translateAktuelleMessung(pcn);
  const {
    aussentemperatur,
    leitungsdruck,
    messungTyp,
    messDatum,
    messUhrzeit,
    nr,
    wetter,
  } = aktuelleMessung;

  const bereich = getNordWestHomberg(nr);

  return {
    aussentemperatur,
    bereich,
    leitungsdruck,
    messungTyp,
    messDatum,
    messUhrzeit,
    nr,
    wetter,
  };
}

function extractBottomData(pcn: PreviousCurrentNullDMS): DocModelBottom {
  const aktuelleMessung = translateAktuelleMessung(pcn);

  const {
    bemerkungen,
    biegeanteil_promille,
    kriteriumPressung,
    kriteriumZerrung,
    personalNr,
    laengsdehnung_promille,
    plausibilität,
  } = aktuelleMessung;

  // todo: wo wird 'messAnlass' verwendet?
  return {
    bemerkungen,
    gemessenDurch: "", // wird handschriftlich eingetragen
    personalNr,
    kriteriumPressung,
    kriteriumZerrung,
    biegeanteil_promille,
    laengsdehnung_promille,
    plausibilität,
  };
}

function extractIsolationsmessungData(
  pcn: PreviousCurrentDMS,
): DocModelIsolationsMessungDMS {
  const aktuelleMessung = translateAktuelleMessung(pcn);
  const letzteMessung = extractLetzteMessung(pcn);

  const aktuelleMessungTransformed = {
    laengsdehnung: aktuelleMessung.isolationsMessung.laengsdehnung,
    umfangsdehnung: aktuelleMessung.isolationsMessung.umfangsdehnung,
  };
  const letzteMessungTransformed:
    | DMSMesswerteSetMitDatum
    | DMSMesswerteSetMitDatumOnlyNulls = letzteMessung.datum // was: (letzteMessung.isolationsMessung)
    ? {
        datum: letzteMessung.datum,
        laengsdehnung: letzteMessung.isolationsMessung
          .laengsdehnung as TLaengsdehnung,
        umfangsdehnung: letzteMessung.isolationsMessung
          .umfangsdehnung as TUmfangsdehnung,
      }
    : empty_dms_messwerte_set_and_datum();

  return {
    aktuelleMessung: aktuelleMessungTransformed,
    letzteMessung: letzteMessungTransformed,
    messmarken: aktuelleMessung.messmarken,
  };
}

function extractDehnungsMessungData(
  pc: PreviousCurrentDMS,
): DocModelDehnungsMessungDMS {
  const aktuelleMessung = translateAktuelleMessung(pc);
  const letzteMessung = extractLetzteMessung(pc);
  const nullwertMessung = extractNullwertMessung(pc);

  const aktuelleMessungTransformed = {
    laengsdehnung: aktuelleMessung.dehnungsMessung.laengsdehnung,
    umfangsdehnung: aktuelleMessung.dehnungsMessung.umfangsdehnung,
  };

  const letzteMessungTransformed:
    | DMSMesswerteSetMitDatum
    | DMSMesswerteSetMitDatumOnlyNulls = letzteMessung.datum // was: (letzteMessung.dehnungsMessung)
    ? {
        datum: letzteMessung.datum || NOT_AVAILABLE,
        laengsdehnung: letzteMessung.dehnungsMessung
          .laengsdehnung as TLaengsdehnung,
        umfangsdehnung: letzteMessung.dehnungsMessung
          .umfangsdehnung as TUmfangsdehnung,
      }
    : empty_dms_messwerte_set_and_datum();

  const nullwertMessungTransformed:
    | DMSMesswerteSetMitDatum
    | DMSMesswerteSetMitDatumOnlyNulls = nullwertMessung.datum // was: (nullwertMessung.dehnungsMessung)
    ? {
        datum: nullwertMessung.datum,
        laengsdehnung: nullwertMessung.dehnungsMessung.laengsdehnung,
        umfangsdehnung: nullwertMessung.dehnungsMessung.umfangsdehnung,
      }
    : empty_dms_messwerte_set_and_datum();

  return {
    aktuelleMessung: aktuelleMessungTransformed,
    letzteMessung: letzteMessungTransformed,
    nullwertMessung: nullwertMessungTransformed,
    messmarken: aktuelleMessung.messmarken,
  };
}

export function createDocModelDMS(pc: PreviousCurrentDMS): TDocModelDMS {
  return {
    head: extractHeadData(pc),
    isolationsMessung: extractIsolationsmessungData(pc),
    dehnungsMessung: extractDehnungsMessungData(pc),
    bottom: extractBottomData(pc),
  };
}
