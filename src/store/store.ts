
import {
  configureStore,
  createListenerMiddleware,
} from "@reduxjs/toolkit";

import destinationReducer from "../features/destination/destinationSlice";
import flightReducer from "../features/flight/flightSlice";
import bookingReducer, {
  addBooking,
  cancelBooking,
  loadBookings,
} from "../features/booking/bookingSlice";

import type { Booking } from "../features/booking/bookingTypes";

const STORAGE_KEY = "bookmytrip_bookings_v1";

const bookingListener = createListenerMiddleware();

bookingListener.startListening({
  matcher: (action) =>
    addBooking.match(action) || cancelBooking.match(action),

  effect: (_action, listenerApi) => {
    const state = listenerApi.getState() as {
      booking: { bookings: Booking[] };
    };

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state.booking.bookings)
      );
    } catch (error) {
      console.error("Unable to save bookings:", error);
    }
  },
});

export const store = configureStore({
  reducer: {
    destination: destinationReducer,
    flight: flightReducer,
    booking: bookingReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(bookingListener.middleware),
});

// Load saved bookings when the application starts.
const loadSavedBookings = (): Booking[] => {
  try {
    const savedBookings = localStorage.getItem(STORAGE_KEY);

    if (!savedBookings) {
      return [];
    }

    const parsedBookings: unknown = JSON.parse(savedBookings);

    if (!Array.isArray(parsedBookings)) {
      return [];
    }

    return parsedBookings as Booking[];
  } catch (error) {
    console.error("Unable to load bookings:", error);
    return [];
  }
};

store.dispatch(loadBookings(loadSavedBookings()));

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
