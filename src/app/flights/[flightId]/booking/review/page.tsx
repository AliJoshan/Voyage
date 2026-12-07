import { Suspense } from "react";
import { notFound } from "next/navigation";
import { flights } from "../../../flightData";
import ReviewPageClient from "./ReviewPageClient";

type ReviewPageProps = {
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

export function generateStaticParams() {
  return flights.map((flight) => ({
    flightId: String(flight.id),
  }));
}

export default function ReviewPage(props: ReviewPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#fbf9f5] px-5 pb-20 pt-28 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-[1240px] animate-pulse">
            <div className="mb-8 h-12 w-80 rounded bg-[#e9e3da]" />
            <div className="h-60 rounded-[26px] bg-[#e9e3da]" />
            <div className="mt-7 grid gap-6 lg:grid-cols-2">
              <div className="h-64 rounded-[26px] bg-[#e9e3da]" />
              <div className="h-64 rounded-[26px] bg-[#e9e3da]" />
            </div>
          </div>
        </main>
      }
    >
      <ReviewPageContent {...props} />
    </Suspense>
  );
}

async function ReviewPageContent({ params, searchParams }: ReviewPageProps) {
  const [{ flightId }, query] = await Promise.all([params, searchParams]);

  const flight = flights.find((item) => item.id === Number(flightId));

  if (!flight) notFound();

  const requestedPassengers = Number(query.passengers);
  const passengerCount =
    Number.isInteger(requestedPassengers) && requestedPassengers > 0
      ? requestedPassengers
      : 1;

  const baseFare = flight.price * passengerCount;
  const taxesAndFees = 65 * passengerCount;
  const serviceFee = 12 * passengerCount;
  const total = baseFare + taxesAndFees + serviceFee;

  const cabin = query.cabin
    ? query.cabin.replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "Economy";

  return (
    <ReviewPageClient
      flight={flight}
      from={query.from || "JFK"}
      to={query.to || "CDG"}
      departureDate={query.departureDate || ""}
      passengerCount={passengerCount}
      cabin={cabin}
      baseFare={baseFare}
      taxesAndFees={taxesAndFees}
      serviceFee={serviceFee}
      total={total}
    />
  );
}
