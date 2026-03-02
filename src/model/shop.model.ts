import mongoose, { Schema, Document } from "mongoose";

export interface IShop extends Document {
  name: string;
  locationDetails: {
    street: string;
    city: string;
    address: string;
  };
  phoneNumbers: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ShopSchema = new Schema<IShop>(
  {
    name: {
      type: String,
      required: true,
      unique:true
    },
    locationDetails: {
      street: { type: String, required: true, trim: true },
      city: { type: String, required: true, trim: true },
      address: { type: String, required: true, trim: true },
    },
    phoneNumbers: [
      {
        type: String,
        required: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IShop>("Shop", ShopSchema);
