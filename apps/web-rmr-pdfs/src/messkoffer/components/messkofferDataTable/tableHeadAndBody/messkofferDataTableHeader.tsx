import {
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import {
  spaltenIsoLaengsdehnung,
  spaltenIsoUmfangsdehnung,
  spaltenLaengsdehnung,
  spaltenNamenHinten,
  spaltenNamenVorne,
  spaltenUmfangsdehnung,
} from "~/messkoffer/components/messkofferDataTable/constants";

export function MesskofferDataTableHeader() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead className="text-center border border-border" rowSpan={2}>
          Zeile
        </TableHead>
        <TableHead className="text-center border border-border" rowSpan={2}>
          <p>Fehler-Typ und</p>
          <p>Behandlung</p>
        </TableHead>
        {spaltenNamenVorne.map((name) => (
          <TableHead
            key={name}
            className="text-center border border-border"
            rowSpan={2}
          >
            {name}
          </TableHead>
        ))}
        <TableHead
          key={spaltenLaengsdehnung[0]}
          colSpan={spaltenLaengsdehnung[1].length}
          className="text-center border border-border"
        >
          {spaltenLaengsdehnung[0]}
        </TableHead>
        <TableHead
          key={spaltenUmfangsdehnung[0]}
          colSpan={spaltenUmfangsdehnung[1].length}
          className="text-center border border-border"
        >
          {spaltenUmfangsdehnung[0]}
        </TableHead>
        <TableHead
          key={spaltenIsoLaengsdehnung[0]}
          colSpan={spaltenIsoLaengsdehnung[1].length}
          className="text-center border border-border"
        >
          {spaltenIsoLaengsdehnung[0]}
        </TableHead>
        <TableHead
          key={spaltenIsoUmfangsdehnung[0]}
          colSpan={spaltenIsoUmfangsdehnung[1].length}
          className="text-center border border-border"
        >
          {spaltenIsoUmfangsdehnung[0]}
        </TableHead>
        {spaltenNamenHinten.map((name) => (
          <TableHead
            key={name}
            className="text-center border border-border"
            rowSpan={2}
          >
            {name}
          </TableHead>
        ))}
      </TableRow>
      <TableRow>
        {spaltenLaengsdehnung[1].map((number) => (
          <TableCell key={number} className="text-center border border-border">
            {number}
          </TableCell>
        ))}
        {spaltenUmfangsdehnung[1].map((number) => (
          <TableCell key={number} className="text-center border border-border">
            {number}
          </TableCell>
        ))}
        {spaltenIsoLaengsdehnung[1].map((number) => (
          <TableCell key={number} className="text-center border border-border">
            {number}
          </TableCell>
        ))}
        {spaltenIsoUmfangsdehnung[1].map((number) => (
          <TableCell key={number} className="text-center border border-border">
            {number}
          </TableCell>
        ))}
      </TableRow>
    </TableHeader>
  );
}
