
import { Button, message } from "antd";

import {
  Airplane01Icon,
} from "hugeicons-react";

import DestinationSearch from "../destination/DestinationSearch";
import FlightDatePicker from "./FlightDatePicker";
import PassengerSelector from "./PassengerSelector";

import {
  useAppDispatch,
  useAppSelector,
} from "../../hooks/reduxHooks";

import {
  searchFlights,
} from "../../features/flight/flightSlice";

function FlightSearchForm() {
  const dispatch = useAppDispatch();

  const selectedDestination = useAppSelector(
    (state) => state.destination.selectedDestination
  );

  const departureDate = useAppSelector(
    (state) => state.flight.departureDate
  );

  const passengers = useAppSelector(
    (state) => state.flight.passengers
  );

  const handleSearchFlights = () => {
    if (!selectedDestination) {
      message.warning("Please select a destination.");
      return;
    }

    if (!departureDate) {
      message.warning("Please select a departure date.");
      return;
    }

    dispatch(
      searchFlights({
        from: "DEL",
        to: selectedDestination.airportCode,
      })
    );
  };

  return (
    <section className="rounded-2xl bg-white p-5 shadow-lg md:p-8">

      <div className="mb-7 flex items-center gap-3">

        <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
          <Airplane01Icon size={24} />
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Find Your Flight
          </h3>

          <p className="text-sm text-slate-500">
            Search flights and plan your next journey.
          </p>
        </div>

      </div>

      {/* Destination Selection */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        <div className="rounded-xl border border-slate-200 bg-white p-4">

          <p className="mb-2 text-xs font-semibold text-slate-500">
            FROM
          </p>

          <h3 className="font-semibold text-slate-900">
            New Delhi
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            DEL · India
          </p>

        </div>

        <DestinationSearch />

      </div>

      {/* Date and Passenger Selection */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">

        <FlightDatePicker />

        <PassengerSelector />

      </div>

      {/* Search Button */}
      <div className="mt-8 flex justify-center">

        <Button
          type="primary"
          size="large"
          onClick={handleSearchFlights}
          icon={<Airplane01Icon size={18} />}
          className="min-w-52"
        >
          Search Flights
        </Button>

      </div>

      <p className="mt-3 text-center text-xs text-slate-400">
        {passengers} {passengers === 1 ? "traveler" : "travelers"} ·
        {" "}{departureDate || "Select a departure date"}
      </p>

    </section>
  );
}

export default FlightSearchForm;
