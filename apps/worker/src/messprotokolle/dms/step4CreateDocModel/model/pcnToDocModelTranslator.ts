import { NOT_AVAILABLE } from "@packages/shared/constants";
import type { BasicPreviousCurrent } from "@packages/shared/db/interfaces/previousCurrentNull.ts";
import type {
  PreviousCurrentDMS,
  PreviousCurrentNullDMS,
} from "@packages/shared/db/interfaces/previousCurrentNullDMS";
import type { ProtokollDMS } from "@packages/shared/db/interfaces/protokollDMS";
import type {
  AktuelleDMSMessung,
  DMSMesswerteSet,
  DMSMesswerteSetMitDatumOnlyNulls,
  DMSMesswerteSetOnlyNulls,
  LetzteDMSMessung,
  LetzteDMSMessungWithNulls,
  NullwertDMSMessung,
} from "../interfaces/messungen";

const messungTyp = "DMS";

function getIsowertMessungen(protokollDMS: ProtokollDMS): DMSMesswerteSet {
  return {
    laengsdehnung: protokollDMS.IsowertLaengsdehnung,
    umfangsdehnung: protokollDMS.IsowertUmfangsdehnung,
  };
}

function getDehnungsMessungen(protokollDMS: ProtokollDMS): DMSMesswerteSet {
  return {
    laengsdehnung: protokollDMS.Laengsdehnung,
    umfangsdehnung: protokollDMS.Umfangsdehnung,
  };
}

export function empty_dms_messwerte_set(): DMSMesswerteSetOnlyNulls {
  // const PLACEHOLDER_FOR_EMPTY_VALUE = NOT_AVAILABLE; // shows a box with "n/a" in the document
  // const PLACEHOLDER_FOR_EMPTY_VALUE = " "; // shows an empty box/rectangle in the document
  const PLACEHOLDER_FOR_EMPTY_VALUE = null; // invisible: shows no box/rectangle in the document

  return {
    laengsdehnung: [
      PLACEHOLDER_FOR_EMPTY_VALUE,
      PLACEHOLDER_FOR_EMPTY_VALUE,
      PLACEHOLDER_FOR_EMPTY_VALUE,
      PLACEHOLDER_FOR_EMPTY_VALUE,
    ],
    umfangsdehnung: [
      PLACEHOLDER_FOR_EMPTY_VALUE,
      null,
      null,
      PLACEHOLDER_FOR_EMPTY_VALUE,
    ],
  };
}

export function empty_dms_messwerte_set_and_datum(): DMSMesswerteSetMitDatumOnlyNulls {
  return {
    datum: NOT_AVAILABLE, // was: null,
    ...empty_dms_messwerte_set(),
  };
}

// was originally part of class PcnToDocModelTranslator,
//  before that: class RowModel, in file "rowModel"

// translates to canonical field names

export function translateAktuelleMessung(
  pcn: PreviousCurrentDMS,
): AktuelleDMSMessung {
  const { current } = pcn;

  const messDatum = current.Messdatum;
  const messUhrzeit = current["Mess-Uhrzeit"];

  // doesn't work due to undocumented issues in node/v8: toLocaleString()
  const leitungsdruck = current.Leitungsdruck;

  const isolationsMessung = getIsowertMessungen(current);
  const dehnungsMessung = getDehnungsMessungen(current);

  const messmarken = current.Grad;
  const aussentemperatur = current.Temperatur;

  const bemerkungen = current.Bemerkungen || "";
  const kriteriumPressung = current.KriteriumPressung || "";
  const kriteriumZerrung = current.KriteriumZerrung || "";

  const wetter = current.Wetter || "";
  const nr = current.Messstelle;

  const personalNr = current.PersonalNr;

  const biegeanteil_promille = current.biegeanteil_promille;
  const laengsdehnung_promille = current.laengsdehnung_promille;
  const plausibilität = current.plausibilität;

  return {
    aussentemperatur,
    bemerkungen,
    biegeanteil_promille,
    laengsdehnung_promille,
    dehnungsMessung,
    isolationsMessung,
    kriteriumPressung,
    kriteriumZerrung,
    leitungsdruck,
    messDatum,
    messmarken,
    messUhrzeit,
    messungTyp,
    nr,
    personalNr,
    plausibilität,
    wetter,
  };
}

export function extractLetzteMessung(
  pcn: PreviousCurrentDMS,
): LetzteDMSMessung | LetzteDMSMessungWithNulls {
  const previousOrNone = pcn.previous as ProtokollDMS;

  return previousOrNone
    ? {
        datum: previousOrNone.Messdatum,
        dehnungsMessung: getDehnungsMessungen(previousOrNone),
        isolationsMessung: getIsowertMessungen(previousOrNone),
      }
    : {
        datum: NOT_AVAILABLE, // alternatively: set to null; but here we want to show "n/a" and not an empty rectangle/box
        dehnungsMessung: empty_dms_messwerte_set(),
        isolationsMessung: empty_dms_messwerte_set(),
      };
}

export function extractNullwertMessung(
  pcn: BasicPreviousCurrent,
): NullwertDMSMessung {
  const { current } = pcn as PreviousCurrentNullDMS;

  const datum = current.NullwertMessdatum || NOT_AVAILABLE;
  const dehnungsMessung: DMSMesswerteSet = {
    laengsdehnung: current.NullwertLaengsdehnung,
    umfangsdehnung: current.NullwertUmfangsdehnung,
  };

  return {
    datum,
    dehnungsMessung,
  };
}
