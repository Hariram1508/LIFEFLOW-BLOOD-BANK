require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

function getAllowedOrigins() {
  const raw = process.env.CLIENT_URL;
  if (!raw) return null;
  const origins = raw
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      try {
        return new URL(entry).origin;
      } catch {
        return entry.replace(/\/+$/, "");
      }
    });
  if (process.env.NODE_ENV !== "production") {
    for (const devOrigin of ["http://localhost:5173", "http://127.0.0.1:5173"]) {
      if (!origins.includes(devOrigin)) origins.push(devOrigin);
    }
  }
  return origins;
}

const app = express();
const allowedOrigins = getAllowedOrigins();
app.use(cors({
  origin: allowedOrigins
    ? (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error("Origin not allowed by CORS"));
      }
    : "*",
}));
app.use(express.json({ limit: "1mb" }));

const optionalModels = {
  donors: require("./src/models/Donor"),
  inventory: require("./src/models/Inventory"),
  requests: require("./src/models/BloodRequest"),
  camps: require("./src/models/DonationCamp"),
  appointments: require("./src/models/Appointment"),
  donations: require("./src/models/Donation"),
  hospitals: require("./src/models/Hospital"),
};
const User = require("./src/models/User");
const memoryUsers = [];
const memoryRecords = Object.fromEntries(Object.keys(optionalModels).map((name) => [name, []]));

function databaseConnected() {
  return mongoose.connection.readyState === 1;
}

function publicUser(user) {
  return { id: user._id || user.id, name: user.name, email: user.email, role: user.role };
}

async function seedDemoAdmin() {
  if (!databaseConnected()) {
    if (!memoryUsers.some((user) => user.email === "admin@lifeflow.org")) {
      memoryUsers.push({
        id: "USR-ADMIN",
        name: "LifeFlow Admin",
        email: "admin@lifeflow.org",
        password: await bcrypt.hash("LifeFlow@123", 12),
        role: "admin",
      });
    }
    return;
  }

  if (!(await User.findOne({ email: "admin@lifeflow.org" }))) {
    await User.create({
      name: "LifeFlow Admin",
      email: "admin@lifeflow.org",
      password: await bcrypt.hash("LifeFlow@123", 12),
      role: "admin",
    });
  }
}

function auth(req, res, next) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!token) return res.status(401).json({ message: "Authentication required" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || "lifeflow-development-secret");
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired session" });
  }
}

app.get("/api/health", (_req, res) => res.json({
  status: "ok",
  database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
}));

app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password are required" });
    if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });
    const normalizedEmail = email.toLowerCase().trim();
    if (!databaseConnected()) {
      if (memoryUsers.some((user) => user.email === normalizedEmail)) return res.status(409).json({ message: "An account with this email already exists" });
      const user = { id: `USR-${Date.now()}`, name: name.trim(), email: normalizedEmail, password: await bcrypt.hash(password, 12), role: role === "staff" ? "staff" : "admin" };
      memoryUsers.push(user);
      const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, process.env.JWT_SECRET || "lifeflow-development-secret", { expiresIn: "7d" });
      return res.status(201).json({ token, user: publicUser(user) });
    }
    if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ message: "An account with this email already exists" });
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(password, 12),
      role: role === "staff" ? "staff" : "admin",
    });
    const token = jwt.sign({ id: user._id, role: user.role, name: user.name }, process.env.JWT_SECRET || "lifeflow-development-secret", { expiresIn: "7d" });
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: "Unable to register", error: error.message });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!databaseConnected()) {
      const normalizedEmail = (email || "").toLowerCase().trim();
      const user = memoryUsers.find((item) => item.email === normalizedEmail);
      if (!user || !(await bcrypt.compare(password || "", user.password))) return res.status(401).json({ message: "Invalid email or password" });
      const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, process.env.JWT_SECRET || "lifeflow-development-secret", { expiresIn: "7d" });
      return res.json({ token, user: publicUser(user) });
    }
    const user = await User.findOne({ email: (email || "").toLowerCase().trim() });
    if (!user || !(await bcrypt.compare(password || "", user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign({ id: user._id, role: user.role, name: user.name }, process.env.JWT_SECRET || "lifeflow-development-secret", { expiresIn: "7d" });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: "Unable to login", error: error.message });
  }
});

