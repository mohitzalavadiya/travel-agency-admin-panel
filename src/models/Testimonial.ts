import { Schema, Document, model, models } from "mongoose";

export interface ITestimonial extends Document {
  name: string;
  review: string;
  rating: number;
  image?: string;
  createdAt: Date;
}

const TestimonialSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    review: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    image: { type: String, required: false },
  },
  { timestamps: true }
);

const Testimonial = models.Testimonial || model<ITestimonial>("Testimonial", TestimonialSchema);

export default Testimonial;
