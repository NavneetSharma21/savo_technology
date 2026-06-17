import mongoose from "mongoose";
import { tableConstants } from "../constants/tableContants.js";

const seatSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    seatNumber: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["available", "booked"],
      default: "available",
    },
  },
  {
    timestamps: true,
  }
);

seatSchema.index(
  {
    eventId: 1,
    seatNumber: 1,
  },
  {
    unique: true,
  }
);

export default mongoose.model(
  tableConstants.SEAT,
  seatSchema
);