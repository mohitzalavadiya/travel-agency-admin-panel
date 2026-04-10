import mongoose, { Schema, model, models } from "mongoose";

const BannerSchema = new Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String },
    image: { type: String, required: true },
    discountCode: { type: String },
    link: { type: String, default: "/packages" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Banner = models.Banner || model("Banner", BannerSchema);
export default Banner;
