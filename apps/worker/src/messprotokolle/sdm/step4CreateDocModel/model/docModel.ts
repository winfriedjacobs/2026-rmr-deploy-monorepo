import { deepFreeze } from "@apps/worker/src/utils/deepSeal";
import { getNordWestHomberg } from "@packages/shared/common/domainLogic/nordWestHomberg";
import type { DocModelBottom } from "@packages/shared/db/interfaces/docModel";
import type { PreviousCurrentSDM } from "@packages/shared/db/interfaces/previousCurrentNullSDM";
import type { B2_B3 } from "@packages/shared/db/interfaces/protokollSDM";
import type {
  DocModelDehnungsMessungB3B2SDM,
  DocModelHeadSDM,
  DocModelNullwerteSDM,
  TDocModelSDM,
} from "../interfaces/docModel";

const messungTyp = "SDM";

const EMPTY_B2_B3: Readonly<B2_B3> = deepFreeze({
  A: "",
  B: "",
  C: "",
  D: "",
});

function extractHeadData(pc: PreviousCurrentSDM): DocModelHeadSDM {
  const { current } = pc;
  return {
    nr: current.Messstelle,
    messDatum: current.Messdatum,
    messUhrzeit: current["Mess-Uhrzeit"],
    rohrTemperatur: current.Temperatur,
    temperaturVergleichsStab: current.Temperaturvergleichsstab,
    wetter: current.Wetter,
    bereich: getNordWestHomberg(current.Messstelle),
    messungTyp,
  };
}

function extractNullwerte(pc: PreviousCurrentSDM): DocModelNullwerteSDM {
  return {
    datum: pc.current.NullwertMessdatum,
    // anlass: pc.nullwerte?.["Mess-Anlass"] ?? "",
    anlass: "[dieses Feld existiert nicht]",
    B2: pc.current.NullwertB2 ?? EMPTY_B2_B3,
    B3: pc.current.NullwertB3 ?? EMPTY_B2_B3,
  };
}

function extractDehnungsMessungData(
  pc: PreviousCurrentSDM,
): DocModelDehnungsMessungB3B2SDM {
  return {
    letzteMessung: {
      datum: pc.previous?.Messdatum || "",
      A: pc.previous?.B2.A || "",
      B: pc.previous?.B2.B || "",
      C: pc.previous?.B2.C || "",
      D: pc.previous?.B2.D || "",
    },
    aktuelleMessung: {
      datum: pc.current?.Messdatum || "",
      A: pc.current?.B2.A || "",
      B: pc.current?.B2.B || "",
      C: pc.current?.B2.C || "",
      D: pc.current?.B2.D || "",
    },
  };
}

function extractBottomData(pc: PreviousCurrentSDM): DocModelBottom {
  const { current } = pc;
  const { biegeanteil_promille, laengsdehnung_promille, plausibilität } =
    pc.current;

  return {
    bemerkungen: current.Bemerkungen || " ",
    kriteriumPressung: current.KriteriumPressung,
    kriteriumZerrung: current.KriteriumZerrung,
    laengsdehnung_promille,
    biegeanteil_promille,
    plausibilität,
    gemessenDurch: "", // wird handschriftlich auf dem Dokument eingetragen, vermute ich
    personalNr: current.PersonalNr,
  };
}

export function createDocModelSDM(pc: PreviousCurrentSDM): TDocModelSDM {
  return {
    head: extractHeadData(pc),
    nullwerte: extractNullwerte(pc),
    dehnungsMessung: extractDehnungsMessungData(pc),
    bottom: extractBottomData(pc),
  };
}
