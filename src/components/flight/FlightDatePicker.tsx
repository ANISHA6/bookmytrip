
import { DatePicker } from "antd";
import dayjs from "dayjs";

import { Calendar03Icon } from "hugeicons-react";

import {
  useAppDispatch,
  useAppSelector,
} from "../../hooks/reduxHooks";

import {
  setDepartureDate,
} from "../../features/flight/flightSlice";

function FlightDatePicker() {
  const dispatch = useAppDispatch();

  const departureDate = useAppSelector(
    (state) => state.flight.departureDate
  );

  const handleDateChange = (
    date: dayjs.Dayjs | null
  ) => {
    dispatch(
      setDepartureDate(
        date ? date.format("YYYY-MM-DD") : ""
      )
    );
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">

      <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-500">
        <Calendar03Icon size={18} />
        DEPARTURE DATE
      </div>

      <DatePicker
        value={departureDate ? dayjs(departureDate) : null}
        onChange={handleDateChange}
        format="DD MMM YYYY"
        minDate={dayjs().startOf("day")}
        placeholder="Select departure date"
        allowClear
        className="w-full border-0 p-0 shadow-none"
        size="large"
      />

    </div>
  );
}

export default FlightDatePicker;
