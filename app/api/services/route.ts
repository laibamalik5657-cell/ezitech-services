
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const db = mongoose.connection.db;

    if (!db) {
      throw new Error("Database connection not found");
    }

    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get("search")?.trim() || "";
    const category = searchParams.get("category")?.trim() || "";

    const filter: Record<string, unknown> = {};

    if (search) {
      const safeSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { name: { $regex: safeSearch, $options: "i" } },
        { description: { $regex: safeSearch, $options: "i" } },
        { category: { $regex: safeSearch, $options: "i" } },
      ];
    }

    if (category) {
      filter.category = category;
    }

    const services = await db
      .collection("services")
      .find(filter)
      .sort({ name: 1 })
      .toArray();

    const formattedServices = services.map((service) => ({
      ...service,
      _id: service._id.toString(),
    }));

    return NextResponse.json({
      success: true,
      total: formattedServices.length,
      services: formattedServices,
    });
  } catch (error) {
    console.error("Services API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch services",
      },
      { status: 500 }
    );
  }
}
