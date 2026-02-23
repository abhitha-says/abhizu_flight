import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Seat from "@/models/Seat";
import mongoose from "mongoose";

export async function POST(req: Request) {
  try {
    await connectDB();
    const { seatIds, userId } = await req.json();

    if (!Array.isArray(seatIds) || seatIds.length === 0) {
      return NextResponse.json(
        { message: "No seats selected" },
        { status: 400 }
      );
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      // Check availability
      const availableSeats = await Seat.find({
        _id: { $in: seatIds },
        $or: [
            { status: "available" },
            { status: "locked", lockedUntil: { $lt: new Date() } }
        ]
      }).session(session);

      if (availableSeats.length !== seatIds.length) {
        throw new Error("Some seats are already booked or locked");
      }

      // Lock seats
      const lockTime = new Date(Date.now() + 10 * 60 * 1000); // 10 mins
      await Seat.updateMany(
        { _id: { $in: seatIds } },
        { 
            status: "locked",
            lockedBy: userId,
            lockedUntil: lockTime
        }
      ).session(session);

      await session.commitTransaction();
      session.endSession();

      return NextResponse.json({ message: "Seats locked successfully", expiresAt: lockTime });

    } catch (error: any) {
      await session.abortTransaction();
      session.endSession();
      return NextResponse.json({ message: error.message }, { status: 409 });
    }

  } catch (error) {
    console.error("Lock error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
