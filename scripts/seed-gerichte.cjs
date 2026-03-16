const PocketBase = require("pocketbase").default || require("pocketbase");

const GERICHTE = [
  { gericht_id: "kg", name: "Kammergericht (OLG)", typ: "olg", adresse: "Elßholzstr. 30-33", plz: "10781", stadtteil: "Schöneberg", aktiv: true },
  { gericht_id: "lg1-turm", name: "Landgericht Berlin I (Strafsachen) - Turmstr.", typ: "landgericht", adresse: "Turmstr. 91", plz: "10559", stadtteil: "Moabit", aktiv: true },
  { gericht_id: "lg1-tegeler", name: "Landgericht Berlin I (Strafsachen) - Tegeler Weg", typ: "landgericht", adresse: "Tegeler Weg 17-21", plz: "10589", stadtteil: "Charlottenburg", aktiv: true },
  { gericht_id: "lg2", name: "Landgericht Berlin II (Zivilsachen)", typ: "landgericht", adresse: "Littenstr. 12-17", plz: "10179", stadtteil: "Mitte", aktiv: true },
  { gericht_id: "ag-charlottenburg", name: "AG Charlottenburg", typ: "amtsgericht", adresse: "Amtsgerichtsplatz 1", plz: "14057", stadtteil: "Charlottenburg", aktiv: true },
  { gericht_id: "ag-kopenick", name: "AG Köpenick", typ: "amtsgericht", adresse: "Mandrellaplatz 6", plz: "12555", stadtteil: "Köpenick", aktiv: true },
  { gericht_id: "ag-kreuzberg", name: "AG Kreuzberg", typ: "amtsgericht", adresse: "Möckernstr. 130", plz: "10963", stadtteil: "Kreuzberg", aktiv: true },
  { gericht_id: "ag-lichtenberg", name: "AG Lichtenberg", typ: "amtsgericht", adresse: "Roedeliusplatz 1", plz: "10365", stadtteil: "Lichtenberg", aktiv: true },
  { gericht_id: "ag-mitte", name: "AG Mitte", typ: "amtsgericht", adresse: "Littenstr. 12-17", plz: "10179", stadtteil: "Mitte", aktiv: true },
  { gericht_id: "ag-neukoelln", name: "AG Neukölln", typ: "amtsgericht", adresse: "Karl-Marx-Str. 77/79", plz: "12043", stadtteil: "Neukölln", aktiv: true },
  { gericht_id: "ag-pankow", name: "AG Pankow/Weißensee", typ: "amtsgericht", adresse: "Parkstr. 71", plz: "13086", stadtteil: "Weißensee", aktiv: true },
  { gericht_id: "ag-schoeneberg", name: "AG Schöneberg", typ: "amtsgericht", adresse: "Grunewaldstr. 66-67", plz: "10823", stadtteil: "Schöneberg", aktiv: true },
  { gericht_id: "ag-spandau", name: "AG Spandau", typ: "amtsgericht", adresse: "Altstädter Ring 7", plz: "13597", stadtteil: "Spandau", aktiv: true },
  { gericht_id: "ag-tiergarten", name: "AG Tiergarten", typ: "amtsgericht", adresse: "Turmstr. 91", plz: "10559", stadtteil: "Moabit", aktiv: true },
  { gericht_id: "ag-wedding", name: "AG Wedding", typ: "amtsgericht", adresse: "Brunnenplatz 1", plz: "13357", stadtteil: "Wedding", aktiv: true },
  { gericht_id: "arbg", name: "Arbeitsgericht Berlin", typ: "arbeitsgericht", adresse: "Magdeburger Platz 1", plz: "10785", stadtteil: "Tiergarten", aktiv: true },
  { gericht_id: "lag", name: "Landesarbeitsgericht Berlin-Brandenburg", typ: "arbeitsgericht", adresse: "Magdeburger Platz 1", plz: "10785", stadtteil: "Tiergarten", aktiv: true },
  { gericht_id: "sg", name: "Sozialgericht Berlin", typ: "sozialgericht", adresse: "Invalidenstr. 52", plz: "10557", stadtteil: "Moabit", aktiv: true },
  { gericht_id: "vg", name: "Verwaltungsgericht Berlin", typ: "verwaltungsgericht", adresse: "Kirchstr. 7", plz: "10557", stadtteil: "Moabit", aktiv: true },
  { gericht_id: "ovg", name: "Oberverwaltungsgericht Berlin-Brandenburg", typ: "verwaltungsgericht", adresse: "Hardenbergstr. 31", plz: "10623", stadtteil: "Charlottenburg", aktiv: true },
  { gericht_id: "fg", name: "Finanzgericht Berlin-Brandenburg", typ: "finanzgericht", adresse: "Von-Schön-Str. 10", plz: "03050", stadtteil: "Cottbus", aktiv: true },
];

async function main() {
  const pb = new PocketBase("http://127.0.0.1:8090");

  const token = process.env.PB_TOKEN;
  if (!token) {
    console.error("Fehler: $env:PB_TOKEN muss gesetzt sein.");
    process.exit(1);
  }
  pb.authStore.save(token);

  let collection;
  try {
    collection = await pb.collections.getOne("gerichte");
    console.log("[OK] Collection 'gerichte' existiert bereits.");
  } catch {
    console.log("[...] Erstelle Collection 'gerichte'...");
    collection = await pb.collections.create({
      name: "gerichte",
      type: "base",
      fields: [
        { name: "gericht_id", type: "text", required: true },
        { name: "name", type: "text", required: true },
        { name: "typ", type: "select", required: true, values: ["olg", "landgericht", "amtsgericht", "arbeitsgericht", "sozialgericht", "verwaltungsgericht", "finanzgericht"], maxSelect: 1 },
        { name: "adresse", type: "text", required: false },
        { name: "plz", type: "text", required: false },
        { name: "stadtteil", type: "text", required: false },
        { name: "aktiv", type: "bool", required: false },
      ],
      listRule: "",
      viewRule: "",
      createRule: null,
      updateRule: null,
      deleteRule: null,
      indexes: [
        "CREATE UNIQUE INDEX idx_gericht_id ON gerichte (gericht_id)",
      ],
    });
    console.log("[OK] Collection 'gerichte' erstellt.");
  }

  const existing = await pb.collection("gerichte").getFullList({ requestKey: null });
  const existingIds = new Set(existing.map((r) => r.gericht_id));

  let created = 0;
  let skipped = 0;

  for (const g of GERICHTE) {
    if (existingIds.has(g.gericht_id)) {
      skipped++;
      continue;
    }
    await pb.collection("gerichte").create(g);
    created++;
    console.log(`  + ${g.name}`);
  }

  console.log(`\n[OK] Seed abgeschlossen: ${created} erstellt, ${skipped} uebersprungen.`);
}

main().catch((e) => {
  console.error("Fehler:", e.data || e.message || e);
  process.exit(1);
});
