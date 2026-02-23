import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBooking extends Document {
  pnr: string;
  user: mongoose.Types.ObjectId;
  flight: mongoose.Types.ObjectId;
  passengers: mongoose.Types.ObjectId[];
  totalAmount: number;
  status: "Pending" | "Confirmed" | "Cancelled" | "Failed";
  paymentId?: string; // Razorpay payment ID
  contactEmail: string;
  contactPhone: string;
  bookingDate: Date;
}

const BookingSchema: Schema<IBooking> = new Schema(
  {
    pnr: { type: String, required: true, unique: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    flight: { type: Schema.Types.ObjectId, ref: "Flight", required: true },
    passengers: [{ type: Schema.Types.ObjectId, ref: "Passenger" }],
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled", "Failed"],
      default: "Pending",
    },
    paymentId: { type: String },
    contactEmail: { type: String, required: true },
    contactPhone: { type: String, required: true },
    bookingDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>("Booking", BookingSchema);

export default Booking;
