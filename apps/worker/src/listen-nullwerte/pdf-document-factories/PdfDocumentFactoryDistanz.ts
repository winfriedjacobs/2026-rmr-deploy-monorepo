import type {
  NullwerteDistanz,
  NullwerteDistanzOriginal,
} from "@packages/shared/db/interfaces/nullwerteDistanz";
import type { Content, TDocumentDefinitions } from "pdfmake/interfaces";
import { Cell, Table, Txt } from "pdfmake-wrapper";
import {
  centered,
  horizontalLeft,
  pageFooterWithPageNumbers,
} from "~/common-pdf/format-utils.ts";
import { recursiveUnwrap } from "~/utils/pdfUnwrap.ts";
import { BasicPdfDocumentFactory } from "./BasicPdfDocumentFactory.ts";

export class PdfDocumentFactoryDistanz extends BasicPdfDocumentFactory<{
  nullwerte: NullwerteDistanz;
  nullwerteOriginal: NullwerteDistanzOriginal;
}> {
  protected headlinePrefix = "Distanz";
  private widths = [55, 55, 40, 40, 55, 55, "*"];

  createDocumentDefinitionFromArray(
    items: NullwerteDistanz[],
  ): TDocumentDefinitions {
    // TODO HIER WEITERMACHEN: Ziel: nach jeder Messstelle eine leere Zeile, außerdem die horizontalen Linien entfernen

    const updatedItems: unknown[] = [];
    let previous: unknown = null;
    for (const item of items) {
      if (previous !== null && previous !== item.Messstelle) {
        updatedItems.push(this.createEmptyRow(true));
        updatedItems.push(this.createEmptyRow(false));
      }
      updatedItems.push(this.createItemRow(item));
      previous = item.Messstelle;
    }

    const tableBody = [this.createHeaderRow(), ...updatedItems] as Content[][];

    const table = new Table(tableBody)
      .widths(this.widths)
      .headerRows(1)
      .dontBreakRows(true)
      .layout({
        vLineWidth: () => 0,
        hLineWidth: (i, node) => {
          if (typeof i === "undefined") return 0;
          if (i === 0 || i === node.table.body.length) return 0;
          if (i === node.table.headerRows) return 2;
          // biome-ignore lint/suspicious/noExplicitAny: lint/suspicious/noExplicitAny
          return (node.table.body[i][0] as any)?.border?.[1] ||
            // biome-ignore lint/suspicious/noExplicitAny: lint/suspicious/noExplicitAny
            (node.table.body[i - 1][0] as any)?.border?.[3]
            ? 1
            : 0;
        },
        hLineColor: (i) => (i === 1 ? "black" : "#aaa"),
        paddingLeft: (i) => (i === 0 ? 0 : 6),
        paddingRight: (i, node) => (i === node.table.widths.length - 1 ? 0 : 6),
        paddingTop: (i, node) => {
          if (typeof i === "undefined") return 0;
          return node.table.body[i][0]?.colSpan === node.table.widths.length
            ? 0
            : 5;
        },
        paddingBottom: (i, node) => {
          if (typeof i === "undefined") return 0;
          return node.table.body[i][0]?.colSpan === node.table.widths.length
            ? 0
            : 5;
        },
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

  protected createHeaderRow() {
    return [
      centered("Bezeichnung").bold(),
      centered("RMR - km").bold(),
      centered("zul Delta\nMinus").bold(),
      centered("zul Delta\nPlus").bold(),
      centered(`Distanz-\nmessung`).bold(),
      centered(`Datum`).bold(),
      horizontalLeft(`Bemerkungen`).bold(),
    ] as unknown as Content;
  }

  protected createItemRow(item: NullwerteDistanz) {
    return [
      centered(item.Messstelle ?? ""),
      centered(item.Kilometer),
      centered(item["zul Delta Minus"]),
      centered(item["zul Delta Plus"]),
      centered(item.Distanzmessung),
      centered(item.Datum),
      horizontalLeft(item.Bemerkungen),
    ] as unknown as Content;
  }

  private createEmptyRow(withBorder: boolean) {
    const internalMargin: [number, number, number, number] = [0, 0, 0, 0];
    let cell = new Cell(
      new Txt("")
        .alignment("center")
        .fontSize(4.25) // 0,15 cm height (1cm = 28.35pt, 0.3cm = 8.5pt)
        .margin(internalMargin),
    ).colSpan(this.widths.length);
    if (withBorder) {
      cell = cell.border([false, false, false, true]); // [links, oben, rechts, unten] → Nur UNTEN eine Linie
    }
    return [
      cell,
      ...Array(this.widths.length - 1).fill({}), // placeholders, needed for colSpan()
    ];
  }
}
