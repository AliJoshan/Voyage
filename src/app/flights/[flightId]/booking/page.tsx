import { Suspense } from "react";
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

// Pre-render the booking routes for all available flights.
export function generateStaticParams() {
  return flights.map((flight) => ({
    flightId: String(flight.id),
  }));
}

export default function BookingPage(props: BookingPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#fbf9f5] px-5 pb-20 pt-28 sm:px-8 lg:px-10">
          <div className="mx-auto grid max-w-[1240px] animate-pulse gap-7 lg:grid-cols-[1.6fr_1fr]">
            <div className="h-[580px] rounded-[26px] bg-[#e9e3da]" />
            <div className="h-[300px] rounded-[26px] bg-[#e9e3da]" />
          </div>
        </main>
      }
    >
      <BookingPageContent {...props} />
    </Suspense>
  );
}

async function BookingPageContent({ params, searchParams }: BookingPageProps) {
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
