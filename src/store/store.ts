
import { configureStore } from "@reduxjs/toolkit";

import destinationReducer from "../features/destination/destinationSlice";
import flightReducer from "../features/flight/flightSlice";

export const store = configureStore({
  reducer: {
    destination: destinationReducer,
    flight: flightReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
