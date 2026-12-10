import mongoose from 'mongoose';
import TableAvailability from '../models/TableAvailability.js'; 

const MONGO_URI = 'mongodb://localhost:27017/restaurant'; 

const DEFAULT_COUNTS = {
  1: 8,
  2: 5,
  4: 5,
  5: 3,
  6: 5,
  8: 5,
};

const generateAvailabilityData = () => {
  const data = [];
  const today = new Date();

  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dateStr = date.toISOString().split('T')[0]; 

    Object.entries(DEFAULT_COUNTS).forEach(([tableSize, count]) => {
      data.push({
        date: dateStr,
        tableSize: parseInt(tableSize),
        availableCount: count,
      });
    });
  }

  return data;
};

const run = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    const availabilityData = generateAvailabilityData();

    await TableAvailability.insertMany(availabilityData);
    console.log('Inserted availability for next 30 days');

    process.exit();
  } catch (error) {
    console.error('Error inserting data:', error);
    process.exit(1);
  }
};

run();
