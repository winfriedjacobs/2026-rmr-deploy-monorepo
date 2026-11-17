import fs from "node:fs";
import type { Region } from "@packages/shared/common/constants/regions";
import { fonts } from "@packages/shared/common/fonts";
import { makePathAndPathFilenameForListeNullwerte } from "@packages/shared/common/paths/pdfPaths";
import type {
  DistanzstellenRange,
  MessstellenRange,
} from "@packages/shared/db/dbTypes";
import pdfmake from "pdfmake";
import type { Content, TDocumentDefinitions } from "pdfmake/interfaces";
import { Table, Txt } from "pdfmake-wrapper";
import { pageFooterWithPageNumbers } from "~/common-pdf/format-utils.ts";
import type { TNullwertePair } from "~/listen-nullwerte/types.ts";
import { recursiveUnwrap } from "~/utils/pdfUnwrap.ts";

export abstract class BasicPdfDocumentFactory<T extends TNullwertePair> {
  protected messstellenRange: MessstellenRange | DistanzstellenRange;
  protected region: Region;

  protected abstract headlinePrefix: string;

  constructor(
    messstellenRange: MessstellenRange | DistanzstellenRange,
    region: Region,
  ) {
    this.messstellenRange = messstellenRange;
    this.region = region;
  }

  private async writePdfFromDocDefinition(docDefinition: TDocumentDefinitions) {
    pdfmake.setFonts(fonts);
    const outputDoc = pdfmake.createPdf(docDefinition);

    const { path: outputPath, pathFilename } =
      makePathAndPathFilenameForListeNullwerte(this.messstellenRange);

    if (!fs.existsSync(outputPath)) {
      fs.mkdirSync(outputPath, { recursive: true });
    }
    await outputDoc.write(pathFilename);

    console.log(`PDF created successfully at: ${pathFilename}`);
  }

  createDocumentDefinitionFromArray(
    items: T["nullwerte"][],
  ): TDocumentDefinitions {
    const tableBody = [
      this.createHeaderRow(),
      ...items.map((item) => this.createItemRow(item)),
    ] as Content[][];

    const table = new Table(tableBody)
      .widths([
        "auto",
        20,
        20,
        "auto",
        "auto",
        "auto",
        "auto",
        "auto",
        "auto",
        "*",
        70,
      ])
      .headerRows(1)
      .dontBreakRows(true)
      .layout({
        hLineWidth: (i, node) => {
          if (i === 0 || i === node.table.body.length) return 0;
          return i === node.table.headerRows ? 2 : 1;
        },
        vLineWidth: () => 0,
        hLineColor: (i) => (i === 1 ? "black" : "#aaa"),
        paddingLeft: (i) => (i === 0 ? 0 : 6),
        paddingRight: (i, node) => (i === node.table.widths.length - 1 ? 0 : 6),
        paddingTop: () => 5,
        paddingBottom: () => 5,
      });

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

  protected headerElements() {
    const selectionStringForHeadline = `Auswahl: ${this.messstellenRange.von} - ${this.messstellenRange.bis}`;
    const headline = `${this.headlinePrefix} Nullwerte ${this.region}`;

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

  protected abstract createHeaderRow(): Content;
  protected abstract createItemRow(item: T["nullwerte"]): Content;

  public async createPdfDocumentFromArray(items: T["nullwerte"][]) {
    const docDefinition = this.createDocumentDefinitionFromArray(items);
    try {
      await this.writePdfFromDocDefinition(docDefinition);
    } catch (err) {
      console.error("Error in createPdfDocument:", err);
    }
  }
}
