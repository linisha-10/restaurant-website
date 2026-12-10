const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    time: { type: String, required: true },
    date: { type: String, required: true },
    guests: { type: Number, required: true },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled", "No Show"],
      default: "Pending"
    },
 offer: {
    type: String, 
    default: null
  }},
  { timestamps: true } 
);

module.exports = mongoose.model("Reservation", reservationSchema);
