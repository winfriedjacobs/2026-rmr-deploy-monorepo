import { DEBUG } from "@packages/shared/constants";
import _ from "lodash";
import { Cell, Table, Txt } from "pdfmake-wrapper";
import type { BORDER_TYPE } from "../../../../dms/step5RenderDocDefinition/components/common/interfaces";
import { STYLE_PROTOCOL_LABEL } from "../../constants/styles";
import { LIGHT, NORMAL, STRONG } from "../constants";

// -- private helpers

function marginForLabel(
  border: BORDER_TYPE | null, // TODO: right now this looks like it is always truthy
): [number, number, number, number] {
  return border ? [0, 5, 0, 0] : [0, 2, 0, 0];
}

// -- public

interface HORIZONTAL_LINE_OPTIONS {
  text?: string;
  marginTop?: number;
  marginBottom?: number;
  border?: BORDER_TYPE;
}

export class HorizontalLine extends Table {
  constructor(options: HORIZONTAL_LINE_OPTIONS = {}) {
    const { text, marginTop, marginBottom, border = LIGHT } = options;
    const lineColor = {
      LIGHT: "#aaa",
      NORMAL: "black",
      STRONG: "black",
    }[border];
    const lineWidth = {
      LIGHT: 0.5,
      NORMAL: 0.5,
      STRONG: 1,
    }[border];

    super([[new Cell(new Txt(text || ""))]]);

    this.widths(["*"])
      .margin([0, marginTop ?? 10, 0, marginBottom ?? 0])
      .layout({
        hLineWidth: (i: number) => (i === 1 ? lineWidth : 0),
        vLineWidth: () => 0,
        hLineColor: () => lineColor,
        vLineColor: () => "white",
      });
  }
}

export function horizontalLine(
  options: HORIZONTAL_LINE_OPTIONS = {},
): HorizontalLine {
  return new HorizontalLine(options);
}

export function renderLabelElement(
  label: string,
  border: BORDER_TYPE | null,
  bold: boolean = false,
  withColon: boolean = true,
): Txt {
  const labelText = label || "";
  const finalString = withColon ? `${labelText}:` : labelText;

  const txt = new Txt(finalString)
    .style(STYLE_PROTOCOL_LABEL)
    .margin(marginForLabel(border));

  if (bold) {
    txt.bold();
  }
  return txt;
}

export function renderValueElement(
  value: number | string,
  border: BORDER_TYPE | null,
  width: number,
  isCentered = true,
  bold: boolean | null = null,
): Txt | Table {
  const lineWidthMap: Record<BORDER_TYPE, number> = {
    LIGHT: 0.5,
    STRONG: 1,
    NORMAL: 0.5,
  };
  const lineColorMap: Record<BORDER_TYPE, string> = {
    LIGHT: "#aaa",
    STRONG: "black",
    NORMAL: "black",
  };
  const lineWidth = lineWidthMap[border || LIGHT];
  const lineColor = lineColorMap[border || NORMAL];

  const txt = new Txt(value.toString()).fontSize(12).lineHeight(1);

  if (isCentered) {
    txt.alignment("center");
  }

  if (!_.isNil(bold) ? bold : border === STRONG) {
    txt.bold();
  }

  if (DEBUG) {
    txt.color("green");
  } else {
    txt.color("black");
  }

  if (!border) {
    return txt;
  }

  return new Table([[new Cell(txt)]])
    .widths([width])
    .dontBreakRows(true)
    .layout({
      hLineWidth: () => lineWidth,
      vLineWidth: () => lineWidth,
      hLineColor: () => lineColor,
      vLineColor: () => lineColor,

      // TODO: these are apparently not used
      paddingTop: () => 2,
      paddingBottom: () => 2,

      paddingLeft: () => 2,
      paddingRight: () => 2,
    });
}

export function renderLabelValuePair(
  label: string,
  value: string | number,
  border: BORDER_TYPE | null | undefined = null,
  bold: boolean | null = null,
  width: number | null = null,
  labelIsBold: boolean = false,
): [Txt, Txt | Table] {
  const theWidth = width || (label === "DMS" ? 50 : 80);
  return basicRenderLabelValuePair(
    label,
    value,
    border,
    theWidth,
    bold,
    labelIsBold,
  );
}

export function basicRenderLabelValuePair(
  label: string,
  value: string | number,
  border: BORDER_TYPE | null,
  width: number,
  bold: boolean | null = null,
  labelIsBold: boolean = false,
): [Txt, Txt | Table] {
  const labelElement = renderLabelElement(label, border, labelIsBold);
  const valueElement = renderValueElement(value, border, width, true, bold);

  return [labelElement, valueElement];
}

export function renderInnerDatumElement(date: string | null): Table {
  const tableRowWithTwoElements = basicRenderLabelValuePair(
    "Datum",
    date || " ",
    LIGHT,
    50,
  );
  return new Table([tableRowWithTwoElements])
    .widths([25, 55])
    .margin([0, 0, 0, 0])
    .layout("noBorders");
}
