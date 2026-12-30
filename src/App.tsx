
import { useState } from "react";

import {
  Airplane01Icon,
  Location01Icon,
  UserGroupIcon,
} from "hugeicons-react";

import FlightSearchForm from "./components/flight/FlightSearchForm";
import FlightResults from "./components/flight/FlightResults";
import BookingSummary from "./components/flight/BookingSummary";
import BookingConfirmation from "./components/flight/BookingConfirmation";

import {
  useAppDispatch,
  useAppSelector,
} from "./hooks/reduxHooks";

import {
  selectFlight,
  clearSelectedFlight,
  clearFlightSearch,
} from "./features/flight/flightSlice";

import type { Flight } from "./features/flight/flightTypes";

type BookingStep = "search" | "summary" | "confirmation";

function App() {
  const dispatch = useAppDispatch();

  const [bookingStep, setBookingStep] =
    useState<BookingStep>("search");

  const {
    searchedFlights,
    selectedFlight,
    passengers,
    departureDate,
    hasSearched,
  } = useAppSelector((state) => state.flight);

  const selectedDestination = useAppSelector(
    (state) => state.destination.selectedDestination
  );

  const handleSelectFlight = (flight: Flight) => {
    dispatch(selectFlight(flight));
    setBookingStep("summary");
  };

  const handleBackToFlights = () => {
    dispatch(clearSelectedFlight());
    setBookingStep("search");
  };

  const handleConfirmBooking = () => {
    setBookingStep("confirmation");
  };

  const handleBackHome = () => {
    dispatch(clearFlightSearch());
    setBookingStep("search");
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 md:px-10">

        <div className="flex items-center gap-2">

          <div className="rounded-lg bg-blue-600 p-2 text-white">
            <Airplane01Icon size={24} />
          </div>

          <h1 className="text-xl font-bold text-slate-900">
            BookMyTrip
          </h1>

        </div>

        <nav className="hidden items-center gap-8 md:flex">

          <button
            type="button"
            onClick={handleBackHome}
            className="font-semibold text-blue-600"
          >
            Flights
          </button>

          <span className="text-slate-500">
            Hotels
          </span>

          <span className="text-slate-500">
            My Bookings
          </span>

        </nav>

        <button
          type="button"
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Sign In
        </button>

      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">

        {/* Hero Section */}
        {bookingStep === "search" && (
          <section className="mb-10 text-center">

            <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              Your Journey Starts Here
            </span>

            <h2 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Explore the World,
              <span className="text-blue-600">
                {" "}Your Way.
              </span>
            </h2>

            <p className="mx-auto max-w-2xl text-slate-500">
              Discover destinations, compare flights,
              and plan your next adventure with BookMyTrip.
            </p>

          </section>
        )}

        {/* Flight Search */}
        {bookingStep === "search" && (
          <FlightSearchForm />
        )}

        {/* Flight Results */}
        {bookingStep === "search" && hasSearched && (
          <FlightResults
            onSelectFlight={handleSelectFlight}
          />
        )}

        {/* Booking Summary */}
        {bookingStep === "summary" && selectedFlight && (
          <BookingSummary
            flight={selectedFlight}
            departureDate={departureDate}
            passengers={passengers}
            onBack={handleBackToFlights}
            onConfirm={handleConfirmBooking}
          />
        )}

        {/* Booking Confirmation */}
        {bookingStep === "confirmation" && (
          <BookingConfirmation
            onBackHome={handleBackHome}
          />
        )}

        {/* Home Features */}
        {bookingStep === "search" && !hasSearched && (
          <section className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">

            <div className="rounded-xl bg-white p-6 shadow-sm">

              <Airplane01Icon size={32} color="#2563eb" />

              <h3 className="mt-4 font-bold">
                Easy Flight Booking
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Find and compare flights easily.
              </p>

            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">

              <Location01Icon size={32} color="#2563eb" />

              <h3 className="mt-4 font-bold">
                Explore Destinations
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Discover beautiful places around the world.
              </p>

            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">

              <UserGroupIcon size={32} color="#2563eb" />

              <h3 className="mt-4 font-bold">
                Flexible Travelers
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Plan trips for yourself and your family.
              </p>

            </div>

          </section>
        )}

        {/* Footer */}
        <footer className="mt-20 border-t border-slate-200 py-8 text-center">

          <p className="text-sm text-slate-500">
            © 2026 BookMyTrip. All rights reserved.
          </p>

        </footer>

      </main>

    </div>
  );
}

export default App;
