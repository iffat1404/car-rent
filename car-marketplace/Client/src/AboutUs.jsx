import { Car, Shield, Calendar, Users, DollarSign, Lock, Leaf, Truck } from "lucide-react";

function AboutUs() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      <main className="container mx-auto px-4 py-16 space-y-20">
        {/* Hero */}
        <header className="text-center max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
            Rent the Right Ride — Fast, Flexible, and Trusted
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            MotorConnect is India’s rental-first vehicle platform — designed for anyone who wants a convenient,
            affordable and fully supported car rental experience (daily, weekly, monthly or corporate fleets).
          </p>
          <div className="pt-4">
            <Car className="w-14 h-14 mx-auto text-black dark:text-white opacity-90" />
          </div>
        </header>

        {/* What We Do */}
        <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white">Rental-first, built for you</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              We focus only on rentals — no listings for sale. Whether you need a car for a day, a month,
              or a long-term business contract, MotorConnect provides certified vehicles, transparent pricing,
              flexible plans and end-to-end support so you can hit the road worry-free.
            </p>

            <ul className="space-y-3 text-gray-600 dark:text-gray-300">
              <li>Short-term rentals: hourly & daily bookings</li>
              <li>Long-term leases: monthly plans with service included</li>
              <li>Corporate & fleet rentals: scalable solutions for teams</li>
            </ul>
          </div>

          <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl">
            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">How it works</h3>
            <ol className="list-decimal list-inside text-gray-600 dark:text-gray-300 space-y-2">
              <li>Search available cars for your dates and location.</li>
              <li>Choose a plan: pay-as-you-go or monthly subscription.</li>
              <li>Complete verification and confirm booking online.</li>
              <li>Pick up the vehicle or opt for delivery & contactless handover.</li>
            </ol>
          </div>
        </section>

        {/* Core Rental Features */}
        <section className="max-w-6xl mx-auto space-y-8">
          <h2 className="text-3xl font-semibold text-center text-gray-900 dark:text-white">What We Offer</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <Calendar className="w-6 h-6 text-black dark:text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Flexible Booking</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Rent by the hour, day, week or month. Pause or extend your booking anytime through the app or website.
                  </p>
                </div>
              </div>
            </div>

            <div className="group p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <Truck className="w-6 h-6 text-black dark:text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Fleet & Delivery</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Delivery to your door, convenient pickup points, and corporate fleet management for businesses.
                  </p>
                </div>
              </div>
            </div>

            <div className="group p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <Shield className="w-6 h-6 text-black dark:text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Inspected & Insured</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Every vehicle is inspected and backed by comprehensive insurance options — safety and reliability guaranteed.
                  </p>
                </div>
              </div>
            </div>

            <div className="group p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <DollarSign className="w-6 h-6 text-black dark:text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Transparent Pricing</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Clear daily and monthly rates, transparent fees, and optional extras (driver, delivery, insurance) shown up-front.
                  </p>
                </div>
              </div>
            </div>

            <div className="group p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <Users className="w-6 h-6 text-black dark:text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">24/7 Support</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Roadside assistance, customer support and clear cancellation policies — help when you need it.
                  </p>
                </div>
              </div>
            </div>

            <div className="group p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <Lock className="w-6 h-6 text-black dark:text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Secure & Verified</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Identity checks and secure payments ensure every booking is safe for renters and vehicle owners.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Rent With Us */}
        <section className="max-w-6xl mx-auto bg-gray-50 dark:bg-gray-800 rounded-3xl p-10">
          <h2 className="text-3xl font-semibold text-center text-gray-900 dark:text-white">Why Rent With MotorConnect</h2>

          <div className="grid md:grid-cols-3 gap-8 mt-8">
            <div className="text-center p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Convenience</h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Book in minutes, choose delivery or pickup, and manage bookings from your dashboard.</p>
            </div>

            <div className="text-center p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Value</h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Competitive daily and monthly rates with optional add-ons so you only pay for what you use.</p>
            </div>

            <div className="text-center p-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Trust</h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Inspected vehicles, verified owners and real customer reviews keep the marketplace reliable.</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white">Ready to Rent?</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Find available cars for your dates, compare plans, and complete booking online — all backed by support and insurance options.
          </p>
          <div className="pt-4">
            <button
              onClick={() => window.location.href = '/CarExplore'}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-black text-white hover:bg-gray-800 transition"
            >
              <Car className="w-5 h-5" /> Explore Rentals
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AboutUs;
