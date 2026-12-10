const express = require("express");
const router = express.Router();
const TableAvailability = require("../models/TableAvailability");

// GET all table availability
router.get("/", async (req, res) => {
  try {
    const data = await TableAvailability.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch availability" });
  }
});

// POST new table availability
router.post("/", async (req, res) => {
  const { date, tableSize, availableCount } = req.body;
  try {
    const newSlot = new TableAvailability({ date, tableSize, availableCount });
    await newSlot.save();
    res.status(200).json(newSlot);
  } catch (err) {
    res.status(500).json({ error: "Failed to add availability" });
  }
});

// PUT update table count
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { availableCount } = req.body;

  try {
    const updatedSlot = await TableAvailability.findByIdAndUpdate(
      id,
      { availableCount },
      { new: true }
    );

    if (!updatedSlot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    res.status(200).json(updatedSlot);
  } catch (error) {
    console.error("Update failed:", error);
    res.status(500).json({ message: "Server error while updating" });
  }
});

// DELETE a slot
router.delete("/:id", async (req, res) => {
  try {
    await TableAvailability.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete slot" });
  }
});

module.exports = router;
