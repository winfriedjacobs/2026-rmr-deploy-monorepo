import type { ProtokollSDMOriginal } from "@packages/shared/db/interfaces/protokollSDMOriginal.ts";
import type { Content } from "pdfmake/interfaces";
import { Cell, Stack, Txt } from "pdfmake-wrapper";
import {
  centered,
  // formatVal,
  horizontalLeft,
} from "~/common-pdf/format-utils.ts";
import { BasicPdfDocumentFactoryDmsSdm } from "~/listen-messwerte/pdf-document-factories/BasicPdfDocumentFactoryDmsSdm.ts";
import type { ProtokollSDMForReport } from "~/listen-messwerte/types.ts";
import { sparseStackData } from "~/listen-messwerte/utils.ts";

export class PdfDocumentFactorySdm extends BasicPdfDocumentFactoryDmsSdm<{
  messwerte: ProtokollSDMForReport;
  messwerteOriginal: ProtokollSDMOriginal;
}> {
  protected createHeaderRow() {
    return [
      new Txt(""), // empty cell at the beginning of the line
      centered("Messst.\nNr.").bold(),
      centered("Mess-Dat./Zeit").bold(),
      new Cell(centered("Kriterium\nPre.       Zer.").bold()).colSpan(2),
      {},
      centered("Längs.\ndehnung").bold(),
      centered(`Biegeanteil`).bold().noWrap(),
      horizontalLeft("Bemerkungen/\nWetter").bold(),
      centered("vgl. DMS").bold(),
    ] as Content;
  }

  protected createItemRow(item: ProtokollSDMForReport | string) {
    if (typeof item === "string") {
      // we fill the table row with one cell that contains the item/string
      return [
        {
          ...new Cell(horizontalLeft(item)),
          verticalAlignment: "top",
          colSpan: 9,
        },
        {},
        {},
        {},
        {},
        {},
        {},
        {},
        {},
      ] as Content;
    }

    return [
      {
        ...createMarkerCell(item.grenzwertIstUeberschritten), // empty cell at the beginning of the line
        verticalAlignment: "top",
      },
      {
        ...createCell(
          centered(item.Messstelle),
          item.grenzwertIstUeberschritten,
        ),
        verticalAlignment: "top",
      },
      {
        ...createCell(
          centered(item.messdatumUhrzeit),
          item.grenzwertIstUeberschritten,
        ),
        verticalAlignment: "top",
      },
      {
        ...createCell(
          centered(item.KriteriumPressung || ""),
          item.grenzwertIstUeberschritten,
        ),
        verticalAlignment: "top",
      },
      {
        ...createCell(
          centered(item.KriteriumZerrung || ""),
          item.grenzwertIstUeberschritten,
        ),
        verticalAlignment: "top",
      },
      {
        ...createCell(
          centered(item.laengsdehnung),
          item.grenzwertIstUeberschritten,
        ),
        verticalAlignment: "top",
      },
      {
        ...createCell(
          centered(item.biegeanteil),
          item.grenzwertIstUeberschritten,
        ),
        verticalAlignment: "top",
      },
      new Stack(
        sparseStackData(item.Bemerkungen, item.Wetter).map((txt) => {
          return item.grenzwertIstUeberschritten ? txt.bold() : txt;
        }),
      ),
      {
        ...createCell(centered(item.vglDms), item.grenzwertIstUeberschritten),
        verticalAlignment: "top",
      },
    ] as unknown as Content[];
  }

  protected tableWidths() {
    return [
      20, // for the empty cell at the beginning of the line
      "auto",
      80,
      20, // or 22,
      20, // or 22,
      "auto",
      "auto",
      "*",
      70,
    ];
  }
}

// local functions

function createCell(txt: Txt, bold: boolean): Cell {
  const cell = new Cell(txt);
  return bold ? cell.bold() : cell;
}

function createMarkerCell(bold: boolean): Cell {
  if (bold) {
    return createCell(horizontalLeft("***"), bold);
  } else {
    return createCell(new Txt(""), bold);
  }
}
