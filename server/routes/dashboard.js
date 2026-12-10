  const express = require('express');
  const router = express.Router();
  const Order = require('../models/Order');
  const Reservation = require('../models/Reservation');

  router.get('/stats', async (req, res) => {
    try {
      const totalOrders = await Order.countDocuments();
      const totalReservations = await Reservation.countDocuments();
      const totalRevenueAgg = await Order.aggregate([
        { $group: { _id: null, total: { $sum: '$total' } } }
      ]);
      const totalRevenue = totalRevenueAgg[0]?.total || 0;
      const totalProfit = totalRevenue * 0.2;

      const today = new Date();
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay());
      startOfWeek.setHours(0, 0, 0, 0);
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      endOfWeek.setHours(23, 59, 59, 999);

      const thisWeekOrders = await Order.countDocuments({
        createdAt: { $gte: startOfWeek, $lte: endOfWeek }
      });
  const thisWeekReservations = await Reservation.countDocuments({
    createdAt: { $gte: startOfWeek, $lte: endOfWeek }
  });

      const thisWeekRevenueAgg = await Order.aggregate([
        {
          $match: { createdAt: { $gte: startOfWeek, $lte: endOfWeek } }
        },
        {
          $group: { _id: null, total: { $sum: "$total" } }
        }
      ]);

      const thisWeekRevenue = thisWeekRevenueAgg[0]?.total || 0;
      const thisWeekProfit = thisWeekRevenue * 0.2;

      res.json({
        totalOrders,
        totalReservations,
        totalRevenue,
        totalProfit,
        thisWeekOrders,
        thisWeekRevenue,
        thisWeekProfit,
        thisWeekReservations 
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Error fetching dashboard stats' });
    }
  });

  router.get('/graph-data', async (req, res) => {
    try {
      const today = new Date();
      const startOfWeek = new Date();
      startOfWeek.setHours(0, 0, 0, 0);
      startOfWeek.setDate(today.getDate() - today.getDay());
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      endOfWeek.setHours(23, 59, 59, 999);

      // This week's orders aggregation (per day)
      const orders = await Order.aggregate([
        {
          $match: {
            createdAt: { $gte: startOfWeek, $lte: endOfWeek }
          }
        },
        {
          $group: {
            _id: { $dayOfWeek: "$createdAt" }, 
            count: { $sum: 1 },
            total: { $sum: "$total" }
          }
        }
      ]);

      const reservations = await Reservation.aggregate([
        {
          $match: {
            createdAt: { $gte: startOfWeek, $lte: endOfWeek }
          }
        },
        {
          $group: {
            _id: { $dayOfWeek: "$createdAt" },
            count: { $sum: 1 }
          }
        }
      ]);

      const days =["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
;
  const weeklyData = days.map((day, index) => {
    const orderDay = orders.find(o => o._id === index + 1);
    const reservationDay = reservations.find(r => r._id === index + 1);
    return {
      day,
      orders: orderDay?.count || 0,
      reservations: reservationDay?.count || 0,
  profit: orderDay ? parseFloat((orderDay.total * 0.1).toFixed(1)) : 0
    };
  });

      res.json(weeklyData);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Error fetching graph data' });
    }
  });
  module.exports = router;
