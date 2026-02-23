import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Razorpay from "razorpay";
import Booking from "@/models/Booking";

export async function POST(req: Request) {
  try {
    const { bookingId } = await req.json();
    await connectDB();

    const booking = await Booking.findById(bookingId);
    if (!booking) {
        return NextResponse.json({ message: "Booking not found" }, { status: 404 });
    }

    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    const options = {
      amount: booking.totalAmount * 100, // amount in paisa
      currency: "INR",
      receipt: booking.pnr,
    };

    const order = await instance.orders.create(options);

    return NextResponse.json(order);
  } catch (error) {
    console.error("Payment create error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
