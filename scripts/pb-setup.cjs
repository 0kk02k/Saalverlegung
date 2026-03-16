const PocketBase = require("pocketbase").default || require("pocketbase");

async function setup() {
  const pb = new PocketBase("http://127.0.0.1:8090");

  // Auth with token
  pb.authStore.save("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb2xsZWN0aW9uSWQiOiJwYmNfMzE0MjYzNTgyMyIsImV4cCI6MTc3Mzc0MTYxOSwiaWQiOiIxODlhNjcxdGM4MzFhb3EiLCJyZWZyZXNoYWJsZSI6dHJ1ZSwidHlwZSI6ImF1dGgifQ.Ny9XPkJdZUgHfZlzuFup8LWXiibsvT-SxjmiBSS5u7s");
  console.log("Auth token set, valid:", pb.authStore.isValid);

  // List collections
  const collections = await pb.collections.getFullList();
  console.log("Collections:", collections.map(c => c.name).join(", "));

  // Check users
  const users = await pb.collections.getOne("users");
  console.log("users fields:", users.fields.map(f => f.name).join(", "));

  // Add rolle if missing
  const hasRolle = users.fields.some(f => f.name === "rolle");
  if (!hasRolle) {
    await pb.collections.update("users", {
      fields: [
        ...users.fields,
        { name: "rolle", type: "select", required: false, values: ["anwalt", "richter", "gerichtsbeschaeftigter", "sonstige"], maxSelect: 1 },
      ],
    });
    console.log("rolle field added to users");
  } else {
    console.log("rolle field already exists");
  }

  // Check/create saalverlegung
  let sv;
  try {
    sv = await pb.collections.getOne("saalverlegung");
    console.log("saalverlegung exists, fields:", sv.fields.map(f => f.name).join(", "));
  } catch {
    sv = await pb.collections.create({
      name: "saalverlegung",
      type: "base",
      fields: [
        { name: "autor", type: "relation", required: true, collectionId: users.id, maxSelect: 1 },
        { name: "gericht_id", type: "text", required: true },
        { name: "gericht_name", type: "text", required: true },
        { name: "original_saal", type: "text", required: true },
        { name: "neuer_saal", type: "text", required: true },
        { name: "aktenzeichen", type: "text", required: false },
        { name: "verhandlungsdatum", type: "text", required: false },
        { name: "verhandlungszeit", type: "text", required: false },
        { name: "grund", type: "text", required: false },
        { name: "status", type: "select", required: false, values: ["aktiv", "aufgehoben", "abgelaufen"] },
      ],
      listRule: "@request.auth.id != ''",
      viewRule: "@request.auth.id != ''",
      createRule: "@request.auth.id != ''",
      updateRule: "@request.auth.id = autor.id",
      deleteRule: "@request.auth.id = autor.id",
    });
    console.log("saalverlegung collection created");
  }

  // Verify
  const svFinal = await pb.collections.getOne("saalverlegung");
  console.log("saalverlegung fields:", svFinal.fields.map(f => `${f.name}(${f.required ? "req" : "opt"})`).join(", "));
  console.log("rules:", { list: svFinal.listRule, create: svFinal.createRule, update: svFinal.updateRule });

  console.log("\nDone!");
}

setup().catch(e => console.error("Error:", e.data || e.message || e));
