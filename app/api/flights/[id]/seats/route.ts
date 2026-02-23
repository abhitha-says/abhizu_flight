import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Flight, { IFlight } from "@/models/Flight";
import Seat, { ISeat } from "@/models/Seat";
import Aircraft, { IAircraft } from "@/models/Aircraft";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const flightId = params.id;

    // Check if seats exist
    let seats = await Seat.find({ flight: flightId }).sort({
      row: 1,
      seatNumber: 1,
    });

    if (seats.length > 0) {
      return NextResponse.json(seats);
    }

    // If no seats, generate them (Lazy initialization)
    const flight = (await Flight.findById(flightId).populate(
      "aircraft"
    )) as unknown as IFlight & { aircraft: IAircraft };

    if (!flight) {
      return NextResponse.json({ message: "Flight not found" }, { status: 404 });
    }

    const aircraft = flight.aircraft;
    if (!aircraft) {
       return NextResponse.json({ message: "Aircraft details missing" }, { status: 500 });
    }

    const { rows, columns } = aircraft;
    // Assume columns map to letters A, B, C...
    const colLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    const newSeats = [];
    for (let r = 1; r <= rows; r++) {
      for (let c = 0; c < columns; c++) {
        const colLetter = colLetters[c];
        newSeats.push({
          flight: flightId,
          seatNumber: `${r}${colLetter}`,
          row: r,
          col: colLetter,
          class: "Economy", // Default
          price: flight.basePrice, // Basic logic
          status: "available",
        });
      }
    }

    // Insert many
    const createdSeats = await Seat.insertMany(newSeats);
    return NextResponse.json(createdSeats);

  } catch (error) {
    console.error("Seat fetch error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
