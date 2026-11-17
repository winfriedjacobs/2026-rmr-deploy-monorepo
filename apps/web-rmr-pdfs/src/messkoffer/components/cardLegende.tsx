import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";

export function LegendeContent() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start gap-3">
        <div className="w-6 h-6 bg-white rounded border border-gray-400 shrink-0" />
        <span className="text-[17px]">
          Die Zeile ist fehlerfrei und kann importiert werden.
        </span>
      </div>
      <div className="flex items-start gap-3">
        <div className="w-6 h-6 bg-red-300 rounded shrink-0" />
        <span className="text-[17px]">
          Daten-/Importfehler; fehlerhafte Zellen rot gerahmt:
        </span>
        <div className="w-6 h-6 bg-red-500 shrink-0">
          <div className="w-3.5 h-3.5 m-1.25 bg-white rounded-xs" />
        </div>
      </div>
      <div className="flex items-start gap-3">
        <div className="w-6 h-6 bg-violet-300 rounded shrink-0" />
        <span className="text-[17px]">
          Messung für diese Messstelle / dieses Datum bereits vorhanden
        </span>
      </div>
      <div className="flex items-start gap-3">
        <div className="w-6 h-6 bg-yellow-300 rounded shrink-0" />
        <span className="text-[17px]">
          Ohne Nullmessung für diese Messstelle
        </span>
      </div>
      <div className="flex items-start gap-3">
        <div className="w-6 h-6 bg-gray-300 rounded shrink-0" />
        <span className="text-[17px]">
          Fehler ignorieren, Zeile nicht importieren
        </span>
      </div>
      <div className="flex items-start gap-3">
        <div className="w-6 h-6 bg-green-200 rounded shrink-0" />
        <span className="text-[17px]">
          Der Daten-/Importfehler in dieser Zeile wurde korrigiert
        </span>
      </div>
    </div>
  );
}

export function CardLegende() {
  return (
    <Card className="shadow-md w-160 flex-none">
      <CardHeader className="py-4 border-b mb-4">
        <CardTitle className="text-xl">Legende</CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        <LegendeContent />
      </CardContent>
    </Card>
  );
}
