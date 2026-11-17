import { DEBUG } from "@packages/shared/constants";
import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes";
import _ from "lodash";
import { Columns, Stack, Table, type Txt } from "pdfmake-wrapper";
import { LIGHT, nullMargin, STRONG } from "../constants";
import type { BORDER_TYPE } from "./interfaces";
import { renderLabelElement, renderValueElement } from "./subElements";

// titleRow() {
//   return [
//     createLabelElement(this.title, null, true, false),
//     null,
//     null,
//     null,
//     null,
//     null,
//   ];
// }

export const MARGIN_TOP = 10;
export const MARGIN: [number, number, number, number] = [0, MARGIN_TOP, 0, 0];

export const WIDTH_OF_VALUE_CELL = 60;

export const WIDTH_OF_LABEL_CELL = WIDTH_OF_VALUE_CELL + 10;

export const INNER_WIDTH_OF_VALUE_CELL = WIDTH_OF_LABEL_CELL - 10;

export const WIDTHS = [
  WIDTH_OF_LABEL_CELL,
  WIDTH_OF_VALUE_CELL,
  WIDTH_OF_VALUE_CELL,
  WIDTH_OF_VALUE_CELL,
  WIDTH_OF_VALUE_CELL,
];

export function tableHeadRow(
  quadrupel: Quadrupel<string | null>,
  border: BORDER_TYPE = "LIGHT",
): (Txt | Table | null)[] {
  const width = INNER_WIDTH_OF_VALUE_CELL;
  const labelElement = renderLabelElement("Messmarke", border);
  const newQuadrupels = quadrupel.map((value) =>
    renderValueElement(value || "", border, width),
  );
  return [labelElement, ...newQuadrupels];
}

export function tableWrapper(
  firstColumnElem: unknown[] | null,
  body: (unknown | null)[][],
  withTopMargin = true,
  shiftFirstColumn = true,
  widthOfFirstColumn: string | number = 100,
): Columns {
  const marginForSecondColumn: [number, number, number, number] = withTopMargin
    ? MARGIN
    : nullMargin;
  const marginForFirstColumn: [number, number, number, number] = [
    ...marginForSecondColumn,
  ];
  if (shiftFirstColumn) {
    marginForFirstColumn[1] = marginForFirstColumn[1] + 5; // topMargin
  }

  return new Columns([
    new Stack(firstColumnElem || [])
      .margin(marginForFirstColumn)
      .width(widthOfFirstColumn),
    new Table(body)
      .widths(WIDTHS)
      .dontBreakRows(true)
      .layout(
        DEBUG
          ? {
              hLineColor: () => "red",
              vLineColor: () => "red",
            }
          : "noBorders",
      )
      .margin(marginForSecondColumn),
  ]).columnGap(10);
}

export function basicMesswerteRow(
  border: BORDER_TYPE,
  label: string,
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  const width = INNER_WIDTH_OF_VALUE_CELL;
  const labelElement = renderLabelElement(label, border, border === STRONG);
  const valueElements = (values || []).map((value) =>
    _.isNil(value) ? null : renderValueElement(value, border, width),
  );
  return [labelElement, ...valueElements];
}

export function letzteMesswerteRow(
  label: string,
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return basicMesswerteRow(LIGHT, label, values);
}

export function nullwertMesswerteRow(
  label: string,
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return letzteMesswerteRow(label, values);
}

export function aktuelleMesswerteRow(
  label: string,
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return basicMesswerteRow(STRONG, label, values);
}
