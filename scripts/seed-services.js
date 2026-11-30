
require("dotenv").config({ path: ".env.local" });

const mongoose = require("mongoose");
const services = require("../data/services.json");

async function seedServices() {
  try {
    // Check whether MongoDB connection string exists
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing in .env.local");
    }

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB Connected Successfully!");

    // Access the services collection
    const collection = mongoose.connection.db.collection("services");

    // Insert or update services using their slugs
    const operations = services.map((service) => ({
      updateOne: {
        filter: { slug: service.slug },
        update: { $set: service },
        upsert: true,
      },
    }));

    const result = await collection.bulkWrite(operations);

    console.log("Services seeded successfully!");
    console.log("Inserted:", result.upsertedCount);
    console.log("Updated:", result.modifiedCount);
    console.log("Total sample services:", services.length);
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
}

seedServices();
