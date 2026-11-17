import { Table, Txt } from "pdfmake-wrapper";
import type { BORDER_TYPE } from "~/messprotokolle/dms/step5RenderDocDefinition/components/common/interfaces.ts";
import type { DocModelHeadSDM } from "~/messprotokolle/sdm/step4CreateDocModel/interfaces/docModel.ts";
import { renderLabelValuePair } from "./common/subElements";
import { LIGHT, STRONG } from "./constants";

const TABLE_WIDTHS = [80, 100, 80, "auto"]; // for the first table
const TABLE_WIDTHS2 = [120, 100, 80, "auto"]; // for the second table

class LabelValueRow {
  private cells: (Txt | Table)[] = [];

  add(
    label: string,
    value: string | number | null,
    border: BORDER_TYPE,
    width: number | null = null,
  ) {
    this.cells.push(
      ...renderLabelValuePair(label, value ?? " ", border, null, width),
    );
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

export const createPdfDataForHeadBlockSDM = (
  data: DocModelHeadSDM,
): [Table, Table] => {
  const {
    messungTyp,
    nr,
    bereich,
    messDatum,
    messUhrzeit,
    wetter,
    rohrTemperatur,
    temperaturVergleichsStab,
  } = data;

  const formattedUhrzeit = messUhrzeit.split(":").slice(0, 2).join(":");

  const table1 = new Table([
    new LabelValueRow()
      .add(messungTyp, nr, LIGHT)
      .add("Bereich", bereich, LIGHT).row,
    new LabelValueRow()
      .add("Messdatum", messDatum, STRONG)
      .add("Mess-Uhrzeit", formattedUhrzeit, STRONG).row,
  ]);

  table1.widths(TABLE_WIDTHS).layout("noBorders").margin([0, 0, 0, 0]).bold();

  const table2 = new Table([
    new LabelValueRow().add("Wetter", wetter, STRONG, 150).addEmpty().row,
    new LabelValueRow()
      .add("Rohrtemperatur", rohrTemperatur, STRONG, 150)
      .addEmpty().row,
    new LabelValueRow()
      .add("Temperaturvergleichsstab", temperaturVergleichsStab, STRONG, 150)
      .addEmpty().row,
  ]);

  table2.widths(TABLE_WIDTHS2).layout("noBorders").margin([0, 10, 0, 0]).bold();

  return [table1, table2];
};
