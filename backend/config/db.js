import dns from "node:dns";
import mongoose from "mongoose";

export async function connectDB(uri) {
  if (!uri) {
    throw new Error("MONGO_URI is required to start the API.");
  }

  try {
    const dnsServers = process.env.MONGO_DNS_SERVERS;
    if (dnsServers) {
      dns.setServers(dnsServers.split(",").map((server) => server.trim()));
    }

    mongoose.set("strictQuery", true);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`[db] MongoDB connected: ${mongoose.connection.host}`);
    return true;
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Unknown connection error.";
    const safeDetail = detail.replace(/mongodb(?:\+srv)?:\/\/\S+/gi, "[redacted MongoDB URI]");
    console.error(`[db] MongoDB connection failed: ${safeDetail}`);
    throw error;
  }
}

export function isDBConnected() {
  return mongoose.connection.readyState === 1;
}
