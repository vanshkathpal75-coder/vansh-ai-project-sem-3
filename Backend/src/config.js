import "dotenv/config";

export const config = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  mongoUri: process.env.MONGODB_URI ?? "",
  jwtSecret: process.env.JWT_SECRET ?? "",
  cookieSecure: process.env.COOKIE_SECURE
    ? process.env.COOKIE_SECURE === "true"
    : process.env.NODE_ENV === "production",
  allowedOrigins: (process.env.FRONTEND_ORIGIN ?? "http://localhost:3000")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
};

export function assertConfig() {
  for (const name of ["MONGODB_URI", "JWT_SECRET"]) {
    if (!process.env[name]) throw new Error(`Missing required environment variable: ${name}`);
  }
  if (
    process.env.JWT_SECRET.length < 32 ||
    process.env.JWT_SECRET === "replace-with-a-random-secret-at-least-32-characters"
  ) {
    throw new Error("JWT_SECRET must be at least 32 characters long");
  }
}
