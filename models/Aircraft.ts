import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAircraft extends Document {
  code: string; // e.g., B737-800
  modelName: string; // Boeing 737
  totalSeats: number;
  rows: number;
  columns: number; // e.g. 6 (ABC DEF)
  config: string; // "3-3"
}

const AircraftSchema: Schema<IAircraft> = new Schema(
  {
    code: { type: String, required: true, unique: true },
    modelName: { type: String, required: true },
    totalSeats: { type: Number, required: true },
    rows: { type: Number, required: true },
    columns: { type: Number, required: true },
    config: { type: String, default: "3-3" },
  },
  { timestamps: true }
);

const Aircraft: Model<IAircraft> =
  mongoose.models.Aircraft || mongoose.model<IAircraft>("Aircraft", AircraftSchema);

export default Aircraft;
