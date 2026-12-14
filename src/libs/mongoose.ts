/**
 * Node modules
 */
import mongoose from "mongoose";

/**
 * Custom modules
 */
import { db } from "@/config";

/**
 * Types
 */
import type { ConnectOptions } from "mongoose";

/**
 * Mongo connection options
 */
const connectionOptions: ConnectOptions = {
  serverApi: {
    version: "1",
    strict: true,
    deprecationErrors: true,
  },
  dbName: "xapp-tuts",
};

/**
 * Establish a connection to the MongoDB database using Mongoose.
 */
export const connectDb = async (): Promise<void> => {
  // Handle case when connection string does not exist
  if (!db.MONGO_URI) {
    throw new Error("Mongo URI is missing");
  }

  try {
    await mongoose.connect(db.MONGO_URI, connectionOptions);
    console.info("Database connected successfully");
  } catch (err) {
    console.error("Failed to connect database", err);

    // Re-throw so callers (e.g. server startup) can react instead of
    // continuing to run against a database that never connected
    throw err instanceof Error
      ? err
      : new Error(`Failed to connect database: ${err}`);
  }
};

/**
 * Gracefully diconnects from the MongoDB database.
 */
export const diconnectsDb = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.info("Database disconnected successfully");
  } catch (err) {
    console.log("Error during disconnecting from database");
  }
};
