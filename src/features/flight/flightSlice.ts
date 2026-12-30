
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { FLIGHTS } from "./flightData";

import type {
  Flight,
  FlightState,
  FlightSearchPayload,
  FlightSortOption,
  FlightStopFilter,
  DepartureTimeFilter,
} from "./flightTypes";

const initialState: FlightState = {
  departureDate: "",
  passengers: 1,

  searchedFlights: [],
  selectedFlight: null,

  hasSearched: false,

  sortBy: "price-low",

  filters: {
    stops: "all",
    departureTime: "all",
  },
};

const flightSlice = createSlice({
  name: "flight",

  initialState,

  reducers: {
    // Update departure date
    setDepartureDate: (
      state,
      action: PayloadAction<string>
    ) => {
      state.departureDate = action.payload;
      state.hasSearched = false;
      state.searchedFlights = [];
      state.selectedFlight = null;
    },

    // Update passenger count
    setPassengers: (
      state,
      action: PayloadAction<number>
    ) => {
      state.passengers = Math.max(
        1,
        Math.min(9, action.payload)
      );

      state.selectedFlight = null;
    },

    // Search flights based on route
    searchFlights: (
      state,
      action: PayloadAction<FlightSearchPayload>
    ) => {
      const { from, to } = action.payload;

      state.searchedFlights = FLIGHTS.filter(
        (flight) =>
          flight.from === from &&
          flight.to === to
      );

      state.hasSearched = true;
      state.selectedFlight = null;
      state.sortBy = "price-low";

      state.filters = {
        stops: "all",
        departureTime: "all",
      };
    },

    // Update sorting
    setSortBy: (
      state,
      action: PayloadAction<FlightSortOption>
    ) => {
      state.sortBy = action.payload;
    },

    // Filter by number of stops
    setStopFilter: (
      state,
      action: PayloadAction<FlightStopFilter>
    ) => {
      state.filters.stops = action.payload;
    },

    // Filter by departure time
    setDepartureTimeFilter: (
      state,
      action: PayloadAction<DepartureTimeFilter>
    ) => {
      state.filters.departureTime = action.payload;
    },

    // Select a flight
    selectFlight: (
      state,
      action: PayloadAction<Flight>
    ) => {
      state.selectedFlight = action.payload;
    },

    // Clear selected flight
    clearSelectedFlight: (state) => {
      state.selectedFlight = null;
    },

    // Reset flight search
    clearFlightSearch: (state) => {
      state.searchedFlights = [];
      state.selectedFlight = null;
      state.hasSearched = false;
    },
  },
});

export const {
  setDepartureDate,
  setPassengers,
  searchFlights,
  setSortBy,
  setStopFilter,
  setDepartureTimeFilter,
  selectFlight,
  clearSelectedFlight,
  clearFlightSearch,
} = flightSlice.actions;

export default flightSlice.reducer;
