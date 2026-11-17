import { NOT_AVAILABLE } from "@packages/shared/constants.ts";
import { Stack, type Table, type Txt } from "pdfmake-wrapper";
import type { DocModelIsolationsMessungDMS } from "../../step4CreateDocModel/interfaces/docModel";
import {
  aktuelleMesswerteRow,
  letzteMesswerteRow,
  tableHeadRow,
  tableWrapper,
} from "./common/BasicMessungBlock";
import {
  renderInnerDatumElement,
  renderLabelElement,
} from "./common/subElements";
import { STRONG } from "./constants";

const TITLE = "Isolationsmessung";

function letzteIsoLaengsdehnungRow(
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return letzteMesswerteRow("Iso-Längsdehn.", values);
}

function aktuelleIsoLaengsdehnungRow(
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return aktuelleMesswerteRow("Iso-Längsdehn.", values);
}

function letzteIsoUmfangssdehnungRow(
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return letzteMesswerteRow("Iso-Umfangsd.", values);
}

function aktuelleIsoUmfangssdehnungRow(
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return aktuelleMesswerteRow("Iso-Umfangsd.", values);
}

export class IsolationsmessungBlock extends Stack {
  constructor(params: DocModelIsolationsMessungDMS) {
    super([
      renderLabelElement(TITLE, STRONG, true, false),

      tableWrapper(null, [tableHeadRow(params.messmarken)], false),

      tableWrapper(
        [
          renderLabelElement("Letzte Messung", null, true),
          renderInnerDatumElement(params.letzteMessung.datum || NOT_AVAILABLE),
        ],
        [
          letzteIsoLaengsdehnungRow(params.letzteMessung.laengsdehnung),
          letzteIsoUmfangssdehnungRow(params.letzteMessung.umfangsdehnung),
        ],
      ),

      tableWrapper(
        [renderLabelElement("Aktuelle Messung", null, true)],
        [
          aktuelleIsoLaengsdehnungRow(params.aktuelleMessung.laengsdehnung),
          aktuelleIsoUmfangssdehnungRow(params.aktuelleMessung.umfangsdehnung),
        ],
      ),
    ]);
  }
}

export function createPdfDataForIsolationsmessungBlock(
  params: DocModelIsolationsMessungDMS,
): IsolationsmessungBlock {
  return new IsolationsmessungBlock(params);
}
