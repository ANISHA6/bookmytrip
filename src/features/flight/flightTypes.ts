
export interface Flight {
  id: number;
  airline: string;
  airlineCode: string;
  flightNumber: string;

  from: string;
  to: string;

  departureTime: string;
  arrivalTime: string;

  duration: string;
  price: number;

  stops: number;
}

export type FlightSortOption =
  | "price-low"
  | "price-high"
  | "departure";

export type FlightStopFilter =
  | "all"
  | "non-stop"
  | "one-stop";

export type DepartureTimeFilter =
  | "all"
  | "morning"
  | "afternoon"
  | "evening";

export interface FlightFilters {
  stops: FlightStopFilter;
  departureTime: DepartureTimeFilter;
}

export interface FlightState {
  departureDate: string;
  passengers: number;

  searchedFlights: Flight[];
  selectedFlight: Flight | null;

  hasSearched: boolean;

  sortBy: FlightSortOption;
  filters: FlightFilters;
}

export interface FlightSearchPayload {
  from: string;
  to: string;
}
