import type {
  NullwerteSDM,
  NullwerteSDMOriginal,
} from "@packages/shared/db/interfaces/nullwerteSDM";
import { Cell, Stack } from "pdfmake-wrapper";
import {
  centered,
  formatVal,
  horizontalLeft,
} from "~/common-pdf/format-utils.ts";
import { BasicPdfDocumentFactory } from "./BasicPdfDocumentFactory.ts";

export class PdfDocumentFactorySdm extends BasicPdfDocumentFactory<{
  nullwerte: NullwerteSDM;
  nullwerteOriginal: NullwerteSDMOriginal;
}> {
  protected headlinePrefix = "SDM";

  protected createHeaderRow() {
    return [
      centered("Messst.\nNr.").bold(),
      new Cell(centered("Kriterium\nPre.       Zer.").bold()).colSpan(2),
      {},
      centered("Mess-\nstab").bold(),
      centered("WD\n(mm)").bold(),
      centered(`MM-A`).bold().noWrap(),
      centered(`MM-B`).bold().noWrap(),
      centered(`MM-C`).bold().noWrap(),
      centered(`MM-D`).bold().noWrap(),
      horizontalLeft("Bemerkungen").bold(),
      horizontalLeft("Letzte Mw-\nKorrektur").bold(),
    ];
  }

  protected createItemRow(item: NullwerteSDM) {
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
        ...new Cell(centered(item.Temperaturvergleichsstab)),
        verticalAlignment: "top",
      },
      {
        ...new Cell(centered(item.Wandstaerke || "")),
        verticalAlignment: "top",
      },
      centered(formatVal(item.B2.A)),
      centered(formatVal(item.B2.B)),
      centered(formatVal(item.B2.C)),
      centered(formatVal(item.B2.D)),
      {
        ...new Cell(horizontalLeft(item.Bemerkungen)),
        verticalAlignment: "top",
      },
      new Stack([
        horizontalLeft(item.Messdatum, internalMargin),
        horizontalLeft(item["Mess-Anlass"]),
      ]),
    ];
  }
}
