import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Booking from "@/models/Booking";
import { verifyToken } from "@/lib/authUtils";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    
    // Auth Check
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
       return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    const token = authHeader.split(" ")[1];
    const decoded: any = verifyToken(token);
    if (!decoded || decoded.role !== 'admin') {
       return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    // Find Confirmed bookings for this flight
    const bookings = await Booking.find({ flight: params.id, status: "Confirmed" })
        .populate("passengers", "firstName lastName seatNumber gender age")
        .select("pnr user passengers status");

    // Flatten passengers list
    const passengers = bookings.flatMap(b => {
        return (b.passengers as any[]).map(p => ({
            pnr: b.pnr,
            ...p._doc
        }));
    });

    return NextResponse.json(passengers);

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
