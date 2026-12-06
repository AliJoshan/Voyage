import { notFound } from "next/navigation";
import { flights } from "../../flightData";
import BookingPageClient from "./BookingPageClient";

type BookingPageProps = {
  params: Promise<{ flightId: string }>;
  searchParams: Promise<{
    from?: string;
    to?: string;
    departureDate?: string;
    returnDate?: string;
    passengers?: string;
    cabin?: string;
    tripType?: string;
  }>;
};

export default async function BookingPage({
  params,
  searchParams,
}: BookingPageProps) {
  const [{ flightId }, query] = await Promise.all([params, searchParams]);

  const flight = flights.find((item) => item.id === Number(flightId));

  if (!flight) notFound();

  const from = query.from || "JFK";
  const to = query.to || "CDG";

  const requestedPassengers = Number(query.passengers);
  const passengerCount =
    Number.isInteger(requestedPassengers) && requestedPassengers > 0
      ? requestedPassengers
      : 1;

  const cabin = query.cabin
    ? query.cabin.replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "Economy";

  // Keep the same demo-fare calculation as the flight details page.
  const baseFare = flight.price * passengerCount;
  const taxesAndFees = 113 * passengerCount;
  const serviceFee = 12 * passengerCount;
  const total = baseFare + taxesAndFees + serviceFee;

  return (
    <BookingPageClient
      flight={flight}
      from={from}
      to={to}
      departureDate={query.departureDate || ""}
      passengerCount={passengerCount}
      cabin={cabin}
      total={total}
    />
  );
}
