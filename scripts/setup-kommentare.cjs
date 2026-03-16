const PocketBase = require("pocketbase").default || require("pocketbase");

async function setupKommentare() {
  const pb = new PocketBase("http://127.0.0.1:8090");

  // Auth with token from pb-setup.cjs
  pb.authStore.save("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb2xsZWN0aW9uSWQiOiJwYmNfMzE0MjYzNTgyMyIsImV4cCI6MTc3Mzc0MTYxOSwiaWQiOiIxODlhNjcxdGM4MzFhb3EiLCJyZWZyZXNoYWJsZSI6dHJ1ZSwidHlwZSI6ImF1dGgifQ.Ny9XPkJdZUgHfZlzuFup8LWXiibsvT-SxjmiBSS5u7s");
  
  if (!pb.authStore.isValid) {
    console.error("Token invalid. Ensure admin token is correct.");
    return;
  }

  try {
    const users = await pb.collections.getOne("users");
    const saalverlegung = await pb.collections.getOne("saalverlegung");

    try {
      const kommentare = await pb.collections.getOne("kommentare");
      console.log("Collection kommentare already exists.");
    } catch {
      await pb.collections.create({
        name: "kommentare",
        type: "base",
        fields: [
          { name: "saalverlegung_id", type: "relation", required: true, collectionId: saalverlegung.id, maxSelect: 1 },
          { name: "autor_id", type: "relation", required: true, collectionId: users.id, maxSelect: 1 },
          { name: "text", type: "text", required: true, options: { min: 1, max: 2000 } },
          { name: "created", type: "autodate", onCreate: true, onUpdate: false },
          { name: "updated", type: "autodate", onCreate: true, onUpdate: true }
        ],
        listRule: "@request.auth.id != ''",
        viewRule: "@request.auth.id != ''",
        createRule: "@request.auth.id != ''",
        updateRule: "@request.auth.id = autor_id.id",
        deleteRule: "@request.auth.id = autor_id.id",
      });
      console.log("Collection kommentare created successfully.");
    }
  } catch (error) {
    console.error("Error setting up kommentare collection:", error.data || error.message || error);
  }
}

setupKommentare();
