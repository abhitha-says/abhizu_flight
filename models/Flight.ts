import mongoose, { Schema, Document, Model } from "mongoose";

export interface IFlight extends Document {
  flightNumber: string;
  aircraft: mongoose.Types.ObjectId;
  source: string;
  destination: string;
  departureTime: Date;
  arrivalTime: Date;
  duration: number; // in minutes
  basePrice: number;
  status: "Scheduled" | "Cancelled" | "Delayed" | "Completed";
}

const FlightSchema: Schema<IFlight> = new Schema(
  {
    flightNumber: { type: String, required: true },
    aircraft: { type: Schema.Types.ObjectId, ref: "Aircraft", required: true },
    source: { type: String, required: true },
    destination: { type: String, required: true },
    departureTime: { type: Date, required: true },
    arrivalTime: { type: Date, required: true },
    duration: { type: Number, required: true },
    basePrice: { type: Number, required: true },
    status: {
      type: String,
      enum: ["Scheduled", "Cancelled", "Delayed", "Completed"],
      default: "Scheduled",
    },
  },
  { timestamps: true }
);

const Flight: Model<IFlight> =
  mongoose.models.Flight || mongoose.model<IFlight>("Flight", FlightSchema);

export default Flight;
