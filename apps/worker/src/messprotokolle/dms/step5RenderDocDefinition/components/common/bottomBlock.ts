import type { DocModelBottom } from "@apps/worker/common/queue1-update-all-pdfs/docModel";
import { Table, Txt } from "pdfmake-wrapper";
import { STYLE_PROTOCOL_LABEL } from "../../constants/styles";
import { LIGHT } from "../constants";
import { renderRowFromArray } from "./LabelValueBlock";
import { horizontalLine, renderValueElement } from "./subElements";

function nettoText(textOrElse: string | number) {
  return `${textOrElse}`.trim();
}

const MARGIN_TOP = 20;

export function renderPdfDataForBottomBlock(
  modelData: DocModelBottom,
): (Table | unknown)[] {
  return [
    renderBemerkungenRow(modelData),
    renderValuesTable(modelData),
    renderGemessenDurchRow(modelData),
  ];
}

// -- private functions --

function renderBemerkungenRow(modelData: DocModelBottom): Table {
  const { bemerkungen } = modelData;
  const nTextBemerkungen = nettoText(bemerkungen);

  return new Table([
    [
      new Txt("Bemerkungen:")
        .style(STYLE_PROTOCOL_LABEL)
        .margin([0, nTextBemerkungen ? 4 : 0, 0, 0]),
      horizontalLine({
        text: nTextBemerkungen,
        marginTop: nTextBemerkungen ? -3 : 6,
        border: LIGHT,
      }),
    ],
  ])
    .widths([80, "*"])
    .layout("noBorders")
    .margin([0, MARGIN_TOP, 0, 0]);
}

function renderGemessenDurchRow(modelData: DocModelBottom): Table {
  const { gemessenDurch, personalNr } = modelData;
  const nTextGemessenDurch = nettoText(gemessenDurch);
  const nTextPersonalNr = nettoText(personalNr ?? "");

  const widths = [80, 205, 80, 80];

  return new Table([
    [
      new Txt("gemessen durch:")
        .style(STYLE_PROTOCOL_LABEL)
        .margin([0, 4, 0, 0]),
      horizontalLine({
        text: nTextGemessenDurch,
        marginTop: nTextGemessenDurch ? 0 : 12,
        border: LIGHT,
      }),
      new Txt("Personal-Nr:")
        .style(STYLE_PROTOCOL_LABEL)
        .margin([0, nTextPersonalNr ? 4 : 0, 0, 0]),
      renderValueElement(nTextPersonalNr, LIGHT, 90),
    ],
  ])
    .widths(widths)
    .layout("noBorders")
    .margin([0, MARGIN_TOP, 0, 0]);
}

function renderValuesTable(modelData: DocModelBottom): Table {
  const options = {
    border: undefined,
    isBold: false,
    labelIsBold: false,
  };

  return new Table([
    renderRowFromArray(
      [
        ["KriteriumPressung", modelData.kriteriumPressung],
        null,
        ["Längsdehnung", modelData.laengsdehnung_promille],
      ],
      options,
    ),
    renderRowFromArray(
      [
        ["KriteriumZerrung", modelData.kriteriumZerrung],
        null,
        ["Biegeanteil", modelData.biegeanteil_promille],
      ],
      options,
    ),
    renderRowFromArray(
      [null, null, ["Plausibilität", modelData.plausibilität]],
      options,
    ),
  ])
    .widths([80, 100, 50, 40, 80, 100])
    .layout("noBorders")
    .margin([0, MARGIN_TOP, 0, 0]);
}
