const express = require("express");
const router = express.Router();
const Staff = require("../models/Staff");

// Get all staff
router.get("/", async (req, res) => {
  const staff = await Staff.find();
  res.json(staff);
});

// Add new staff
router.post("/", async (req, res) => {
  const newStaff = new Staff(req.body);
  await newStaff.save();
  res.status(201).json(newStaff);console.log("POST /api/staff hit with:", req.body);

});

// update a staff member
router.put('/:id', async (req, res) => {
    try {
      const updated = await Staff.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!updated) return res.status(404).json({ message: 'Staff not found' });
      res.json(updated);
    } catch (err) {
      res.status(500).json({ message: 'Server error' });
    }
  });
  
// Delete staff
router.delete("/:id", async (req, res) => {
  await Staff.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

module.exports = router;
