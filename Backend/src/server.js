import mongoose from "mongoose";
import { createApp } from "./app.js";
import { assertConfig, config } from "./config.js";

try {
  assertConfig();
} catch (error) {
  throw error;
}

const server = createApp().listen(config.port, () => {
  console.log(`EcoSync API listening on http://localhost:${config.port}`);
});

mongoose.connection.on("connected", () => console.log("Connected to MongoDB"));
mongoose.connection.on("disconnected", () => console.error("MongoDB connection lost"));
mongoose.connection.on("error", (error) => console.error("MongoDB connection error:", error.message));
mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 5000 }).catch((error) => {
  console.error("Could not connect to MongoDB:", error.message);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  });
}
