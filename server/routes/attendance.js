const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');

router.post('/mark', async (req, res) => {
  const { staffId, date, status } = req.body;

  if (!staffId || !date || !status) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    const updated = await Attendance.findOneAndUpdate(
      { staffId, date },
      { status },
      { upsert: true, new: true }
    );
    res.json(updated);
  } catch (err) {
    console.error("Error marking attendance:", err);
    res.status(500).json({ error: 'Failed to mark attendance' });
  }
});

router.get('/', async (req, res) => {
  const { date } = req.query;
  try {
const records = await Attendance.find({ date }).sort({ updatedAt: 1 });
    res.json(records);
  } catch (err) {
    console.error("Error fetching attendance:", err);
    res.status(500).json({ error: 'Failed to fetch attendance' });
  }
});

module.exports = router;
