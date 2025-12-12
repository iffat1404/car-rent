import React, { useState, useEffect } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Heart,
  Share2,
  DollarSign,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import API_BASE_URL from "../config/apiConfig";

export default function CarDetails() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Rental Controls
  const [rentalType, setRentalType] = useState("hours"); // 'hours' or 'days'
  const [hours, setHours] = useState(1);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const BOOKING_FEE = 500;

  useEffect(() => {
    const fetchCarDetails = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/listings/listings/${id}`);
        if (!response.ok) throw new Error(`HTTP error! ${response.status}`);
        const data = await response.json();

        const transformedCar = {
          id: data.listing_id,
          make: data.make,
          model: data.model,
          year: data.year,
          price: data.price?.$numberDecimal
            ? parseFloat(data.price.$numberDecimal)
            : data.price,
          mileage: data.mileage,
          carType: data.carType,
          transmission: data.transmission,
          fuelType: data.fuelType,
          seatingCapacity: data.seatingCapacity,
          location: data.location,
          interiorColor: data.interiorColor,
          exteriorColor: data.exteriorColor,
          images:
            data.images?.map((img) => `${API_BASE_URL}${img.url}`) || [],
        };

        setCar(transformedCar);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchCarDetails();
  }, [id]);

  const hourlyRate = car ? car.price / 24 : 0;

  // Rental cost calculation
  const calculateTotal = () => {
    let total = 0;

    if (rentalType === "hours") {
      total = hourlyRate * hours + BOOKING_FEE;
    } else {
      if (startDate && endDate) {
        const days =
          (new Date(endDate).getTime() - new Date(startDate).getTime()) /
          (1000 * 60 * 60 * 24);

        if (days > 0) total = car.price * days + BOOKING_FEE;
      }
    }

    return Math.round(total);
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Loading...</p>
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center min-h-screen text-red-500">
        Error: {error}
      </div>
    );

  return (
    <div className="min-h-screen bg-white">
      <main className="container mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <nav className="flex text-sm text-gray-600 mb-6">
          <a href="/" className="hover:text-black">Home</a>
          <ChevronRight className="w-4 mx-1" />
          <a href="/rent" className="hover:text-black">Rent</a>
          <ChevronRight className="w-4 mx-1" />
          <span className="font-semibold">{car.make} {car.model}</span>
        </nav>

        {/* Title */}
        <h1 className="text-4xl font-bold mb-6">
          {car.year} {car.make} {car.model}
        </h1>

        {/* Image Section */}
        <div className="flex justify-center mb-10">
          <div className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-lg">
            <img
              src={car.images[currentImageIndex]}
              className="w-full h-full object-cover"
              alt="Car"
            />

            {car.images.length > 1 && (
              <>
                <button
                  className="absolute left-3 top-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"
                  onClick={() =>
                    setCurrentImageIndex(
                      (prev) => (prev - 1 + car.images.length) % car.images.length
                    )
                  }
                >
                  <ChevronLeft />
                </button>

                <button
                  className="absolute right-3 top-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"
                  onClick={() =>
                    setCurrentImageIndex((prev) => (prev + 1) % car.images.length)
                  }
                >
                  <ChevronRight />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Specs + Rental Box */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* LEFT - CAR SPECS */}
          <div className="lg:col-span-2 space-y-6 bg-gray-50 p-6 rounded-2xl">
            <h2 className="text-2xl font-semibold mb-4">Specifications</h2>

            <div className="grid grid-cols-2 gap-4 text-gray-700">
              <p><strong>Make:</strong> {car.make}</p>
              <p><strong>Model:</strong> {car.model}</p>
              <p><strong>Year:</strong> {car.year}</p>
              <p><strong>Car Type:</strong> {car.carType}</p>
              <p><strong>Mileage:</strong> {car.mileage} km</p>
              <p><strong>Transmission:</strong> {car.transmission}</p>
              <p><strong>Fuel Type:</strong> {car.fuelType}</p>
              <p><strong>Seating:</strong> {car.seatingCapacity} seats</p>
              <p><strong>Location:</strong> {car.location}</p>
              <p><strong>Exterior:</strong> {car.exteriorColor}</p>
              <p><strong>Interior:</strong> {car.interiorColor}</p>
            </div>
          </div>

          {/* RIGHT - RENTAL BOX */}
          <div className="bg-gray-50 p-6 rounded-2xl shadow-lg space-y-6">
            <h2 className="text-2xl font-bold">Rental Pricing</h2>

            {/* Rental Type Toggle */}
            <div className="flex gap-4">
              <button
                className={`px-4 py-2 rounded-md border ${
                  rentalType === "hours"
                    ? "bg-black text-white"
                    : "bg-white text-black"
                }`}
                onClick={() => setRentalType("hours")}
              >
                Rent by Hours
              </button>

              <button
                className={`px-4 py-2 rounded-md border ${
                  rentalType === "days"
                    ? "bg-black text-white"
                    : "bg-white text-black"
                }`}
                onClick={() => setRentalType("days")}
              >
                Rent by Days
              </button>
            </div>

            {/* Hours Input */}
            {rentalType === "hours" && (
              <div>
                <label className="font-semibold">Enter Hours</label>
                <input
                  type="number"
                  min="1"
                  className="w-full border p-2 rounded-md mt-2"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                />
                <p className="text-gray-600 mt-2">
                  Hourly Rate: ₹{hourlyRate.toFixed(2)}
                </p>
              </div>
            )}

            {/* Date Range Input */}
            {rentalType === "days" && (
              <div className="space-y-3">
                <div>
                  <label>Start Date</label>
                  <input
                    type="date"
                    className="w-full border p-2 rounded-md"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>

                <div>
                  <label>End Date</label>
                  <input
                    type="date"
                    className="w-full border p-2 rounded-md"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>

                <p className="text-gray-600">
                  Daily Rate: ₹{car.price}
                </p>
              </div>
            )}

            {/* Price Breakdown */}
            <div className="bg-white p-4 rounded-md shadow">
              <p className="text-lg font-semibold">Total Price:</p>
              <p className="text-3xl font-bold">₹{calculateTotal().toLocaleString()}</p>

              <p className="text-sm text-gray-600 mt-2">
                Includes booking fee ₹{BOOKING_FEE}
              </p>
            </div>

            {/* Proceed to Checkout */}
            <Link
              to={`/checkout/${car.id}`}
              state={{
                car,
                rentalType,
                hours,
                startDate,
                endDate,
                total: calculateTotal(),
              }}
            >
              <button className="w-full bg-black text-white py-3 rounded-md flex items-center justify-center gap-2">
                <DollarSign />
                Proceed to Checkout
              </button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
