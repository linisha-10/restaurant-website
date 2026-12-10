const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");
const TableAvailability = require("../models/TableAvailability");

router.post("/check-availability", async (req, res) => {
  const { date, tableSize } = req.body;

  try {
    const reservedCount = await Reservation.countDocuments({ date, guests: tableSize });

    const availability = await TableAvailability.findOne({ date, tableSize });

    const totalTables = availability ? availability.availableCount : 0;
    const availableCount = totalTables - reservedCount;

    res.json({
      available: availableCount > 0,
      availableCount,
      totalTables
    });
  } catch (error) {
    console.error("Error checking availability:", error);
    res.status(500).json({ error: true });
  }
});
// Save reservation
router.post("/", async (req, res) => {
  console.log("Received reservation:", req.body);

  const { name, phone, email, date, time, guests, offer } = req.body; 

  if (!name || !phone || !email || !date || !time || !guests) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const reservation = new Reservation({
      name,
      phone,
      email,
      date,
      time,
      guests,
  offer: offer ? offer.title : null  
  });

    await reservation.save();
    res.status(200).json({ message: "Reservation successful" });
  } catch (err) {
    console.error("Error saving reservation:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const reservations = await Reservation.find();
    res.json(reservations);
  } catch (err) {
    console.error(" Error fetching reservations:", err.message);
    res.status(500).json({ error: "Failed to fetch reservations" });
  }
});

// Delete reservation by ID
router.delete("/:id", async (req, res) => {
  try {
    const result = await Reservation.findByIdAndDelete(req.params.id);
    if (result) {
      res.status(200).json({ message: "Deleted successfully" });
    } else {
      res.status(404).json({ message: "Reservation not found" });
    }
  } catch (err) {
    console.error(" Error deleting reservation:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

router.patch("/:id/status", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const updated = await Reservation.findByIdAndUpdate(id, { status }, { new: true });
    res.json(updated);
  } catch (err) {
    console.error("Status update failed:", err);
    res.status(500).json({ error: "Failed to update status" });
  }
});

router.get("/summary", async (req, res) => {
  try {
    const summary = await Reservation.aggregate([
      {
        $group: {
          _id: { $mod: [ { $dayOfWeek: { $toDate: "$date" } }, 7 ] },
          total: { $sum: 1 },
        },
      },
      {
        $project: {
          day: "$_id",
          total: 1,
          _id: 0
        },
      },
      { $sort: { day: 1 } }
    ]);
    res.json(summary);
  } catch (err) {
    console.error("Reservation summary error:", err.message);
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;
