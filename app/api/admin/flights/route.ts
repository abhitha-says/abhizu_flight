import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Flight from "@/models/Flight";
import { verifyToken } from "@/lib/authUtils";

export async function POST(req: Request) {
  try {
    await connectDB();
    
    // Validate Admin Token
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
       return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    const token = authHeader.split(" ")[1];
    const decoded: any = verifyToken(token);
    
    if (!decoded || decoded.role !== 'admin') {
       return NextResponse.json({ message: "Forbidden: Admin only" }, { status: 403 });
    }

    const body = await req.json();

    const newFlight = await Flight.create({
        ...body,
        aircraft: body.aircraftId // Map ID
    });
    
    return NextResponse.json(newFlight, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
