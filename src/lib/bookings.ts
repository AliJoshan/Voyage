import type { Flight } from "@/src/app/flights/flightData";

export type PassengerDetails = {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  phone: string;
};

export type VoyageBooking = {
  reference: string;
  confirmedAt: string;
  flight: Flight;
  from: string;
  to: string;
  departureDate: string;
  passengerCount: number;
  cabin: string;
  passenger: PassengerDetails;
  baseFare: number;
  taxesAndFees: number;
  serviceFee: number;
  total: number;
  status: "upcoming" | "cancelled";
};

const STORAGE_KEY = "voyage-bookings";

export function getBookings(): VoyageBooking[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];

    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? (parsed as VoyageBooking[]) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking: VoyageBooking): void {
  const bookings = getBookings();

  const updated = [
    booking,
    ...bookings.filter((item) => item.reference !== booking.reference),
  ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function getBookingByReference(reference: string): VoyageBooking | null {
  return (
    getBookings().find((booking) => booking.reference === reference) ?? null
  );
}

export function cancelBooking(reference: string): VoyageBooking | null {
  const bookings = getBookings();

  const updated = bookings.map((booking) =>
    booking.reference === reference
      ? { ...booking, status: "cancelled" as const }
      : booking,
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  return updated.find((booking) => booking.reference === reference) ?? null;
}

export function removeBooking(reference: string): void {
  const updated = getBookings().filter(
    (booking) => booking.reference !== reference,
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}
