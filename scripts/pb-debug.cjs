const PocketBase = require("pocketbase").default || require("pocketbase");

async function fix() {
  const pb = new PocketBase("http://127.0.0.1:8090");
  pb.authStore.save("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb2xsZWN0aW9uSWQiOiJwYmNfMzE0MjYzNTgyMyIsImV4cCI6MTc3Mzc0MTYxOSwiaWQiOiIxODlhNjcxdGM4MzFhb3EiLCJyZWZyZXNoYWJsZSI6dHJ1ZSwidHlwZSI6ImF1dGgifQ.Ny9XPkJdZUgHfZlzuFup8LWXiibsvT-SxjmiBSS5u7s");

  const sv = await pb.collections.getOne("saalverlegung");

  // Check if autodate fields exist
  const hasCreated = sv.fields.some(f => f.name === "created");
  const hasUpdated = sv.fields.some(f => f.name === "updated");
  console.log("Has created:", hasCreated, "Has updated:", hasUpdated);
  console.log("All fields:", sv.fields.map(f => `${f.name}(${f.type})`).join(", "));

  // Add autodate fields if missing
  if (!hasCreated || !hasUpdated) {
    const newFields = [...sv.fields];
    if (!hasCreated) {
      newFields.push({ name: "created", type: "autodate", onCreate: true, onUpdate: false });
    }
    if (!hasUpdated) {
      newFields.push({ name: "updated", type: "autodate", onCreate: true, onUpdate: true });
    }
    await pb.collections.update("saalverlegung", { fields: newFields });
    console.log("Autodate fields added");
  }

  // Test sort by created
  try {
    const res = await pb.collection("saalverlegung").getList(1, 50, { sort: "-created" });
    console.log("sort by -created: OK, items:", res.totalItems);
  } catch (e) {
    console.log("sort by -created failed:", JSON.stringify(e.data || e.message));
  }

  // Test with expand
  try {
    const res = await pb.collection("saalverlegung").getList(1, 50, { sort: "-created", expand: "autor" });
    console.log("sort + expand: OK, items:", res.totalItems);
  } catch (e) {
    console.log("sort + expand failed:", JSON.stringify(e.data || e.message));
  }

  console.log("Done!");
}

fix().catch(e => console.error("Error:", e.data || e.message || e));
