import fs from "node:fs";
import { dayDateFormatForUI } from "@apps/web-rmr-pdfs/utils/date.ts";
import { fonts } from "@packages/shared/common/fonts";
import { makePathAndPathFilenameForListeMesswerte } from "@packages/shared/common/paths/pdfPaths.ts";
import type {
  MesswerteDistanzForReport,
  MesswerteDistanzOriginal,
} from "@packages/shared/db/interfaces/messwerteDistanz.ts";
import pdfmake from "pdfmake";
import type { Content, TDocumentDefinitions } from "pdfmake/interfaces";
import { Cell, Table, Txt } from "pdfmake-wrapper";
import {
  centered,
  horizontalLeft,
  pageFooterWithPageNumbers,
} from "~/common-pdf/format-utils.ts";
import { BasicPdfDocumentFactoryDmsSdm } from "~/listen-messwerte/pdf-document-factories/BasicPdfDocumentFactoryDmsSdm.ts";
import { recursiveUnwrap } from "~/utils/pdfUnwrap.ts";

export class PdfDocumentFactoryDistanz extends BasicPdfDocumentFactoryDmsSdm<{
  messwerte: MesswerteDistanzForReport;
  messwerteOriginal: MesswerteDistanzOriginal;
}> {
  createDocumentDefinitionFromArray(
    items: (MesswerteDistanzForReport | string)[],
  ): TDocumentDefinitions {
    const widths = this.tableWidths();
    const tableBody = [
      this.createHeaderRow(),
      ...items.map((item) => this.createItemRow(item)),
    ] as Content[][];

    const table = new Table(tableBody)
      .widths(widths)
      .headerRows(1)
      .dontBreakRows(true)
      .layout({
        hLineWidth: (i, node) => {
          if (i === 0 || i === node.table.body.length) return 0;
          return i === node.table.headerRows ? 1 : 0;
        },
        hLineColor: () => "black",
        // hLineWidth: () => 0,
        // hLineColor: (i) => (i === 1 ? "black" : "#aaa"),

        vLineWidth: () => 0,
        paddingLeft: (i) => (i === 0 ? 0 : 6),
        paddingRight: (i, node) => (i === node.table.widths.length - 1 ? 0 : 6),
        paddingTop: () => 5,
        paddingBottom: () => 5,
      });

    // or: const pdf = new PdfMaker() ...
    const docDefinition: TDocumentDefinitions = {
      pageOrientation: "landscape",
      content: [this.headerElements(), table] as unknown as Content,
      footer: (currentPage: number, pageCount: number) =>
        recursiveUnwrap(
          pageFooterWithPageNumbers(currentPage, pageCount),
        ) as unknown as Content,
      defaultStyle: {
        font: "ArialNarrow",
        fontSize: 10,
      },
    };

    return recursiveUnwrap(docDefinition) as TDocumentDefinitions;
  }

  protected createHeaderRow() {
    return [
      centered("Bezeichnung").bold(),
      centered("RMR - km").bold(),
      horizontalLeft("Weg").bold(),
      centered("Messwert\nDatum").bold(),
      centered("zul. Delta\nMinus (mm)").bold(),
      centered("zul. Delta\nPlus (mm)").bold(),
      centered("Nullwert Distanz-\nmessung (m)").bold(),
      centered("Akt. Distanz\nMesswert (m)").bold(),
      centered("Vorhandenes \nDelta (mm)").bold(),
      horizontalLeft("Bemerkungen").bold(),
    ] as unknown as Content;
  }

  protected createItemRow(item: MesswerteDistanzForReport | string) {
    if (typeof item === "string") {
      // we fill the table row with one cell that contains the item/string
      // (which will usually be an empty string to create an empty row)
      return [
        {
          ...new Cell(horizontalLeft(item)),
          verticalAlignment: "top",
          colSpan: 10,
        },
        {},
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
    // else:
    return [
      {
        ...new Cell(centered(item.Messstelle)),
        verticalAlignment: "top",
      },
      {
        ...new Cell(centered(item.Kilometer)),
        verticalAlignment: "top",
      },
      {
        ...new Cell(horizontalLeft(item.Weg)),
        // TEST: ...new Cell(horizontalLeft("Dinslakener Str, Düker")),
        verticalAlignment: "top",
      },
      {
        ...new Cell(centered(item.Datum)),
        verticalAlignment: "top",
      },
      {
        ...new Cell(centered(item.zulDeltaMinusMm)),
        verticalAlignment: "top",
      },
      {
        ...new Cell(centered(item.zulDeltaPlusMm)),
        verticalAlignment: "top",
      },
      {
        ...new Cell(centered(item.nullwertDistanzMessungM)),
        verticalAlignment: "top",
      },
      {
        ...new Cell(centered(item.Distanzmessung)),
        verticalAlignment: "top",
      },
      {
        ...new Cell(centered(item.vorhandenesDeltaMmm)),
        verticalAlignment: "top",
      },
      {
        ...new Cell(horizontalLeft(item.Bemerkungen)),
        verticalAlignment: "top",
      },
    ] as unknown as Content;
  }

  protected headerElements() {
    const fromDateStringForHeadline = this.messstellenRange.fromDate
      ? `, ab: ${dayDateFormatForUI(this.messstellenRange.fromDate)}`
      : "";
    const selectionStringForHeadline = `Auswahl: ${this.messstellenRange.von} - ${this.messstellenRange.bis}${fromDateStringForHeadline}`;
    const headline = `${this.messstellenRange.messtyp} Messwerte - ${this.messstellenRange.region}`;

    return {
      columns: [
        new Txt(headline).font("Roboto").fontSize(18),
        new Txt(selectionStringForHeadline)
          .font("Roboto")
          .fontSize(10)
          .italics()
          .alignment("right")
          .relativePosition(0, 8), // vertically at the bottom
      ].filter((elem) => !!elem), // only non-null elements
      columnGap: 20,
      margin: [0, 0, 0, 10],
    };
  }

  protected tableWidths(): (number | string)[] {
    return [
      60,
      50, // "auto",
      80, // "auto"
      50,
      50,
      "auto",
      "auto",
      "*",
      70,
      "*",
    ];
  }

  protected async writePdfFromDocDefinition(
    docDefinition: TDocumentDefinitions,
  ) {
    pdfmake.setFonts(fonts);
    const outputDoc = pdfmake.createPdf(docDefinition);

    const { path: outputPath, pathFilename } =
      makePathAndPathFilenameForListeMesswerte(this.messstellenRange);

    if (!fs.existsSync(outputPath)) {
      fs.mkdirSync(outputPath, { recursive: true });
    }
    await outputDoc.write(pathFilename);

    console.log(`PDF created successfully at: ${pathFilename}`);
  }

  public async createPdfDocumentFromArray(
    items: (MesswerteDistanzForReport | string)[],
  ) {
    let docDefinition: TDocumentDefinitions;
    try {
      docDefinition = this.createDocumentDefinitionFromArray(items);
    } catch (err) {
      console.error("Error in createDocumentDefinitionFromArray:", err);
      throw err;
    }

    try {
      await this.writePdfFromDocDefinition(docDefinition);
    } catch (err) {
      console.error("Error in createPdfDocument:", err);
    }
  }
}
