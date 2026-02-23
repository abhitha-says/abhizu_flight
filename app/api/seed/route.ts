import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Aircraft from "@/models/Aircraft";
import Flight from "@/models/Flight";

export async function GET(req: Request) {
  try {
    await connectDB();
    
    // Check if exists
    let aircraft = await Aircraft.findOne({ code: "B737-800" });
    if (!aircraft) {
        aircraft = await Aircraft.create({
            code: "B737-800",
            modelName: "Boeing 737",
            totalSeats: 60,
            rows: 10,
            columns: 6,
            config: "3-3"
        });
    }

    // Create a flight
    const flight = await Flight.create({
        flightNumber: "AB-101",
        aircraft: aircraft._id,
        source: "DEL",
        destination: "BOM",
        departureTime: new Date(Date.now() + 86400000), // Tomorrow
        arrivalTime: new Date(Date.now() + 86400000 + 7200000), // +2h
        duration: 120,
        basePrice: 4500,
        status: "Scheduled"
    });

    return NextResponse.json({ message: "Seeded", aircraft, flight });
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}
