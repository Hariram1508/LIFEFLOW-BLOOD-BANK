const test = require("node:test");
const assert = require("node:assert/strict");
const { app, seedDemoAdmin } = require("../server");

test("GET /api/health returns an API status and CORS header for allowed origin", async () => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const port = server.address().port;

  const response = await fetch(`http://127.0.0.1:${port}/api/health`, {
    headers: { Origin: "https://lifeflow-blood-bank-vert.vercel.app" },
  });
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, "ok");
  assert.ok(["connected", "disconnected"].includes(body.database));
  assert.equal(
    response.headers.get("access-control-allow-origin"),
    "https://lifeflow-blood-bank-vert.vercel.app",
  );
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

test("POST /api/auth/login authenticates the demo admin with localhost CORS", async () => {
  await seedDemoAdmin();
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const port = server.address().port;

  const response = await fetch(`http://127.0.0.1:${port}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: "http://localhost:5173",
    },
    body: JSON.stringify({ email: "admin@lifeflow.org", password: "LifeFlow@123" }),
  });
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.ok(body.token);
  assert.equal(body.user.email, "admin@lifeflow.org");
  assert.equal(
    response.headers.get("access-control-allow-origin"),
    "http://localhost:5173",
  );
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});
