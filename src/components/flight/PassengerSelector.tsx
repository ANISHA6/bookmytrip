
import { UserGroupIcon } from "hugeicons-react";

import {
  useAppDispatch,
  useAppSelector,
} from "../../hooks/reduxHooks";

import {
  setPassengers,
} from "../../features/flight/flightSlice";

function PassengerSelector() {
  const dispatch = useAppDispatch();

  const passengers = useAppSelector(
    (state) => state.flight.passengers
  );

  const handleIncrement = () => {
    if (passengers < 9) {
      dispatch(setPassengers(passengers + 1));
    }
  };

  const handleDecrement = () => {
    if (passengers > 1) {
      dispatch(setPassengers(passengers - 1));
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">

      <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
        <UserGroupIcon size={18} />
        TRAVELERS
      </div>

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm font-semibold text-slate-900">
            {passengers} {passengers === 1 ? "Traveler" : "Travelers"}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Maximum 9 travelers
          </p>
        </div>

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={handleDecrement}
            disabled={passengers <= 1}
            aria-label="Decrease passengers"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-lg font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            −
          </button>

          <span className="min-w-5 text-center font-semibold text-slate-900">
            {passengers}
          </span>

          <button
            type="button"
            onClick={handleIncrement}
            disabled={passengers >= 9}
            aria-label="Increase passengers"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-lg font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            +
          </button>

        </div>

      </div>

    </div>
  );
}

export default PassengerSelector;
