const PB = require("pocketbase").default || require("pocketbase");

async function main() {
  const pb = new PB("http://127.0.0.1:8090");
  const token = process.env.PB_TOKEN;
  if (!token) {
    console.error("$env:PB_TOKEN muss gesetzt sein.");
    process.exit(1);
  }
  pb.authStore.save(token);

  try {
    await pb.collections.getOne("bewertungen");
    console.log("[OK] Collection 'bewertungen' existiert bereits.");
  } catch {
    console.log("[...] Erstelle Collection 'bewertungen'...");
    await pb.collections.create({
      name: "bewertungen",
      type: "base",
      fields: [
        { name: "bewerter", type: "relation", required: true, collectionId: "_pb_users_auth_", maxSelect: 1 },
        { name: "bewerteter", type: "relation", required: true, collectionId: "_pb_users_auth_", maxSelect: 1 },
        { name: "wert", type: "number", required: true, min: 1, max: 5 },
        { name: "kommentar", type: "text", required: false },
      ],
      listRule: '@request.auth.id != ""',
      viewRule: '@request.auth.id != ""',
      createRule: '@request.auth.id != "" && @request.auth.id = bewerter && @request.auth.id != bewerteter',
      updateRule: '@request.auth.id = bewerter',
      deleteRule: '@request.auth.id = bewerter',
      indexes: [
        "CREATE UNIQUE INDEX idx_bewertung_unique ON bewertungen (bewerter, bewerteter)",
      ],
    });
    console.log("[OK] Collection 'bewertungen' erstellt mit Unique-Index.");
  }

  // Users-Collection: reputation_score und bewertungen_count hinzufuegen falls nicht vorhanden
  try {
    const users = await pb.collections.getOne("_pb_users_auth_");
    const fieldNames = users.fields.map(f => f.name);

    const updates = [];
    if (!fieldNames.includes("reputation_score")) {
      updates.push({ name: "reputation_score", type: "number", required: false, min: 0, max: 5 });
    }
    if (!fieldNames.includes("bewertungen_count")) {
      updates.push({ name: "bewertungen_count", type: "number", required: false });
    }

    if (updates.length > 0) {
      await pb.collections.update("_pb_users_auth_", {
        fields: [...users.fields, ...updates],
      });
      console.log("[OK] Users-Collection um reputation_score/bewertungen_count erweitert.");
    } else {
      console.log("[OK] Users-Collection hat bereits alle Felder.");
    }
  } catch (e) {
    console.error("Fehler bei Users-Update:", e.data || e.message);
  }
}

main().catch(e => {
  console.error("Fehler:", e.data || e.message);
  process.exit(1);
});
