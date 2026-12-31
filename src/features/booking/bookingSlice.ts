
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Booking } from "./bookingTypes";

interface BookingState {
  bookings: Booking[];
}

const initialState: BookingState = {
  bookings: [],
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    addBooking: (state, action: PayloadAction<Booking>) => {
      state.bookings.unshift(action.payload);
    },

    loadBookings: (state, action: PayloadAction<Booking[]>) => {
      state.bookings = action.payload;
    },

    cancelBooking: (state, action: PayloadAction<string>) => {
      const booking = state.bookings.find(
        (item) => item.id === action.payload
      );

      if (booking && booking.status === "confirmed") {
        booking.status = "cancelled";
      }
    },
  },
});

export const { addBooking, loadBookings, cancelBooking } =
  bookingSlice.actions;

export default bookingSlice.reducer;
