import type { Region } from "@packages/shared/common/constants/regions";

export const maxMessstellenNummerFuerNord = 1800;
// Willkürlich gewählt -- nämlich eine "Grenz-"Zahl
// zwischen 1681 (akt. Max Nord) und 2013 (akt. Min West)

export const maxMessstellenNummerFuerWest = 5559;

export function getNordWestHomberg(idMessstelle: string | number): Region {
  const idAsNumber: number =
    typeof idMessstelle === "number"
      ? idMessstelle
      : Number.parseInt(idMessstelle, 10);

  if (Number.isNaN(idAsNumber)) {
    return " ";
  }
  if (idAsNumber <= maxMessstellenNummerFuerNord) {
    return "Nord";
  }
  if (idAsNumber <= maxMessstellenNummerFuerWest) {
    return "West";
  }
  return "Homberg";
}
