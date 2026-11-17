import { Table, Txt } from "pdfmake-wrapper";
import type { DocModelHeadDMS } from "../../step4CreateDocModel/interfaces/docModel";
import type { BORDER_TYPE } from "./common/interfaces";
import { renderLabelValuePair } from "./common/subElements";
import { LIGHT, STRONG } from "./constants";

const TABLE_WIDTHS = [80, 100, 80, "auto"];

class LabelValueRow {
  private cells: (Txt | Table)[] = [];

  add(label: string, value: string | number | null, border: BORDER_TYPE) {
    this.cells.push(...renderLabelValuePair(label, value ?? " ", border));
    return this;
  }

  addEmpty() {
    this.cells.push(new Txt(""), new Txt(""));
    return this;
  }

  get row() {
    return this.cells;
  }
}

export const createPdfDataForHeadBlockDMS = (data: DocModelHeadDMS): Table => {
  const {
    aussentemperatur,
    bereich,
    leitungsdruck,
    messungTyp,
    messDatum,
    messUhrzeit,
    nr,
    wetter,
  } = data;

  const formattedUhrzeit = messUhrzeit.split(":").slice(0, 2).join(":");

  const table = new Table([
    new LabelValueRow()
      .add(messungTyp, nr, LIGHT)
      .add("Bereich", bereich, LIGHT).row,
    new LabelValueRow()
      .add("Messdatum", messDatum, STRONG)
      .add("Mess-Uhrzeit", formattedUhrzeit, STRONG).row,
    new LabelValueRow()
      .add("Wetter", wetter, STRONG)
      .add("Außentemperatur", aussentemperatur, STRONG).row,
    new LabelValueRow().add("Leitungsdruck", leitungsdruck, STRONG).addEmpty()
      .row,
  ]);

  table.widths(TABLE_WIDTHS).layout("noBorders").margin([0, 0, 0, 0]).bold();
  return table;
};
