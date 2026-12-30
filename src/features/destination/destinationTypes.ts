
export interface Destination {
  id: number;
  city: string;
  country: string;
  airportCode: string;
  airportName: string;
  image: string;
}

export interface DestinationState {
  destinations: Destination[];
  searchQuery: string;
  selectedDestination: Destination | null;
}
