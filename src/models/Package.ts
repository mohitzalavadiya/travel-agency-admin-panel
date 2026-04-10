import mongoose, { Schema, model, models } from "mongoose";

const PackageSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    duration: { type: String, required: true }, // e.g., "5 Days / 4 Nights"
    location: { type: String, required: true }, // Simple string or ref
    includes: [{ type: String }], // Array of features/amenities
  },
  { timestamps: true }
);

const Package = models.Package || model("Package", PackageSchema);
export default Package;
