import mongoose from "mongoose";
import { tableConstants } from "../constants/tableContants.js";

const eventSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    venue: String,
    date: Date,
    price: Number,
    totalSeats: String,
    image: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(tableConstants.EVENT, eventSchema);