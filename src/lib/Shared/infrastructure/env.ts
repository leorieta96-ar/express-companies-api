import * as dotenv from "dotenv";
import logger from "../../../Shared/infrastructure/logger";

dotenv.config();

if (!process.env.DATABASE_URL) {
  logger.error("No DATABASE_URL provided");
  process.exit(1);
}

if (
  process.env.NODE_ENV === "production" &&
  (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32)
) {
  throw new Error("JWT_SECRET must contain at least 32 characters in production");
}

export const env = {
  DATABASE_URL: process.env.DATABASE_URL,
  PORT: process.env.PORT ?? 8080,
  JWT_SECRET: process.env.JWT_SECRET || "default_secret",
  JWT_REFRESH_SECRET:
    process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET || "default_secret",
  JWT_EXPIRES_IN: "1h" as const,
  JWT_REFRESH_EXPIRES_IN: "30d" as const,
  FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:3000",
};
