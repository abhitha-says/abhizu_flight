import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Flight from "@/models/Flight";
import { verifyToken } from "@/lib/authUtils";

export async function PATCH(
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

    const body = await req.json();
    const { basePrice, status } = body;

    const flight = await Flight.findByIdAndUpdate(
        params.id,
        { $set: { basePrice, status } },
        { new: true }
    );

    if (!flight) return NextResponse.json({ message: "Flight not found" }, { status: 404 });

    return NextResponse.json(flight);

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
