
import { useMemo } from "react";

import { Empty, Select } from "antd";

import {
  FilterIcon,
  Sorting01Icon,
} from "hugeicons-react";

import {
  useAppDispatch,
  useAppSelector,
} from "../../hooks/reduxHooks";

import {
  setSortBy,
  setStopFilter,
  setDepartureTimeFilter,
} from "../../features/flight/flightSlice";

import FlightCard from "./FlightCard";

import type {
  Flight,
  FlightSortOption,
} from "../../features/flight/flightTypes";

interface FlightResultsProps {
  onSelectFlight: (flight: Flight) => void;
}

// Converts 09:30 AM into minutes from midnight
const getDepartureMinutes = (time: string): number => {
  const [clock, period] = time.split(" ");

  const [hours, minutes] = clock.split(":").map(Number);

  let convertedHours = hours % 12;

  if (period === "PM") {
    convertedHours += 12;
  }

  return convertedHours * 60 + minutes;
};

function FlightResults({
  onSelectFlight,
}: FlightResultsProps) {
  const dispatch = useAppDispatch();

  const {
    searchedFlights,
    passengers,
    sortBy,
    filters,
  } = useAppSelector((state) => state.flight);

  const filteredFlights = useMemo(() => {
    let result = [...searchedFlights];

    // Filter by stops
    if (filters.stops === "non-stop") {
      result = result.filter((flight) => flight.stops === 0);
    }

    if (filters.stops === "one-stop") {
      result = result.filter((flight) => flight.stops === 1);
    }

    // Filter by departure time
    result = result.filter((flight) => {
      const departureMinutes = getDepartureMinutes(
        flight.departureTime
      );

      switch (filters.departureTime) {
        case "morning":
          return (
            departureMinutes >= 360 &&
            departureMinutes < 720
          );

        case "afternoon":
          return (
            departureMinutes >= 720 &&
            departureMinutes < 1020
          );

        case "evening":
          return (
            departureMinutes >= 1020
          );

        default:
          return true;
      }
    });

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "departure":
        result.sort(
          (a, b) =>
            getDepartureMinutes(a.departureTime) -
            getDepartureMinutes(b.departureTime)
        );
        break;
    }

    return result;
  }, [searchedFlights, filters, sortBy]);

  return (
    <section className="mt-12">

      {/* Header */}
      <div className="mb-6">

        <h2 className="text-2xl font-bold text-slate-900">
          Available Flights
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          {filteredFlights.length} of {searchedFlights.length} flights found
        </p>

      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">

        <div className="flex items-center gap-2">
          <FilterIcon size={20} />

          <span className="text-sm font-semibold text-slate-700">
            Filters
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex">

          <Select
            value={filters.stops}
            onChange={(value) => dispatch(setStopFilter(value))}
            className="min-w-40"
            options={[
              { label: "All stops", value: "all" },
              { label: "Non-stop", value: "non-stop" },
              { label: "One-stop", value: "one-stop" },
            ]}
          />

          <Select
            value={filters.departureTime}
            onChange={(value) =>
              dispatch(setDepartureTimeFilter(value))
            }
            className="min-w-40"
            options={[
              { label: "Any departure time", value: "all" },
              { label: "Morning (6 AM–12 PM)", value: "morning" },
              { label: "Afternoon (12–5 PM)", value: "afternoon" },
              { label: "Evening (5 PM onwards)", value: "evening" },
            ]}
          />

          <Select
            value={sortBy}
            onChange={(value: FlightSortOption) =>
              dispatch(setSortBy(value))
            }
            className="min-w-44"
            suffixIcon={<Sorting01Icon size={18} />}
            options={[
              { label: "Price: Low to High", value: "price-low" },
              { label: "Price: High to Low", value: "price-high" },
              { label: "Departure: Earliest", value: "departure" },
            ]}
          />

        </div>

      </div>

      {/* Results */}
      {filteredFlights.length > 0 ? (

        <div className="space-y-4">

          {filteredFlights.map((flight) => (
            <FlightCard
              key={flight.id}
              flight={flight}
              passengers={passengers}
              onSelect={() => onSelectFlight(flight)}
            />
          ))}

        </div>

      ) : (

        <div className="rounded-xl border border-slate-200 bg-white py-12">

          <Empty
            description="No flights match your selected filters."
          />

          <p className="mt-2 text-center text-sm text-slate-400">
            Try changing your filters.
          </p>

        </div>

      )}

    </section>
  );
}

export default FlightResults;
