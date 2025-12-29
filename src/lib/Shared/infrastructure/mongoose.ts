import mongoose from "mongoose";
import logger from "../../../Shared/infrastructure/logger";

export const connectToDatabase = async (databaseUrl: string) => {
  try {
    await mongoose.connect(databaseUrl);
    logger.info("Database connected");
  } catch (error) {
    logger.error("Database connection error:", error);
    throw new Error("Failed to connect to the database");
  }
};
