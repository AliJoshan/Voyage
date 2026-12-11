import { Suspense } from "react";
import { notFound } from "next/navigation";
import { flights } from "../../../flightData";
import ConfirmationPageClient from "./ConfirmationPageClient";

type ConfirmationPageProps = {
  params: Promise<{ flightId: string }>;
  searchParams: Promise<{
    from?: string;
    to?: string;
    departureDate?: string;
    passengers?: string;
    cabin?: string;
  }>;
};

export function generateStaticParams() {
  return flights.map((flight) => ({
    flightId: String(flight.id),
  }));
}

export default function ConfirmationPage(props: ConfirmationPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#fbf9f5] px-5 pb-20 pt-28 text-[#191b20] sm:px-8 lg:px-10 lg:pt-32">
          <div className="mx-auto max-w-[1240px] animate-pulse">
            <div className="mx-auto mb-8 h-10 w-full max-w-64 rounded bg-[#e9e3da]" />
            <div className="mx-auto h-56 max-w-[650px] rounded-[24px] bg-[#e9e3da]" />
            <div className="mx-auto mt-10 h-60 max-w-[1000px] rounded-[24px] bg-[#e9e3da]" />
          </div>
        </main>
      }
    >
      <ConfirmationPageContent {...props} />
    </Suspense>
  );
}

async function ConfirmationPageContent({
  params,
  searchParams,
}: ConfirmationPageProps) {
  const [{ flightId }, query] = await Promise.all([params, searchParams]);

  const flight = flights.find((item) => item.id === Number(flightId));

  if (!flight) notFound();

  const requestedPassengers = Number(query.passengers);

  const passengerCount =
    Number.isInteger(requestedPassengers) && requestedPassengers > 0
      ? requestedPassengers
      : 1;

  const cabin = query.cabin
    ? query.cabin.replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "Economy";

  const baseFare = flight.price * passengerCount;
  const taxesAndFees = 65 * passengerCount;
  const serviceFee = 12 * passengerCount;
  const total = baseFare + taxesAndFees + serviceFee;

  return (
    <ConfirmationPageClient
      flight={flight}
      from={query.from || "JFK"}
      to={query.to || "CDG"}
      departureDate={query.departureDate || ""}
      passengerCount={passengerCount}
      cabin={cabin}
      total={total}
    />
  );
}
