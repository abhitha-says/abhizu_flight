import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISeat extends Document {
  flight: mongoose.Types.ObjectId;
  seatNumber: string; // e.g., "1A"
  row: number;
  col: string; // "A"
  class: "Economy" | "Business" | "First";
  price: number;
  status: "available" | "locked" | "booked";
  lockedUntil?: Date;
  lockedBy?: mongoose.Types.ObjectId; // User ID
  booking?: mongoose.Types.ObjectId;
}

const SeatSchema: Schema<ISeat> = new Schema(
  {
    flight: { type: Schema.Types.ObjectId, ref: "Flight", required: true },
    seatNumber: { type: String, required: true },
    row: { type: Number, required: true },
    col: { type: String, required: true },
    class: {
      type: String,
      enum: ["Economy", "Business", "First"],
      default: "Economy",
    },
    price: { type: Number, required: true },
    status: {
      type: String,
      enum: ["available", "locked", "booked"],
      default: "available",
    },
    lockedUntil: { type: Date },
    lockedBy: { type: Schema.Types.ObjectId, ref: "User" },
    booking: { type: Schema.Types.ObjectId, ref: "Booking" },
  },
  { timestamps: true }
);

// Compound index to ensure uniqueness of seat per flight
SeatSchema.index({ flight: 1, seatNumber: 1 }, { unique: true });

const Seat: Model<ISeat> =
  mongoose.models.Seat || mongoose.model<ISeat>("Seat", SeatSchema);

export default Seat;
