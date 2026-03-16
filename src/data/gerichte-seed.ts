export interface Gericht {
  id: string;
  name: string;
  typ: "amtsgericht" | "landgericht" | "olg" | "arbeitsgericht" | "sozialgericht" | "verwaltungsgericht" | "finanzgericht";
  adresse: string;
  plz: string;
  stadtteil: string;
}

export const GERICHTE: Gericht[] = [
  { id: "kg", name: "Kammergericht (OLG)", typ: "olg", adresse: "Elßholzstr. 30-33", plz: "10781", stadtteil: "Schöneberg" },
  { id: "lg1-turm", name: "Landgericht Berlin I (Strafsachen) - Turmstr.", typ: "landgericht", adresse: "Turmstr. 91", plz: "10559", stadtteil: "Moabit" },
  { id: "lg1-tegeler", name: "Landgericht Berlin I (Strafsachen) - Tegeler Weg", typ: "landgericht", adresse: "Tegeler Weg 17-21", plz: "10589", stadtteil: "Charlottenburg" },
  { id: "lg2", name: "Landgericht Berlin II (Zivilsachen)", typ: "landgericht", adresse: "Littenstr. 12-17", plz: "10179", stadtteil: "Mitte" },
  { id: "ag-charlottenburg", name: "AG Charlottenburg", typ: "amtsgericht", adresse: "Amtsgerichtsplatz 1", plz: "14057", stadtteil: "Charlottenburg" },
  { id: "ag-kopenick", name: "AG Köpenick", typ: "amtsgericht", adresse: "Mandrellaplatz 6", plz: "12555", stadtteil: "Köpenick" },
  { id: "ag-kreuzberg", name: "AG Kreuzberg", typ: "amtsgericht", adresse: "Möckernstr. 130", plz: "10963", stadtteil: "Kreuzberg" },
  { id: "ag-lichtenberg", name: "AG Lichtenberg", typ: "amtsgericht", adresse: "Roedeliusplatz 1", plz: "10365", stadtteil: "Lichtenberg" },
  { id: "ag-mitte", name: "AG Mitte", typ: "amtsgericht", adresse: "Littenstr. 12-17", plz: "10179", stadtteil: "Mitte" },
  { id: "ag-neukoelln", name: "AG Neukölln", typ: "amtsgericht", adresse: "Karl-Marx-Str. 77/79", plz: "12043", stadtteil: "Neukölln" },
  { id: "ag-pankow", name: "AG Pankow/Weißensee", typ: "amtsgericht", adresse: "Parkstr. 71", plz: "13086", stadtteil: "Weißensee" },
  { id: "ag-schoeneberg", name: "AG Schöneberg", typ: "amtsgericht", adresse: "Grunewaldstr. 66-67", plz: "10823", stadtteil: "Schöneberg" },
  { id: "ag-spandau", name: "AG Spandau", typ: "amtsgericht", adresse: "Altstädter Ring 7", plz: "13597", stadtteil: "Spandau" },
  { id: "ag-tiergarten", name: "AG Tiergarten", typ: "amtsgericht", adresse: "Turmstr. 91", plz: "10559", stadtteil: "Moabit" },
  { id: "ag-wedding", name: "AG Wedding", typ: "amtsgericht", adresse: "Brunnenplatz 1", plz: "13357", stadtteil: "Wedding" },
  { id: "arbg", name: "Arbeitsgericht Berlin", typ: "arbeitsgericht", adresse: "Magdeburger Platz 1", plz: "10785", stadtteil: "Tiergarten" },
  { id: "lag", name: "Landesarbeitsgericht Berlin-Brandenburg", typ: "arbeitsgericht", adresse: "Magdeburger Platz 1", plz: "10785", stadtteil: "Tiergarten" },
  { id: "sg", name: "Sozialgericht Berlin", typ: "sozialgericht", adresse: "Invalidenstr. 52", plz: "10557", stadtteil: "Moabit" },
  { id: "vg", name: "Verwaltungsgericht Berlin", typ: "verwaltungsgericht", adresse: "Kirchstr. 7", plz: "10557", stadtteil: "Moabit" },
  { id: "ovg", name: "Oberverwaltungsgericht Berlin-Brandenburg", typ: "verwaltungsgericht", adresse: "Hardenbergstr. 31", plz: "10623", stadtteil: "Charlottenburg" },
  { id: "fg", name: "Finanzgericht Berlin-Brandenburg", typ: "finanzgericht", adresse: "Von-Schön-Str. 10", plz: "03050", stadtteil: "Cottbus" },
];

export const GERICHT_TYP_LABELS: Record<Gericht["typ"], string> = {
  olg: "Oberlandesgericht",
  landgericht: "Landgerichte",
  amtsgericht: "Amtsgerichte",
  arbeitsgericht: "Arbeitsgerichte",
  sozialgericht: "Sozialgerichte",
  verwaltungsgericht: "Verwaltungsgerichte",
  finanzgericht: "Finanzgerichte",
};
