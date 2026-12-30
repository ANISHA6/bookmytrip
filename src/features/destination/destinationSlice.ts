
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { DESTINATIONS } from "./destinationData";

import type {
  Destination,
  DestinationState,
} from "./destinationTypes";

const initialState: DestinationState = {
  destinations: DESTINATIONS,
  searchQuery: "",
  selectedDestination: null,
};

const destinationSlice = createSlice({
  name: "destination",

  initialState,

  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },

    selectDestination: (
      state,
      action: PayloadAction<Destination>
    ) => {
      state.selectedDestination = action.payload;
      state.searchQuery = "";
    },

    clearDestination: (state) => {
      state.selectedDestination = null;
      state.searchQuery = "";
    },
  },
});

export const {
  setSearchQuery,
  selectDestination,
  clearDestination,
} = destinationSlice.actions;

export default destinationSlice.reducer;
