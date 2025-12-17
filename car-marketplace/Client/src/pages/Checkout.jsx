import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CreditCard, Smartphone } from "lucide-react";
import axios from "axios";

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();

  // Read whatever CarDetails passed (defensive defaults)
  const {
    car = null,
    rentalType = "days", // "hours" or "days"
    hours = 0,
    startDate = "",
    endDate = "",
    total: totalFromState = undefined,
  } = location.state || {};

  const [selectedPayment, setSelectedPayment] = useState(null);

  // Show friendly message if the car isn't provided
  if (!car) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p>No booking data found.</p>
      </div>
    );
  }

  // Helpers & constants
  const BOOKING_FEE = 500;
  const basePrice = Number(car.price) || 0; // daily price as number
  const hourlyRate = basePrice ? basePrice / 24 : 0;

  const fmt = (v) => {
    const n = Number(v);
    if (!isFinite(n)) return "0";
    return n.toLocaleString();
  };

  const computeDays = () => {
    if (!startDate || !endDate) return 0;
    const s = new Date(startDate);
    const e = new Date(endDate);
    const msPerDay = 1000 * 60 * 60 * 24;
    const diff = (e.getTime() - s.getTime()) / msPerDay;
    if (isNaN(diff) || diff <= 0) return 0;
    return Math.ceil(diff);
  };

  const totalDays = computeDays();
  const totalHours = Number(hours) || 0;

  // Calculate totalPrice using passed total if valid, otherwise compute
  const computeTotalPrice = () => {
    const maybeTotal = Number(totalFromState);
    if (isFinite(maybeTotal) && maybeTotal > 0) return Math.round(maybeTotal);

    let total = 0;
    if (rentalType === "hours") {
      total = hourlyRate * totalHours + BOOKING_FEE;
    } else {
      if (totalDays > 0) total = basePrice * totalDays + BOOKING_FEE;
      else total = BOOKING_FEE;
    }
    return Math.round(total);
  };

  const totalPrice = computeTotalPrice();

  // ===============================
  // 🔥 CONFIRM & PAY (API CALL)
  // ===============================
const handlePayment = async () => {
  try {
    const userId = localStorage.getItem("id");

    if (!userId) {
      alert("Please login again.");
      return;
    }

    // ✅ booking-type based validation
    if (rentalType === "days") {
      if (!startDate || !endDate) {
        alert("Please select booking dates.");
        return;
      }
    }

    if (rentalType === "hours") {
      if (!totalHours || totalHours <= 0) {
        alert("Please select booking hours.");
        return;
      }
    }

    if (!selectedPayment) {
      alert("Please select a payment method.");
      return;
    }

    const payload = {
      userId,
      carListingId: car.id,
      bookingType: rentalType,

      startDate: rentalType === "days" ? startDate : undefined,
      endDate: rentalType === "days" ? endDate : undefined,
      totalHours: rentalType === "hours" ? totalHours : undefined,

      pickupLocation: car.location || "Mumbai",
      dropLocation: car.location || "Mumbai",

      basePrice,
      bookingFee: BOOKING_FEE,
      totalAmount: totalPrice,

      paymentMethod: selectedPayment
    };

    console.log("PAYLOAD BEING SENT:", payload);

    const response = await axios.post(
      "http://localhost:3001/api/booking/checkout",
      payload
    );

    navigate("/confirmed", {
      state: {
        booking: response.data.booking,
        car,
        bookingType: rentalType,
        totalHours,
        totalDays,
        basePrice,
        bookingFee: BOOKING_FEE,
        totalPrice,
        startDate,
        endDate,
        paymentMethod: selectedPayment,
      },
    });

  } catch (error) {
    console.error("Booking error:", error);
    alert(error.response?.data?.message || "Booking failed. Please try again.");
  }
};

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <div className="max-w-3xl w-full bg-white shadow-2xl rounded-3xl p-8 space-y-8">
        <h1 className="text-3xl font-bold text-center">Checkout</h1>

        {/* Car Details */}
        <div className="bg-gray-50 rounded-2xl p-6 shadow-inner">
          <h2 className="text-2xl font-semibold mb-3">Car Details</h2>
          <div className="flex gap-6">
            <img
              src={car.images?.[0]?.url || ""}
              alt={car.model || "car"}
              className="w-40 h-28 object-cover rounded-lg shadow-md"
            />
            <div>
              <p className="text-xl font-bold">
                {car.year} {car.make} {car.model}
              </p>
              <p className="text-gray-600">Type: {car.carType}</p>
              <p className="text-gray-600">Transmission: {car.transmission}</p>
              <p className="text-gray-600">Fuel: {car.fuelType}</p>
            </div>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="bg-gray-50 rounded-2xl p-6 shadow-inner">
          <h2 className="text-2xl font-semibold mb-3">Booking Summary</h2>

          <p className="text-gray-700">
            <strong>Booking Type:</strong> {rentalType}
          </p>

          {rentalType === "hours" ? (
            <p className="text-gray-700">
              <strong>Total Hours:</strong> {totalHours}
            </p>
          ) : (
            <p className="text-gray-700">
              <strong>Total Days:</strong> {totalDays}
            </p>
          )}

          <p className="text-gray-700">
            <strong>Base Price (daily):</strong> ₹{fmt(basePrice)}
          </p>

          <p className="text-gray-700">
            <strong>Booking Fee:</strong> ₹{fmt(BOOKING_FEE)}
          </p>

          <hr className="my-3" />

          <p className="text-xl font-bold">
            Total Price: ₹{fmt(totalPrice)}
          </p>
        </div>

        {/* Payment Options */}
        <div className="bg-gray-50 rounded-2xl p-6 shadow-inner space-y-6">
          <h2 className="text-2xl font-semibold mb-3">Payment Options</h2>

          <button
            onClick={() => setSelectedPayment("card")}
            className={`flex items-center gap-3 w-full p-4 border rounded-lg hover:bg-gray-100 
              ${
                selectedPayment === "card"
                  ? "border-green-500 border-2"
                  : "border-gray-300"
              }`}
          >
            <CreditCard className="w-6 h-6" />
            Pay with Card
          </button>

          <button
            onClick={() => setSelectedPayment("upi")}
            className={`flex items-center gap-3 w-full p-4 border rounded-lg hover:bg-gray-100
              ${
                selectedPayment === "upi"
                  ? "border-green-500 border-2"
                  : "border-gray-300"
              }`}
          >
            <Smartphone className="w-6 h-6" />
            Pay with UPI
          </button>

          <button
            onClick={() => setSelectedPayment("cod")}
            className={`flex items-center gap-3 w-full p-4 border rounded-lg hover:bg-gray-100
              ${
                selectedPayment === "cod"
                  ? "border-green-500 border-2"
                  : "border-gray-300"
              }`}
          >
            💵 Cash on Delivery
          </button>
        </div>

        <button
          onClick={handlePayment}
          className="w-full py-3 rounded-xl bg-black text-white text-lg font-semibold hover:bg-gray-900 transition"
        >
          Confirm & Pay
        </button>
      </div>
    </div>
  );
}
