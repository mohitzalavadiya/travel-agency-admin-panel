import { Schema, Document, model, models } from "mongoose";

export interface IBooking extends Document {
  name: string;
  email: string;
  phone: string;
  destination: string;
  travelDate: Date;
  people: string;
  message?: string;
  status: "pending" | "confirmed";
  createdAt: Date;
}

const BookingSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    destination: { type: String, required: true },
    travelDate: { type: Date, required: true },
    people: { type: String, required: true },
    message: { type: String, required: false },
    status: { 
      type: String, 
      enum: ["pending", "confirmed"], 
      default: "pending" 
    },
  },
  { timestamps: true }
);

const Booking = models.Booking || model<IBooking>("Booking", BookingSchema);

export default Booking;
