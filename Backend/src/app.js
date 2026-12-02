import bcrypt from "bcryptjs";
import cors from "cors";
import express from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { config } from "./config.js";
import { store as defaultStore } from "./store.js";
import { parse, schemas } from "./validation.js";

const authCookie = "ecosync_session";
const passwordCost = 12;

function publicUser(user) {
  const notifications = user.settings?.notifications;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    address: user.address ?? "",
    gridZone: user.gridZone ?? "",
    settings: {
      tariffRate: user.settings?.tariffRate ?? 14,
      notifications:
        notifications instanceof Map
          ? Object.fromEntries(notifications)
          : notifications ?? {
          "usage-alerts": true,
          "savings-reports": true,
          "anomaly-detect": false,
          "peak-warnings": true,
        },
    },
  };
}

function asyncRoute(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function getToken(req) {
  const authorization = req.get("authorization");
  if (authorization?.startsWith("Bearer ")) return authorization.slice(7);
  return req.cookies?.[authCookie];
}

export function createApp({
  dataStore = defaultStore,
  secret = config.jwtSecret,
  allowedOrigins = config.allowedOrigins,
  cookieSecure = config.cookieSecure,
  mongoReady = () => mongoose.connection.readyState === 1,
} = {}) {
  const app = express();
  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      const error = new Error("Origin is not allowed by CORS");
      error.status = 403;
      return callback(error);
    },
    credentials: true,
  }));
  app.use(express.json({ limit: "20kb" }));
  app.use((req, _res, next) => {
    const cookieHeader = req.get("cookie");
    req.cookies = Object.fromEntries(
      (cookieHeader ?? "").split(";").filter(Boolean).map((part) => {
        const [key, ...value] = part.trim().split("=");
        return [key, decodeURIComponent(value.join("="))];
      })
    );
    next();
  });

  app.get("/api/health", (_req, res) => {
    res.status(mongoReady() ? 200 : 503).json({
      status: mongoReady() ? "ok" : "database_unavailable",
      database: mongoReady() ? "connected" : "disconnected",
    });
  });
  app.use("/api", (req, res, next) => {
    if (req.path === "/health" || mongoReady()) return next();
    return res.status(503).json({
      error: "Database unavailable",
      message: "The API is running, but MongoDB is not connected.",
    });
  });

  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({ error: "Too many authentication attempts; try again later" });
    },
  });
  const auth = asyncRoute(async (req, res, next) => {
    const token = getToken(req);
    if (!token) {
      const error = new Error("Authentication required");
      error.status = 401;
      throw error;
    }
    let payload;
    try {
      payload = jwt.verify(token, secret);
    } catch {
      const error = new Error("Invalid or expired session");
      error.status = 401;
      throw error;
    }
    const user = await dataStore.users.findById(payload.sub);
    if (!user) {
      const error = new Error("Invalid or expired session");
      error.status = 401;
      throw error;
    }
    req.user = user;
    next();
  });
  const setSession = (res, user) => {
    const token = jwt.sign({ sub: user.id }, secret, { expiresIn: "7d" });
    res.cookie(authCookie, token, {
      httpOnly: true,
      secure: cookieSecure,
      sameSite: "lax",
      path: "/api",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  };

  app.post("/api/auth/register", authLimiter, asyncRoute(async (req, res) => {
    const input = parse(schemas.register, req.body);
    if (await dataStore.users.findByEmail(input.email)) {
      const error = new Error("An account with this email already exists");
      error.status = 409;
      throw error;
    }
    const user = await dataStore.users.create({
      name: input.name,
      email: input.email,
      passwordHash: await bcrypt.hash(input.password, passwordCost),
    });
    setSession(res, user);
    res.status(201).json({ user: publicUser(user) });
  }));

  app.post("/api/auth/login", authLimiter, asyncRoute(async (req, res) => {
    const input = parse(schemas.login, req.body);
    const user = await dataStore.users.findByEmail(input.email);
    if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
      const error = new Error("Email or password is incorrect");
      error.status = 401;
      throw error;
    }
    setSession(res, user);
    res.json({ user: publicUser(user) });
  }));

  app.post("/api/auth/logout", (_req, res) => {
    res.clearCookie(authCookie, { httpOnly: true, secure: cookieSecure, sameSite: "lax", path: "/api" });
    res.status(204).end();
  });
  app.get("/api/auth/me", auth, (req, res) => res.json({ user: publicUser(req.user) }));

  app.get("/api/profile", auth, (req, res) => res.json({ user: publicUser(req.user) }));
  app.patch("/api/profile", auth, asyncRoute(async (req, res) => {
    const updates = parse(schemas.profileUpdate, req.body);
    const user = await dataStore.users.updateProfile(req.user.id, updates);
    res.json({ user: publicUser(user) });
  }));

  app.get("/api/tasks", auth, asyncRoute(async (req, res) => {
    res.json({ tasks: await dataStore.tasks.list(req.user.id) });
  }));
  app.get("/api/tasks/:id", auth, asyncRoute(async (req, res) => {
    const id = parse(schemas.id, req.params.id);
    const task = await dataStore.tasks.findById(req.user.id, id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json({ task });
  }));
  app.post("/api/tasks", auth, asyncRoute(async (req, res) => {
    const task = await dataStore.tasks.create(req.user.id, parse(schemas.taskCreate, req.body));
    res.status(201).json({ task });
  }));
  app.patch("/api/tasks/:id", auth, asyncRoute(async (req, res) => {
    const id = parse(schemas.id, req.params.id);
    const task = await dataStore.tasks.update(req.user.id, id, parse(schemas.taskUpdate, req.body));
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json({ task });
  }));
  app.delete("/api/tasks/:id", auth, asyncRoute(async (req, res) => {
    const id = parse(schemas.id, req.params.id);
    if (!(await dataStore.tasks.delete(req.user.id, id))) return res.status(404).json({ error: "Task not found" });
    res.status(204).end();
  }));

  app.get("/api/automations", auth, asyncRoute(async (req, res) => {
    res.json({ automations: await dataStore.automations.list(req.user.id) });
  }));
  app.get("/api/automations/:id", auth, asyncRoute(async (req, res) => {
    const id = parse(schemas.id, req.params.id);
    const automation = await dataStore.automations.findById(req.user.id, id);
    if (!automation) return res.status(404).json({ error: "Automation not found" });
    res.json({ automation });
  }));
  app.post("/api/automations", auth, asyncRoute(async (req, res) => {
    const automation = await dataStore.automations.create(
      req.user.id,
      parse(schemas.automationCreate, req.body)
    );
    res.status(201).json({ automation });
  }));
  app.patch("/api/automations/:id", auth, asyncRoute(async (req, res) => {
    const id = parse(schemas.id, req.params.id);
    const automation = await dataStore.automations.update(
      req.user.id,
      id,
      parse(schemas.automationUpdate, req.body)
    );
    if (!automation) return res.status(404).json({ error: "Automation not found" });
    res.json({ automation });
  }));
  app.delete("/api/automations/:id", auth, asyncRoute(async (req, res) => {
    const id = parse(schemas.id, req.params.id);
    if (!(await dataStore.automations.delete(req.user.id, id))) {
      return res.status(404).json({ error: "Automation not found" });
    }
    res.status(204).end();
  }));

  app.use((_req, res) => res.status(404).json({ error: "Route not found" }));
  app.use((error, _req, res, _next) => {
    if (res.headersSent) return;
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ error: "Invalid request data" });
    }
    if (error.code === 11000) return res.status(409).json({ error: "An account with this email already exists" });
    const status = Number.isInteger(error.status) ? error.status : 500;
    if (status >= 500) console.error(error);
    res.status(status).json({
      error: status >= 500 ? "Internal server error" : error.message,
      ...(error.details ? { details: error.details } : {}),
    });
  });

  return app;
}
