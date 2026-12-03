import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { flights } from "../flightData";

type FlightDetailsPageProps = {
  params: Promise<{ flightId: string }>;
  searchParams: Promise<{
    from?: string;
    to?: string;
    departureDate?: string;
    returnDate?: string;
    passengers?: string;
    cabin?: string;
  }>;
};

const airportNames: Record<string, string> = {
  CDG: "Paris",
  DXB: "Dubai",
  FRA: "Frankfurt",
  IST: "Istanbul",
  JFK: "New York",
  KBL: "Kabul",
  LHR: "London",
  NRT: "Tokyo",
  SIN: "Singapore",
  ZRH: "Zurich",
  DOH: "Doha",
};

function formatDate(value?: string) {
  if (!value) return "Date not selected";

  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return `${hours}h ${remainingMinutes}m`;
}

function getAirportLabel(code: string) {
  const name = airportNames[code.toUpperCase()];
  return name ? `${name} (${code.toUpperCase()})` : code.toUpperCase();
}

export function generateStaticParams() {
  return flights.map((flight) => ({ flightId: String(flight.id) }));
}

export default function FlightDetailsPage(props: FlightDetailsPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#fbf9f5] px-5 pb-24 pt-28 text-[#191b20] sm:px-8 lg:px-12 lg:pt-32">
          <div className="mx-auto max-w-[1100px] animate-pulse">
            <div className="h-10 w-64 rounded bg-[#e9e3da]" />
            <div className="mt-8 h-64 rounded-[28px] bg-[#e9e3da]" />
          </div>
        </main>
      }
    >
      <FlightDetailsContent {...props} />
    </Suspense>
  );
}

async function FlightDetailsContent({
  params,
  searchParams,
}: FlightDetailsPageProps) {
  const [{ flightId }, query] = await Promise.all([params, searchParams]);
  const flight = flights.find((item) => item.id === Number(flightId));

  if (!flight) notFound();

  const from = query.from || "JFK";
  const to = query.to || "CDG";
  const passengers = Number(query.passengers);
  const passengerCount =
    Number.isInteger(passengers) && passengers > 0 ? passengers : 1;
  const cabin = query.cabin
    ? query.cabin.replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "Economy";
  const stopLabel = flight.stopCode
    ? getAirportLabel(flight.stopCode)
    : "Connecting airport";

  return (
    <main className="min-h-screen bg-[#fbf9f5] px-5 pb-24 pt-28 text-[#191b20] sm:px-8 lg:px-12 lg:pt-32">
      <div className="mx-auto max-w-[1100px]">
        <Link
          href="/flights"
          className="inline-flex items-center gap-2 text-sm text-[#526174] transition hover:text-[#19345e]"
        >
          <span aria-hidden="true">←</span> Back to flights
        </Link>

        <header className="mb-9 mt-8">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#526174]">
            Flight details
          </p>
          <h1 className="font-serif text-[clamp(2.4rem,4.5vw,4rem)] leading-[1.05] tracking-[-0.04em]">
            {getAirportLabel(from)} <span className="text-[#69717c]">to</span>{" "}
            {getAirportLabel(to)}
          </h1>
          <p className="mt-3 text-sm text-[#697587]">
            {formatDate(query.departureDate)} · {passengerCount}{" "}
            {passengerCount === 1 ? "passenger" : "passengers"} · {cabin}
          </p>
        </header>

        <section className="overflow-hidden rounded-[28px] border border-[#e4ddd3] bg-white/70">
          <div className="flex flex-col gap-5 border-b border-[#e4ddd3] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-center gap-4">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-semibold text-white"
                style={{ backgroundColor: flight.logoColor }}
              >
                {flight.logo}
              </div>
              <div>
                <h2 className="font-medium">{flight.airline}</h2>
                <p className="mt-1 text-sm text-[#697587]">
                  {flight.flightNumber} · {flight.stops === 0 ? "Nonstop" : `${flight.stops} stop`}
                </p>
              </div>
            </div>
            <div className="sm:text-right">
              <p className="text-2xl font-medium">${flight.price}</p>
              <p className="mt-1 text-xs text-[#697587]">per traveller</p>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <div className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#697587]">
              <span>{formatDuration(flight.duration)} total travel time</span>
              <span>{formatDate(query.departureDate)}</span>
              {query.returnDate && <span>Return: {formatDate(query.returnDate)}</span>}
            </div>

            <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
              <div className="rounded-2xl bg-[#f7f4ef] p-5">
                <p className="text-xs text-[#697587]">Departure</p>
                <p className="mt-2 text-2xl font-medium">{flight.departure}</p>
                <p className="mt-1 text-sm">{getAirportLabel(from)}</p>
                <p className="mt-3 text-xs text-[#697587]">
                  {flight.flightNumber}
                </p>
              </div>

              {flight.stops > 0 && (
                <div className="rounded-2xl border border-[#e4ddd3] px-5 py-4 text-center sm:min-w-[180px]">
                  <p className="text-xs uppercase tracking-[0.1em] text-[#697587]">
                    Layover
                  </p>
                  <p className="mt-2 font-medium">{stopLabel}</p>
                  <p className="mt-1 text-sm text-[#191b20]">
                    {flight.firstArrival} – {flight.secondDeparture}
                  </p>
                  <p className="mt-1 text-xs text-[#697587]">
                    {formatDuration(flight.layoverMinutes)} layover
                  </p>
                </div>
              )}

              <div className="rounded-2xl bg-[#f7f4ef] p-5">
                <p className="text-xs text-[#697587]">Arrival</p>
                <p className="mt-2 text-2xl font-medium">
                  {flight.arrival}
                  {flight.nextDay && (
                    <sup className="ml-1 text-xs">+1 day</sup>
                  )}
                </p>
                <p className="mt-1 text-sm">{getAirportLabel(to)}</p>
                {flight.stops > 0 && (
                  <p className="mt-3 text-xs text-[#697587]">
                    {flight.secondFlightNumber}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}