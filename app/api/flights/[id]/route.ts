import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Flight from "@/models/Flight";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const flight = await Flight.findById(params.id).populate("aircraft");
    if (!flight) {
      return NextResponse.json(
        { message: "Flight not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(flight);
  } catch (error) {
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
