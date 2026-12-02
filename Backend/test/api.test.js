import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "../src/app.js";

const secret = "local-testing-secret-long-enough-to-pass-32-characters";
const id = "0123456789abcdef01234567";

function memoryStore() {
  const users = new Map();
  const tasks = new Map();
  const automations = new Map();
  let nextId = 0;
  const newId = () => `${String(++nextId).padStart(24, "0")}`;
  const scoped = (map, userId, itemId) => {
    const item = map.get(itemId);
    return item?.userId === userId ? item : undefined;
  };
  return {
    users: {
      async findByEmail(email) {
        return [...users.values()].find((user) => user.email === email) ?? null;
      },
      async findById(userId) {
        return users.get(userId) ?? null;
      },
      async create(user) {
        const record = { id: newId(), address: "", gridZone: "", settings: { tariffRate: 14, notifications: new Map() }, ...user };
        users.set(record.id, record);
        return record;
      },
      async updateProfile(userId, updates) {
        const user = users.get(userId);
        if (updates.notifications) {
          updates.notifications = new Map([
            ...user.settings.notifications,
            ...Object.entries(updates.notifications),
          ]);
        }
        Object.assign(user, updates);
        if (updates.tariffRate !== undefined) user.settings.tariffRate = updates.tariffRate;
        if (updates.notifications) delete user.notifications;
        return user;
      },
    },
    tasks: {
      async list(userId) {
        return [...tasks.values()].filter((item) => item.userId === userId);
      },
      async findById(userId, itemId) {
        return scoped(tasks, userId, itemId) ?? null;
      },
      async create(userId, input) {
        const record = { id: newId(), userId, ...input };
        tasks.set(record.id, record);
        return record;
      },
      async update(userId, itemId, updates) {
        const item = scoped(tasks, userId, itemId);
        if (!item) return null;
        Object.assign(item, updates);
        return item;
      },
      async delete(userId, itemId) {
        if (!scoped(tasks, userId, itemId)) return false;
        return tasks.delete(itemId);
      },
    },
    automations: {
      async list(userId) {
        return [...automations.values()].filter((item) => item.userId === userId);
      },
      async findById(userId, itemId) {
        return scoped(automations, userId, itemId) ?? null;
      },
      async create(userId, input) {
        const record = { id: newId(), userId, ...input };
        automations.set(record.id, record);
        return record;
      },
      async update(userId, itemId, updates) {
        const item = scoped(automations, userId, itemId);
        if (!item) return null;
        Object.assign(item, updates);
        return item;
      },
      async delete(userId, itemId) {
        if (!scoped(automations, userId, itemId)) return false;
        return automations.delete(itemId);
      },
    },
  };
}

let app;
let client;
let cookie;

before(() => {
  app = createApp({
    dataStore: memoryStore(),
    secret,
    allowedOrigins: ["http://localhost:3000"],
    mongoReady: () => true,
  });
  client = request.agent(app);
});

after(() => client?.close?.());

test("CORS, health, and protected routes", async () => {
  const health = await request(app).get("/api/health");
  assert.equal(health.status, 200);
  const blocked = await request(app).get("/api/health").set("Origin", "http://evil.example");
  assert.equal(blocked.status, 403);
  const unauthorized = await request(app).get("/api/tasks");
  assert.equal(unauthorized.status, 401);

  const unavailableApp = createApp({
    dataStore: memoryStore(),
    secret,
    allowedOrigins: ["http://localhost:3000"],
    mongoReady: () => false,
  });
  assert.equal((await request(unavailableApp).get("/api/health")).status, 503);
  assert.equal((await request(unavailableApp).post("/api/auth/login").send({})).status, 503);
});

test("register, duplicate rejection, login, and current session", async () => {
  const registered = await client.post("/api/auth/register").send({
    name: "Eco User",
    email: "USER@example.com",
    password: "example-password-123",
  });
  assert.equal(registered.status, 201);
  assert.equal(registered.body.user.email, "user@example.com");
  assert.equal("passwordHash" in registered.body.user, false);
  cookie = registered.headers["set-cookie"];
  assert.ok(cookie?.some((value) => value.includes("HttpOnly")));

  const duplicate = await client.post("/api/auth/register").send({
    name: "Eco User",
    email: "user@example.com",
    password: "example-password-123",
  });
  assert.equal(duplicate.status, 409);

  const me = await client.get("/api/auth/me");
  assert.equal(me.status, 200);
  assert.equal(me.body.user.name, "Eco User");

  const loggedOut = await client.post("/api/auth/logout");
  assert.equal(loggedOut.status, 204);
  const failedLogin = await client.post("/api/auth/login").send({
    email: "user@example.com",
    password: "wrong-password",
  });
  assert.equal(failedLogin.status, 401);
  const login = await client.post("/api/auth/login").send({
    email: "user@example.com",
    password: "example-password-123",
  });
  assert.equal(login.status, 200);
});

test("validates and persists owner-scoped tasks", async () => {
  const created = await client.post("/api/tasks").send({ title: "Check meter", status: "todo" });
  assert.equal(created.status, 201);
  const taskId = created.body.task.id;
  assert.equal((await client.get(`/api/tasks/${taskId}`)).body.task.title, "Check meter");
  assert.equal((await client.get("/api/tasks")).body.tasks.length, 1);
  assert.equal((await client.patch(`/api/tasks/${taskId}`).send({ status: "done" })).body.task.status, "done");
  assert.equal((await client.delete(`/api/tasks/${taskId}`)).status, 204);
  assert.equal((await client.get("/api/tasks")).body.tasks.length, 0);

  const invalid = await client.post("/api/tasks").send({ title: " " });
  assert.equal(invalid.status, 400);

  const owned = await client.post("/api/tasks").send({ title: "Private task" });
  const otherClient = request.agent(app);
  await otherClient.post("/api/auth/register").send({
    name: "Other User",
    email: "other@example.com",
    password: "example-password-456",
  }).expect(201);
  assert.equal((await otherClient.get("/api/tasks")).body.tasks.length, 0);
  assert.equal((await otherClient.get(`/api/tasks/${owned.body.task.id}`)).status, 404);
  assert.equal((await otherClient.patch(`/api/tasks/${owned.body.task.id}`).send({ status: "done" })).status, 404);
  await otherClient.post("/api/auth/logout");
});

test("automation endpoints and profile updates", async () => {
  const created = await client.post("/api/automations").send({
    name: "Night charging",
    trigger: "Price signal",
    devices: ["EV Charger"],
  });
  assert.equal(created.status, 201);
  const automationId = created.body.automation.id;
  assert.equal((await client.get(`/api/automations/${automationId}`)).body.automation.name, "Night charging");
  assert.equal((await client.patch(`/api/automations/${automationId}`).send({ enabled: false })).body.automation.enabled, false);
  assert.equal((await client.get("/api/automations")).body.automations.length, 1);
  assert.equal((await client.delete(`/api/automations/${automationId}`)).status, 204);

  const profile = await client.patch("/api/profile").send({ name: "Updated User", tariffRate: 21 });
  assert.equal(profile.status, 200);
  assert.equal(profile.body.user.name, "Updated User");
  assert.equal(profile.body.user.settings.tariffRate, 21);
  assert.equal((await client.patch(`/api/automations/${id}`).send({ enabled: false })).status, 404);
});
