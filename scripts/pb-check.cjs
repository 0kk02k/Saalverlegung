const PocketBase = require("pocketbase").default || require("pocketbase");

async function check() {
  const pb = new PocketBase("http://127.0.0.1:8090");

  // Check health
  try {
    const health = await pb.health.check();
    console.log("PocketBase healthy:", health);
  } catch (e) {
    console.error("PocketBase not reachable:", e.message);
    return;
  }

  // Auth as superuser
  try {
    await pb.collection("_superusers").authWithPassword("oprothmann@gmx.de", "passwort123");
    console.log("Superuser auth OK");
  } catch (e) {
    console.error("Superuser auth failed:", e.data || e.message);
    return;
  }

  // List collections
  const collections = await pb.collections.getFullList();
  console.log("Collections:", collections.map(c => c.name).join(", "));

  // Check users collection auth options
  const users = collections.find(c => c.name === "users");
  if (users) {
    console.log("users fields:", users.fields.map(f => f.name).join(", "));
    console.log("users passwordAuth:", JSON.stringify(users.passwordAuth));
    console.log("users type:", users.type);
  }

  // Check saalverlegung collection
  const sv = collections.find(c => c.name === "saalverlegung");
  if (sv) {
    console.log("saalverlegung fields:", sv.fields.map(f => f.name).join(", "));
    console.log("saalverlegung listRule:", sv.listRule);
    console.log("saalverlegung createRule:", sv.createRule);
  } else {
    console.log("saalverlegung collection NOT FOUND");
  }

  // Test: try creating a user
  try {
    const testUser = await pb.collection("users").create({
      email: "test@test.de",
      password: "testtest123",
      passwordConfirm: "testtest123",
      name: "Test User",
    });
    console.log("Test user created:", testUser.id);
    // Clean up
    await pb.collection("users").delete(testUser.id);
    console.log("Test user deleted");
  } catch (e) {
    console.log("Test user create error:", JSON.stringify(e.data || e.message));
  }

  // Test: try auth
  try {
    // Create temp user for auth test
    await pb.collection("users").create({
      email: "authtest@test.de",
      password: "testtest123",
      passwordConfirm: "testtest123",
      name: "Auth Test",
    });
    // Clear admin auth to test user auth
    pb.authStore.clear();
    const authData = await pb.collection("users").authWithPassword("authtest@test.de", "testtest123");
    console.log("User auth OK, token exists:", !!authData.token);
    // Clean up
    await pb.collection("_superusers").authWithPassword("oprothmann@gmx.de", "passwort123");
    const found = await pb.collection("users").getFirstListItem('email="authtest@test.de"');
    await pb.collection("users").delete(found.id);
    console.log("Auth test user deleted");
  } catch (e) {
    console.log("Auth test error:", JSON.stringify(e.data || e.message));
  }
}

check().catch(e => console.error("Fatal:", e));
