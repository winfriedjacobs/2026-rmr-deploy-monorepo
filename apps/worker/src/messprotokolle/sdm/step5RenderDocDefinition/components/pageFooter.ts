import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes";
import dateFormat from "dateformat";
import { Cell, Table, Txt } from "pdfmake-wrapper"; // Cell importieren
import { STYLE_PAGE_FOOTER } from "../constants/styles";
import type { TDocFooterFunction } from "../interfaces/docDefinition";

const BORDER: Quadrupel<boolean> = [false, true, false, false];

export const pageFooterWithDateAndPageNumbers: TDocFooterFunction = (
  currentPage: number,
  pageCount: number,
) => {
  return new Table([
    [
      new Cell(
        new Txt(`Stand: ${dateFormat(new Date(), "dd.mm.yyyy")}`).color(
          "#666666",
        ),
      ).border(BORDER),
      new Cell(
        new Txt(`Seite ${currentPage} von ${pageCount}`)
          .alignment("right")
          .color("#666666"),
      ).border(BORDER),
    ],
  ])
    .widths(["*", "*"])
    .layout({
      hLineColor: () => "#aaa",
      hLineWidth: (i) => (i === 0 ? 0.5 : 0),
      vLineWidth: () => 0,
      paddingLeft: () => 0,
      paddingRight: () => 0,
    })
    .style(STYLE_PAGE_FOOTER);
};

export const pageFooterWithPageNumbers: TDocFooterFunction = (
  currentPage: number,
  pageCount: number,
) => {
  return new Table([
    [
      new Cell(
        new Txt(`Seite ${currentPage} von ${pageCount}`)
          .alignment("center")
          .color("black"),
      ).border(BORDER),
    ],
  ])
    .widths(["*"])
    .layout({
      hLineColor: () => "#aaa",
      hLineWidth: (i) => (i === 0 ? 0.5 : 0),
      vLineWidth: () => 0,
      paddingLeft: () => 0,
      paddingRight: () => 0,
    })
    .style(STYLE_PAGE_FOOTER);
};
