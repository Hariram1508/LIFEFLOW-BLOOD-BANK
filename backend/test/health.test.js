const test = require("node:test");
const assert = require("node:assert/strict");
const { app } = require("../server");

test("GET /api/health returns an API status", async () => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const port = server.address().port;

  const response = await fetch(`http://127.0.0.1:${port}/api/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, "ok");
  assert.ok(["connected", "disconnected"].includes(body.database));
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});
