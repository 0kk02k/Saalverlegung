const PB = require("pocketbase").default || require("pocketbase");
const pb = new PB("http://127.0.0.1:8090");
pb.authStore.save(process.env.PB_TOKEN);

async function check() {
  const c = await pb.collections.getOne("saalverlegung");
  console.log("Fields:");
  c.fields.forEach(f => console.log(`  ${f.name} (${f.type}, req=${f.required})`));
  console.log("Rules:", JSON.stringify({ list: c.listRule, create: c.createRule, update: c.updateRule }, null, 2));
}
check().catch(e => console.error(e.data || e.message));
