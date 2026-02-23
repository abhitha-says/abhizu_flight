import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Flight from "@/models/Flight";
import Aircraft from "@/models/Aircraft"; // Populate

export async function GET(req: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const source = searchParams.get("source");
    const destination = searchParams.get("destination");
    const date = searchParams.get("date"); // YYYY-MM-DD
    const sort = searchParams.get("sort"); // price_asc, duration_asc

    if (!source || !destination || !date) {
      return NextResponse.json(
        { message: "Missing required parameters" },
        { status: 400 }
      );
    }

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const query: any = {
      source: { $regex: new RegExp(`^${source}$`, "i") },
      destination: { $regex: new RegExp(`^${destination}$`, "i") },
      departureTime: { $gte: startOfDay, $lte: endOfDay },
      status: "Scheduled",
    };

    let sortOption: any = { basePrice: 1 }; // Default
    if (sort === "price_desc") sortOption = { basePrice: -1 };
    if (sort === "duration_asc") sortOption = { duration: 1 };

    // Find flights
    const flights = await Flight.find(query)
      .populate("aircraft")
      .sort(sortOption);

    return NextResponse.json(flights);
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
