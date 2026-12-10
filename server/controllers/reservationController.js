const Reservation = require("../models/Reservation");

const createReservation = async (req, res) => {
  try {
    const newReservation = new Reservation(req.body);
    await newReservation.save();
    res.status(201).json({ message: "Reservation saved successfully " });
  } catch (error) {
    res.status(500).json({ message: "Failed to save reservation ", error });
  }
};

module.exports = { createReservation }; 
