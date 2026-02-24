import * as dotenv from "dotenv";
import logger from "../../../Shared/infrastructure/logger";

dotenv.config();

if (!process.env.DATABASE_URL) {
  logger.error("No DATABASE_URL provided");
  process.exit(1);
}

export const env = {
  DATABASE_URL: process.env.DATABASE_URL,
  PORT: process.env.PORT ?? 8080,
};
