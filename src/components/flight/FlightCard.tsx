
import { Card, Tag, Button } from "antd";

import {
  Airplane01Icon,
} from "hugeicons-react";

import type { Flight } from "../../features/flight/flightTypes";

interface FlightCardProps {
  flight: Flight;
  passengers: number;
  onSelect: () => void;
}

function FlightCard({
  flight,
  passengers,
  onSelect,
}: FlightCardProps) {
  const totalPrice = flight.price * passengers;

  return (
    <Card className="transition hover:-translate-y-1 hover:shadow-md">

      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

        {/* Airline */}
        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <Airplane01Icon size={24} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              {flight.airline}
            </h3>

            <p className="text-xs text-slate-500">
              {flight.flightNumber}
            </p>
          </div>

        </div>

        {/* Flight timing */}
        <div className="flex flex-1 items-center justify-between gap-4 md:justify-center md:gap-8">

          <div className="text-center">
            <p className="text-lg font-bold text-slate-900">
              {flight.departureTime}
            </p>

            <p className="text-sm text-slate-500">
              {flight.from}
            </p>
          </div>

          <div className="flex flex-col items-center">

            <p className="mb-1 text-xs text-slate-400">
              {flight.duration}
            </p>

            <div className="flex items-center gap-2">
              <div className="h-px w-8 bg-slate-300" />

              <Airplane01Icon size={18} color="#2563eb" />

              <div className="h-px w-8 bg-slate-300" />
            </div>

            <p className="mt-1 text-xs text-slate-400">
              {flight.stops === 0
                ? "Non-stop"
                : `${flight.stops} stop(s)`}
            </p>

          </div>

          <div className="text-center">
            <p className="text-lg font-bold text-slate-900">
              {flight.arrivalTime}
            </p>

            <p className="text-sm text-slate-500">
              {flight.to}
            </p>
          </div>

        </div>

        {/* Price and selection */}
        <div className="border-t border-slate-100 pt-4 text-left md:border-l md:border-t-0 md:pl-6 md:pt-0 md:text-right">

          <Tag color="green">
            Available
          </Tag>

          <p className="mt-2 text-xl font-bold text-blue-600">
            ₹{totalPrice.toLocaleString("en-IN")}
          </p>

          <p className="mb-3 text-xs text-slate-400">
            ₹{flight.price.toLocaleString("en-IN")} per traveler
          </p>

          <Button
            type="primary"
            onClick={onSelect}
          >
            Select Flight
          </Button>

        </div>

      </div>

    </Card>
  );
}

export default FlightCard;
