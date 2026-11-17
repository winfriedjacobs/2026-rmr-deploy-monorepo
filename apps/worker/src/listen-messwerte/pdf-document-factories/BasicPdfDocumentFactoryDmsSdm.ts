import fs from "node:fs";
import { dayDateFormatForUI } from "@apps/web-rmr-pdfs/utils/date.ts";
import { fonts } from "@packages/shared/common/fonts";
import { makePathAndPathFilenameForListeMesswerte } from "@packages/shared/common/paths/pdfPaths.ts";
import pdfmake from "pdfmake";
import type { Content, TDocumentDefinitions } from "pdfmake/interfaces";
import { Table, Txt } from "pdfmake-wrapper";
import { pageFooterWithPageNumbers } from "~/common-pdf/format-utils.ts";
import type {
  MessstellenRangeFor,
  TMesswertePair,
} from "~/listen-messwerte/types.ts";
import { recursiveUnwrap } from "~/utils/pdfUnwrap.ts";

export abstract class BasicPdfDocumentFactoryDmsSdm<T extends TMesswertePair> {
  protected messstellenRange: MessstellenRangeFor<T>;

  constructor(messstellenRange: MessstellenRangeFor<T>) {
    this.messstellenRange = messstellenRange;
  }

  createDocumentDefinitionFromArray(
    items: (T["messwerte"] | string)[],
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
        // hLineWidth: (i, node) => {
        //   if (i === 0 || i === node.table.body.length) return 0;
        //   return i === node.table.headerRows ? 2 : 1;
        // },
        // hLineColor: (i) => (i === 1 ? "black" : "#aaa"),
        hLineWidth: () => 0,
        vLineWidth: () => 0,
        paddingLeft: (i) => (i === 0 ? 0 : 6),
        paddingRight: (i, node) => (i === node.table.widths.length - 1 ? 0 : 6),
        paddingTop: () => 5,
        paddingBottom: () => 5,
      });

    // or: const pdf = new PdfMaker() ...
    const docDefinition: TDocumentDefinitions = {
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

  protected abstract createHeaderRow(): Content;

  protected abstract createItemRow(item: T["messwerte"] | string): Content;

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

  protected abstract tableWidths(): (number | string)[];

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

  public async createPdfDocumentFromArray(items: (T["messwerte"] | string)[]) {
    const docDefinition = this.createDocumentDefinitionFromArray(items);
    try {
      await this.writePdfFromDocDefinition(docDefinition);
    } catch (err) {
      console.error("Error in createPdfDocument:", err);
    }
  }
}
