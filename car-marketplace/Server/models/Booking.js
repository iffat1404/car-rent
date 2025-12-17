const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    // =========================
    // BOOKING IDENTIFIER
    // =========================
    booking_id: {
      type: String,
      required: true,
      unique: true
    },

    // =========================
    // USER REFERENCE
    // =========================
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true
    },

    // =========================
    // CAR (using listing_id)
    // =========================
    carListingId: {
      type: Number,
      required: true
    },

    // =========================
    // BOOKING TYPE
    // =========================
    bookingType: {
      type: String,
      enum: ["hours", "days"],
      required: true
    },

    // =========================
    // RENTAL DETAILS
    // =========================
    rental: {
      // For day bookings
      startDate: {
        type: Date,
        required: function () {
          return this.bookingType === "days";
        }
      },
      endDate: {
        type: Date,
        required: function () {
          return this.bookingType === "days";
        }
      },
      totalDays: {
        type: Number,
        required: function () {
          return this.bookingType === "days";
        }
      },

      // For hour bookings
      totalHours: {
        type: Number,
        required: function () {
          return this.bookingType === "hours";
        }
      },

      pickupLocation: {
        type: String,
        required: true
      },
      dropLocation: {
        type: String,
        required: true
      }
    },

    // =========================
    // PRICING SNAPSHOT
    // =========================
    pricing: {
      basePrice: {
        type: Number,
        required: true
      },
      bookingFee: {
        type: Number,
        required: true
      },
      totalAmount: {
        type: Number,
        required: true
      }
    },

    // =========================
    // PAYMENT DETAILS
    // =========================
    payment: {
      paymentMethod: {
        type: String,
        enum: ["card", "upi", "cod"],
        required: true
      },
      paymentStatus: {
        type: String,
        enum: ["pending", "paid", "failed"],
        default: "pending"
      },

      // 🔥 OPTIONAL transaction id (future-safe)
      transaction_id: {
        type: String,
        unique: true,
        sparse: true   // VERY IMPORTANT
      }
    },

    // =========================
    // BOOKING STATUS
    // =========================
    bookingStatus: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed"],
      default: "pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
