// api/booking.js
const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const Users = require("../models/Users");
const CarListing = require("../models/CarListing");

// ===============================
// CREATE BOOKING (CHECKOUT)
// ===============================
router.post("/checkout", async (req, res) => {
  try {
    console.log("BOOKING API HIT");
    console.log("BODY:", req.body);

    const {
      userId,
      carListingId,
      bookingType,          // "hours" | "days"
      startDate,
      endDate,
      totalHours,
      pickupLocation,
      dropLocation,
      basePrice,
      bookingFee,
      totalAmount,
      paymentMethod
    } = req.body;

    // ===============================
    // BASIC VALIDATION
    // ===============================
    if (!userId || !carListingId || !bookingType) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (!pickupLocation || !dropLocation) {
      return res.status(400).json({ message: "Pickup and drop location required" });
    }

    if (!paymentMethod) {
      return res.status(400).json({ message: "Payment method required" });
    }

    // ===============================
    // USER CHECK
    // ===============================
    const user = await Users.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ===============================
    // CAR CHECK (USING listing_id)
    // ===============================
    const car = await CarListing.findOne({ listing_id: carListingId });
    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    if (car.listing_status !== "active") {
      return res.status(400).json({ message: "Car not available" });
    }

    // ===============================
    // DATE / HOUR VALIDATION
    // ===============================
    let rentalData = {
      pickupLocation,
      dropLocation
    };

    if (bookingType === "days") {
      if (!startDate || !endDate) {
        return res.status(400).json({ message: "Start and end date required" });
      }

      const s = new Date(startDate);
      const e = new Date(endDate);

      if (isNaN(s.getTime()) || isNaN(e.getTime())) {
        return res.status(400).json({ message: "Invalid booking dates" });
      }

      const totalDays = Math.ceil((e - s) / (1000 * 60 * 60 * 24));
      if (totalDays <= 0) {
        return res.status(400).json({ message: "Invalid booking dates" });
      }

      rentalData.startDate = s;
      rentalData.endDate = e;
      rentalData.totalDays = totalDays;
    }

    if (bookingType === "hours") {
      if (!totalHours || totalHours <= 0) {
        return res.status(400).json({ message: "Total hours required" });
      }

      rentalData.totalHours = totalHours;
    }

    // ===============================
    // APPOINTMENT CONFLICT CHECKS
    // ===============================

    // 🔴 DAY BOOKING CONFLICT
    if (bookingType === "days") {
      const conflict = await Booking.findOne({
        carListingId: carListingId,
        bookingType: "days",
        bookingStatus: { $in: ["pending", "confirmed"] },
        "rental.startDate": { $lte: rentalData.endDate },
        "rental.endDate": { $gte: rentalData.startDate }
      });

      if (conflict) {
        return res.status(409).json({
          message: "Car is already booked for the selected dates"
        });
      }
    }

    // 🔴 HOUR BOOKING CONFLICT (simple & safe)
    if (bookingType === "hours") {
      const conflict = await Booking.findOne({
        carListingId: carListingId,
        bookingType: "hours",
        bookingStatus: { $in: ["pending", "confirmed"] }
      });

      if (conflict) {
        return res.status(409).json({
          message: "Car already has an active hourly booking"
        });
      }
    }

    // ===============================
    // CREATE BOOKING
    // ===============================
    const booking = await Booking.create({
      booking_id: `BOOK_${Date.now()}`,

      userId: userId,
      carListingId: carListingId,

      bookingType: bookingType,

      rental: rentalData,

      pricing: {
        basePrice: basePrice,
        bookingFee: bookingFee,
        totalAmount: totalAmount
      },

      payment: {
        paymentMethod: paymentMethod,
        paymentStatus: "pending"
      },

      bookingStatus: "pending"
    });

    return res.status(201).json({
      message: "Booking created successfully",
      booking
    });

  } catch (error) {
    console.error("BOOKING ERROR:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
