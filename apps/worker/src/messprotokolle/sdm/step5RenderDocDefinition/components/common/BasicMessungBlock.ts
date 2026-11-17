import { DEBUG } from "@packages/shared/constants";
import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes";
import _ from "lodash";
import { Columns, Stack, Table, Txt } from "pdfmake-wrapper";
import type { BORDER_TYPE } from "../../../../dms/step5RenderDocDefinition/components/common/interfaces";
import { LIGHT, nullMargin, STRONG } from "../constants";
import { renderLabelElement, renderValueElement } from "./subElements";

export const MARGIN_TOP = 10;
export const MARGIN: [number, number, number, number] = [0, MARGIN_TOP, 0, 0];

export const WIDTH_OF_VALUE_CELL = 60;

export const WIDTH_OF_LABEL_CELL = WIDTH_OF_VALUE_CELL + 10;

export const INNER_WIDTH_OF_VALUE_CELL = WIDTH_OF_LABEL_CELL - 10;

export const WIDTHS = [
  //  WIDTH_OF_LABEL_CELL  (different from DMS which has 5 width values;, currently I don't understand why)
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
  return quadrupel.map((value) =>
    renderValueElement(value || "", border, width),
  );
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

export function basicMesswerteRowWithLabel(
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

export function basicMesswerteRowTopAligned(
  border: BORDER_TYPE,
  values: (string | number | null)[],
  bold: boolean = false,
): (Txt | Table | null)[] {
  const width = INNER_WIDTH_OF_VALUE_CELL;
  return values.map((value) =>
    _.isNil(value)
      ? null
      : renderValueElement(value, border, width, true, bold),
  );
}
export function basicMesswerteRowBottomAligned(
  border: BORDER_TYPE,
  values: (string | number | null)[],
  bold: boolean = false,
): (Txt | Table | null)[] {
  const width = INNER_WIDTH_OF_VALUE_CELL;
  return values.map((value) =>
    _.isNil(value)
      ? null
      : [
          new Txt(""), // makes the next element bottom-aligned, but is invisible itself
          renderValueElement(value, border, width, true, bold),
        ],
  );
}

export function letzteMesswerteRow(
  label: string,
  values: (string | number | null)[],
): (Txt | Table | null)[] {
  return basicMesswerteRowWithLabel(LIGHT, label, values);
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
  return basicMesswerteRowWithLabel(STRONG, label, values);
}
