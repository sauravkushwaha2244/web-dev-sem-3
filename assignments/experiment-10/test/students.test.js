const test = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const { randomUUID } = require("node:crypto");
const { MongoClient } = require("mongodb");
const createApp = require("../src/app");

test("student API with a temporary MongoDB database", async (t) => {
  const client = new MongoClient("mongodb://127.0.0.1:27017", { serverSelectionTimeoutMS: 4000 });
  await client.connect();
  const db = client.db("exp10_test_" + randomUUID());
  let server;
  t.after(async () => {
    if (server?.listening) await new Promise(resolve => server.close(resolve));
    try { await db.dropDatabase(); } finally { await client.close(); }
  });
  async function listen() {
    server = createApp(db).listen(0, "127.0.0.1");
    await once(server, "listening");
  }
  async function request(method, path, status, data) {
    const url = "http://127.0.0.1:" + server.address().port + "/students" + path;
    const response = await fetch(url, {
      method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data)
    });
    assert.equal(response.status, status);
    return response.json();
  }
  await listen();
  assert.deepEqual(await request("GET", "", 200), []);
  await request("POST", "", 400, { name: " " });
  await request("GET", "/abc", 400);
  const first = await request("POST", "", 201, { name: " Aarav " });
  assert.deepEqual(first, { id: 1, name: "Aarav" });
  await new Promise(resolve => server.close(resolve));
  await listen();
  assert.deepEqual(await request("GET", "/1", 200), first);
  assert.deepEqual(await request("PUT", "/1", 200, { name: "Diya" }), { id: 1, name: "Diya" });
  await request("DELETE", "/1", 200);
  for (const method of ["GET", "PUT", "DELETE"]) {
    await request(method, "/1", 404, { PUT: { name: "Test" } }[method]);
  }
  const created = await Promise.all(["A", "B"].map(name => request("POST", "", 201, { name })));
  assert.deepEqual(created.map(s => s.id).sort(), [2, 3]);
  assert.deepEqual((await request("GET", "", 200)).map(s => s.id), [2, 3]);
});
