
import { Button, Card, Divider, Tag } from "antd";

import {
  Airplane01Icon,
  Calendar03Icon,
  UserGroupIcon,
  ArrowLeft01Icon,
} from "hugeicons-react";

import type { Flight } from "../../features/flight/flightTypes";

interface BookingSummaryProps {
  flight: Flight;
  departureDate: string;
  passengers: number;
  onBack: () => void;
  onConfirm: () => void;
}

function BookingSummary({
  flight,
  departureDate,
  passengers,
  onBack,
  onConfirm,
}: BookingSummaryProps) {
  const totalPrice = flight.price * passengers;

  const formattedDate = new Date(
    `${departureDate}T00:00:00`
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="mx-auto mt-12 max-w-3xl">

      <Button
        type="text"
        icon={<ArrowLeft01Icon size={18} />}
        onClick={onBack}
      >
        Back to Flights
      </Button>

      <div className="mb-6 mt-5">

        <Tag color="blue">
          Booking Summary
        </Tag>

        <h2 className="mt-3 text-2xl font-bold text-slate-900">
          Review Your Journey
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Check your flight details before proceeding.
        </p>

      </div>

      <Card className="shadow-sm">

        {/* Airline */}
        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
            <Airplane01Icon size={28} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              {flight.airline}
            </h3>

            <p className="text-sm text-slate-500">
              {flight.flightNumber}
            </p>
          </div>

        </div>

        <Divider />

        {/* Route */}
        <div className="grid grid-cols-3 items-center gap-2">

          <div>
            <p className="text-2xl font-bold text-slate-900">
              {flight.from}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              {flight.departureTime}
            </p>
          </div>

          <div className="text-center">
            <Airplane01Icon
              size={22}
              color="#2563eb"
              className="mx-auto"
            />

            <p className="mt-1 text-xs text-slate-400">
              {flight.duration}
            </p>
          </div>

          <div className="text-right">
            <p className="text-2xl font-bold text-slate-900">
              {flight.to}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              {flight.arrivalTime}
            </p>
          </div>

        </div>

        <Divider />

        {/* Travel information */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          <div className="flex items-center gap-3">

            <Calendar03Icon
              size={22}
              color="#2563eb"
            />

            <div>
              <p className="text-xs text-slate-400">
                Departure Date
              </p>

              <p className="text-sm font-semibold text-slate-900">
                {formattedDate}
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3">

            <UserGroupIcon
              size={22}
              color="#2563eb"
            />

            <div>
              <p className="text-xs text-slate-400">
                Travelers
              </p>

              <p className="text-sm font-semibold text-slate-900">
                {passengers} {passengers === 1 ? "Traveler" : "Travelers"}
              </p>
            </div>

          </div>

        </div>

        <Divider />

        {/* Price Breakdown */}
        <h3 className="mb-4 font-bold text-slate-900">
          Fare Breakdown
        </h3>

        <div className="space-y-3 text-sm">

          <div className="flex justify-between">
            <span className="text-slate-500">
              Base fare per traveler
            </span>

            <span className="font-medium">
              ₹{flight.price.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">
              Travelers
            </span>

            <span className="font-medium">
              {passengers}
            </span>
          </div>

          <Divider />

          <div className="flex justify-between text-lg font-bold">
            <span>Total Amount</span>

            <span className="text-blue-600">
              ₹{totalPrice.toLocaleString("en-IN")}
            </span>
          </div>

        </div>

        <Button
          type="primary"
          block
          size="large"
          className="mt-7"
          onClick={onConfirm}
        >
          Continue to Booking
        </Button>

      </Card>

    </section>
  );
}

export default BookingSummary;
