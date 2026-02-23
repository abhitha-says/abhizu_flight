import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPassenger extends Document {
  booking: mongoose.Types.ObjectId;
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
  seatNumber?: string;
  mealPreference?: string;
  extraBaggage?: number; // kg
}

const PassengerSchema: Schema<IPassenger> = new Schema(
  {
    booking: { type: Schema.Types.ObjectId, ref: "Booking", required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true },
    seatNumber: { type: String },
    mealPreference: { type: String },
    extraBaggage: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Passenger: Model<IPassenger> =
  mongoose.models.Passenger ||
  mongoose.model<IPassenger>("Passenger", PassengerSchema);

export default Passenger;
