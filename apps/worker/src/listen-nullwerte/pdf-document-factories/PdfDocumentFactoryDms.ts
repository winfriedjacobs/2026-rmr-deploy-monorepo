import type {
  NullwerteDMS,
  NullwerteDMSOriginal,
} from "@packages/shared/db/interfaces/nullwerteDMS";
import type { Content } from "pdfmake/interfaces";
import { Cell, Stack } from "pdfmake-wrapper";
import {
  centered,
  formatVal,
  horizontalLeft,
} from "~/common-pdf/format-utils.ts";
import { BasicPdfDocumentFactory } from "./BasicPdfDocumentFactory.ts";

export class PdfDocumentFactoryDms extends BasicPdfDocumentFactory<{
  nullwerte: NullwerteDMS;
  nullwerteOriginal: NullwerteDMSOriginal;
}> {
  protected headlinePrefix = "DMS";

  protected createHeaderRow() {
    return [
      centered("Messst.\nNr.").bold(),
      new Cell(centered("Kriterium\nPre.       Zer.").bold()).colSpan(2),
      {},
      centered("WD\n(mm)").bold(),
      "",
      centered(`MM-A`).bold().noWrap(),
      centered(`MM-B`).bold().noWrap(),
      centered(`MM-C`).bold().noWrap(),
      centered(`MM-D`).bold().noWrap(),
      horizontalLeft("Bemerkungen").bold(),
      horizontalLeft("Letzte Mw-\nKorrektur").bold(),
    ] as unknown as Content;
  }

  protected createItemRow(item: NullwerteDMS) {
    const internalMargin: [number, number, number, number] = [0, 0, 0, 3];

    return [
      {
        ...new Cell(centered(item.Messstelle)),
        verticalAlignment: "top",
      },
      {
        ...new Cell(centered(item.KriteriumPressung)),
        verticalAlignment: "top",
      },
      {
        ...new Cell(centered(item.KriteriumZerrung)),
        verticalAlignment: "top",
      },
      {
        ...new Cell(centered(item.Wandstaerke)),
        verticalAlignment: "top",
      },
      new Stack([centered("L", internalMargin), centered("U")]),
      new Stack([
        centered(formatVal(item.Laengsdehnung[0]), internalMargin),
        centered(formatVal(item.Umfangsdehnung[0])),
      ]),
      centered(formatVal(item.Laengsdehnung[1])),
      centered(formatVal(item.Laengsdehnung[2])),
      new Stack([
        centered(formatVal(item.Laengsdehnung[3]), internalMargin),
        centered(formatVal(item.Umfangsdehnung[3])),
      ]),
      {
        ...new Cell(horizontalLeft(item.Bemerkungen)),
        verticalAlignment: "top",
      },
      new Stack([
        horizontalLeft(item.Messdatum, internalMargin),
        horizontalLeft(item["Mess-Anlass"]),
      ]),
    ] as unknown as Content;
  }
}
