import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Booking from "@/models/Booking";
import Passenger from "@/models/Passenger";
import Seat from "@/models/Seat";
import mongoose from "mongoose";

function generatePNR() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let pnr = "";
  for (let i = 0; i < 6; i++) {
    pnr += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pnr;
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { userId, flightId, passengers, contactEmail, contactPhone, totalAmount, seatIds } = body;

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      // 1. Verify seats are locked by user
      const seats = await Seat.find({
        _id: { $in: seatIds },
        status: "locked",
        lockedBy: userId,
        lockedUntil: { $gt: new Date() }
      }).session(session);

      if (seats.length !== seatIds.length) {
        throw new Error("Seats reservation expired or invalid");
      }

      // 2. Create Booking
      let pnr = generatePNR();
      // Ensure specific uniqueness logic if needed
      
      const newBooking = new Booking({
        pnr: "PENDING-" + pnr, // Temp PNR
        user: userId,
        flight: flightId,
        totalAmount,
        status: "Pending",
        contactEmail,
        contactPhone
      });

      await newBooking.save({ session });

      // 3. Create Passengers
      const passengerDocs = passengers.map((p: any) => ({
        ...p,
        booking: newBooking._id
      }));

      const createdPassengers = await Passenger.insertMany(passengerDocs, { session });
      
      // Update booking with passenger refs
      newBooking.passengers = createdPassengers.map(p => p._id);
      await newBooking.save({ session });

      // Link seats to booking?
      await Seat.updateMany(
        { _id: { $in: seatIds } },
        { booking: newBooking._id }
      ).session(session);

      await session.commitTransaction();
      session.endSession();

      return NextResponse.json({ bookingId: newBooking._id, pnr: newBooking.pnr }, { status: 201 });

    } catch (error: any) {
        await session.abortTransaction();
        session.endSession();
        return NextResponse.json({ message: error.message }, { status: 400 });
    }

  } catch (error) {
    console.error("Booking creation error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
