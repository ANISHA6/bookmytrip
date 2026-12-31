
import { useState } from "react";
import { Button, Layout, Typography } from "antd";

import FlightSearchForm from "./components/flight/FlightSearchForm";
import FlightResults from "./components/flight/FlightResults";
import BookingSummary from "./components/flight/BookingSummary";
import BookingConfirmation from "./components/flight/BookingConfirmation";

import { useAppDispatch, useAppSelector } from "./hooks/reduxHooks";

import {
  clearFlightSearch,
  clearSelectedFlight,
  selectFlight,
} from "./features/flight/flightSlice";

import { addBooking } from "./features/booking/bookingSlice";

import type { Flight } from "./features/flight/flightTypes";
import MyBookings from "./features/booking/MyBookings";

type BookingStep =
  | "search"
  | "summary"
  | "confirmation"
  | "bookings";

const { Header, Content } = Layout;

const App = () => {
  const dispatch = useAppDispatch();

  const [bookingStep, setBookingStep] =
    useState<BookingStep>("search");

  const [lastBookingId, setLastBookingId] = useState("");

  const selectedFlight = useAppSelector(
    (state) => state.flight.selectedFlight
  );

  const departureDate = useAppSelector(
    (state) => state.flight.departureDate
  );

  const passengers = useAppSelector(
    (state) => state.flight.passengers
  );

  const hasSearched = useAppSelector(
    (state) => state.flight.hasSearched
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
    if (!selectedFlight || !departureDate) {
      return;
    }

    const bookingId = `BMT-${Date.now()}`;

    const newBooking = {
      id: bookingId,
      flight: selectedFlight,
      departureDate,
      passengers,
      totalAmount: selectedFlight.price * passengers,
      status: "confirmed" as const,
      createdAt: new Date().toISOString(),
    };

    dispatch(addBooking(newBooking));

    setLastBookingId(bookingId);
    setBookingStep("confirmation");
  };

  const handleBackHome = () => {
    dispatch(clearFlightSearch());
    setLastBookingId("");
    setBookingStep("search");
  };

  const handleViewBookings = () => {
    setBookingStep("bookings");
  };

  return (
    <Layout className="min-h-screen bg-gray-50">
      <Header className="flex items-center justify-between bg-white px-5 shadow-sm md:px-12">
        <button
          type="button"
          onClick={handleBackHome}
          className="text-xl font-bold text-blue-600"
        >
          BookMyTrip
        </button>

        <div className="flex items-center gap-3">
          <Button
            type={bookingStep === "search" ? "primary" : "default"}
            onClick={handleBackHome}
          >
            Flights
          </Button>

          <Button
            type={bookingStep === "bookings" ? "primary" : "default"}
            onClick={handleViewBookings}
          >
            My Bookings
          </Button>
        </div>
      </Header>

      <Content>
        {bookingStep === "search" && (
          <main>
            <section className="bg-gradient-to-r from-blue-700 to-indigo-700 px-5 py-14 text-white md:px-12">
              <div className="mx-auto max-w-5xl">
                <Typography.Title
                  level={1}
                  className="!mb-3 !text-white"
                >
                  Explore the world with BookMyTrip
                </Typography.Title>

                <Typography.Paragraph className="!text-blue-100">
                  Search flights, compare fares and manage your
                  bookings in one place.
                </Typography.Paragraph>
              </div>
            </section>

            <div className="mx-auto max-w-5xl px-4 py-8">
              <FlightSearchForm />

              {hasSearched && (
                <div className="mt-10">
                  <FlightResults
                    onSelectFlight={handleSelectFlight}
                  />
                </div>
              )}

              {!hasSearched && (
                <div className="mt-12 grid gap-5 md:grid-cols-3">
                  <div className="rounded-xl bg-white p-6 shadow-sm">
                    <Typography.Title level={4}>
                      Search Flights
                    </Typography.Title>
                    <Typography.Paragraph type="secondary">
                      Find flights between your selected
                      destinations.
                    </Typography.Paragraph>
                  </div>

                  <div className="rounded-xl bg-white p-6 shadow-sm">
                    <Typography.Title level={4}>
                      Compare Prices
                    </Typography.Title>
                    <Typography.Paragraph type="secondary">
                      Sort flights by fare and departure time.
                    </Typography.Paragraph>
                  </div>

                  <div className="rounded-xl bg-white p-6 shadow-sm">
                    <Typography.Title level={4}>
                      Manage Bookings
                    </Typography.Title>
                    <Typography.Paragraph type="secondary">
                      View your saved bookings and cancel them.
                    </Typography.Paragraph>
                  </div>
                </div>
              )}
            </div>
          </main>
        )}

        {bookingStep === "summary" && selectedFlight && (
          <BookingSummary
            flight={selectedFlight}
            departureDate={departureDate}
            passengers={passengers}
            onBack={handleBackToFlights}
            onConfirm={handleConfirmBooking}
          />
        )}

        {bookingStep === "confirmation" && lastBookingId && (
          <BookingConfirmation
            bookingId={lastBookingId}
            onBackHome={handleBackHome}
            onViewBookings={handleViewBookings}
          />
        )}

        {bookingStep === "bookings" && (
          <MyBookings onBackHome={handleBackHome} />
        )}
      </Content>
    </Layout>
  );
};

export default App;
