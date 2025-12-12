import React from "react";
import { useLocation, Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

export default function BookingConfirmed() {
  const { state } = useLocation();

  if (!state) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p>No confirmation data found.</p>
      </div>
    );
  }

  const { car, bookingType, totalHours, totalDays, totalPrice } = state;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-14 px-6">
      <div className="max-w-2xl bg-white shadow-2xl rounded-3xl p-10 text-center space-y-8">
        
        {/* Green Tick */}
        <CheckCircle className="w-24 h-24 text-green-500 mx-auto animate-bounce" />

        <h1 className="text-4xl font-bold">Booking Confirmed!</h1>
        <p className="text-gray-600 text-lg">
          Your rental booking is successfully completed.
        </p>

        {/* Car Summary */}
        <div className="bg-gray-50 rounded-2xl p-6 shadow-inner text-left space-y-4">
          <h2 className="text-2xl font-semibold">Car Summary</h2>

          <p><strong>Car:</strong> {car.year} {car.make} {car.model}</p>

          <p><strong>Rental Type:</strong> {bookingType}</p>

          {bookingType === "hours" ? (
            <p><strong>Total Hours:</strong> {totalHours}</p>
          ) : (
            <p><strong>Total Days:</strong> {totalDays}</p>
          )}

          <p><strong>Total Paid:</strong> ₹{totalPrice.toLocaleString()}</p>

          <p><strong>Booking ID:</strong> #{Math.floor(Math.random() * 900000) + 100000}</p>
        </div>

        {/* Back Home */}
        <Link to="/">
          <button className="mt-6 px-6 py-3 text-lg font-semibold bg-black text-white rounded-xl hover:bg-gray-900">
            Go to Home
          </button>
        </Link>
      </div>
    </div>
  );
}
