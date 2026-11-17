import { Stack, type Table, type Txt } from "pdfmake-wrapper";
import type { DocModelDehnungsMessungDMS } from "../../step4CreateDocModel/interfaces/docModel";
import {
  aktuelleMesswerteRow,
  letzteMesswerteRow,
  nullwertMesswerteRow,
  tableHeadRow,
  tableWrapper,
} from "./common/BasicMessungBlock";
import {
  renderInnerDatumElement,
  renderLabelElement,
} from "./common/subElements";
import { STRONG } from "./constants";

function nullwertLaengsdehnungRow(
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return nullwertMesswerteRow(
    "Längsdehn.",
    values.map((value) => value || null),
  );
}

function nullwertUmfangssdehnungRow(
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return letzteMesswerteRow(
    "Umfangsdehn.",
    values.map((value) => value || null),
  );
}

function letzteLaengsdehnungRow(
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return nullwertMesswerteRow("Längsdehn.", values);
}

function aktuelleLaengsdehnungRow(
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return aktuelleMesswerteRow("Längsdehn.", values);
}

function letzteUmfangssdehnungRow(
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return letzteMesswerteRow("Umfangsdehn.", values);
}

function aktuelleUmfangssdehnungRow(
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return aktuelleMesswerteRow("Umfangsdehn.", values);
}

const TITLE = "Dehnungsmessung";

export function createPdfDataForDehnungsmessungBlockDMS(
  param: DocModelDehnungsMessungDMS,
): Stack {
  const { nullwertMessung, letzteMessung, aktuelleMessung, messmarken } = param;

  return new Stack([
    renderLabelElement(TITLE, STRONG, true, false),

    tableWrapper(null, [tableHeadRow(messmarken)], false),

    tableWrapper(
      [
        renderLabelElement("Nullwert", null, true),
        renderInnerDatumElement(nullwertMessung.datum),
      ],
      [
        nullwertLaengsdehnungRow(nullwertMessung.laengsdehnung),
        nullwertUmfangssdehnungRow(nullwertMessung.umfangsdehnung),
      ],
    ),

    tableWrapper(
      [
        renderLabelElement("Letzte Messung", null, true),
        renderInnerDatumElement(letzteMessung.datum),
      ],
      [
        letzteLaengsdehnungRow(letzteMessung.laengsdehnung),
        letzteUmfangssdehnungRow(letzteMessung.umfangsdehnung),
      ],
    ),

    tableWrapper(
      [renderLabelElement("Aktuelle Messung", null, true)],
      [
        aktuelleLaengsdehnungRow(aktuelleMessung.laengsdehnung),
        aktuelleUmfangssdehnungRow(aktuelleMessung.umfangsdehnung),
      ],
    ),
  ]);
}
