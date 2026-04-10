import { Schema, Document, model, models } from "mongoose";

export interface IDestination extends Document {
  name: string;
  description?: string;
  image: string;
  price?: number;
  createdAt: Date;
}

const DestinationSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: false },
    image: { type: String, required: true },
    price: { type: Number, required: false },
  },
  { timestamps: true }
);

const Destination = models.Destination || model<IDestination>("Destination", DestinationSchema);

export default Destination;
