import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITicket extends Document {
  booking: mongoose.Types.ObjectId;
  ticketNumber: string;
  pnr: string;
  issueDate: Date;
  status: "Active" | "Cancelled";
}

const TicketSchema: Schema<ITicket> = new Schema(
  {
    booking: { type: Schema.Types.ObjectId, ref: "Booking", required: true },
    ticketNumber: { type: String, required: true, unique: true },
    pnr: { type: String, required: true },
    issueDate: { type: Date, default: Date.now },
    status: { type: String, enum: ["Active", "Cancelled"], default: "Active" },
  },
  { timestamps: true }
);

const Ticket: Model<ITicket> =
  mongoose.models.Ticket || mongoose.model<ITicket>("Ticket", TicketSchema);

export default Ticket;