app.get("/api/auth/me", auth, async (req, res) => {
  if (!databaseConnected()) {
    const user = memoryUsers.find((item) => item.id === req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json(publicUser(user));
  }
  const user = await User.findById(req.user.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ id: user._id, name: user.name, email: user.email, role: user.role });
});

for (const [name, Model] of Object.entries(optionalModels)) {
  const router = express.Router();
  router.use(auth);
  router.get("/", async (_req, res, next) => {
    if (!databaseConnected()) return res.json([...memoryRecords[name]]);
    try { res.json(await Model.find().sort({ createdAt: -1 })); } catch (error) { next(error); }
  });
  router.post("/", async (req, res, next) => {
    if (!databaseConnected()) {
      const item = { _id: `${name.slice(0, 3).toUpperCase()}-${Date.now()}`, ...req.body, createdAt: new Date().toISOString() };
      memoryRecords[name].push(item);
      return res.status(201).json(item);
    }
    try { res.status(201).json(await Model.create(req.body)); } catch (error) { next(error); }
  });
  router.get("/:id", async (req, res, next) => {
    if (!databaseConnected()) {
      const item = memoryRecords[name].find((record) => record._id === req.params.id);
      return item ? res.json(item) : res.status(404).json({ message: "Record not found" });
    }
    try {
      const item = await Model.findById(req.params.id);
      if (!item) return res.status(404).json({ message: "Record not found" });
      res.json(item);
    } catch (error) { next(error); }
  });
  router.put("/:id", async (req, res, next) => {
    if (!databaseConnected()) {
      const index = memoryRecords[name].findIndex((record) => record._id === req.params.id);
      if (index === -1) return res.status(404).json({ message: "Record not found" });
      memoryRecords[name][index] = { ...memoryRecords[name][index], ...req.body, updatedAt: new Date().toISOString() };
      return res.json(memoryRecords[name][index]);
    }
    try {
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!item) return res.status(404).json({ message: "Record not found" });
      res.json(item);
    } catch (error) { next(error); }
  });
  router.delete("/:id", async (req, res, next) => {
    if (!databaseConnected()) {
      const index = memoryRecords[name].findIndex((record) => record._id === req.params.id);
      if (index === -1) return res.status(404).json({ message: "Record not found" });
      memoryRecords[name].splice(index, 1);
      return res.status(204).end();
    }
    try {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) return res.status(404).json({ message: "Record not found" });
      res.status(204).end();
    } catch (error) { next(error); }
  });
  app.use(`/api/${name}`, router);
}

app.use((error, _req, res, _next) => {
  if (error.message === "Origin not allowed by CORS") return res.status(403).json({ message: error.message });
  if (error.name === "ValidationError") return res.status(400).json({ message: "Validation failed", details: error.message });
  if (error.name === "CastError") return res.status(400).json({ message: "Invalid record id" });
  console.error(error);
  res.status(500).json({ message: "Server error" });
});

async function start() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.warn("MONGO_URI is not configured. Set backend/.env before starting MongoDB-backed mode.");
  } else {
    try {
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 });
      console.log("MongoDB connected");
    } catch (error) {
      console.warn(`MongoDB unavailable (${error.message}); using temporary in-memory data for this session.`);
    }
  }

  await seedDemoAdmin();
  const port = Number(process.env.PORT) || 5000;
  app.listen(port, () => console.log(`LifeFlow API listening on http://localhost:${port}`));
}

if (require.main === module) start().catch((error) => {
  console.error("Failed to start LifeFlow API:", error.message);
  process.exit(1);
});

module.exports = { app, start, seedDemoAdmin };
