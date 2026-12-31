
import type { Flight } from "../flight/flightTypes";

export type BookingStatus = "confirmed" | "cancelled";

export interface Booking {
  id: string;
  flight: Flight;
  departureDate: string;
  passengers: number;
  totalAmount: number;
  status: BookingStatus;
  createdAt: string;
}
