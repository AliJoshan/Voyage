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
    tripType?: string;
  }>;
};

const airportNames: Record<string, string> = {
  JFK: "John F. Kennedy Intl",
  CDG: "Charles de Gaulle",
  LHR: "Heathrow",
  DXB: "Dubai Intl",
  FRA: "Frankfurt Airport",
  IST: "Istanbul Airport",
  KBL: "Kabul Intl",
  NRT: "Narita Intl",
  SIN: "Singapore Changi",
  ZRH: "Zurich Airport",
  DOH: "Hamad Intl",
};

const airportCities: Record<string, string> = {
  JFK: "New York",
  CDG: "Paris",
  LHR: "London",
  DXB: "Dubai",
  FRA: "Frankfurt",
  IST: "Istanbul",
  KBL: "Kabul",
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
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return `${hours}h ${remainingMinutes.toString().padStart(2, "0")}m`;
}

function getAirportName(code: string) {
  return airportNames[code.toUpperCase()] ?? code.toUpperCase();
}

function getAirportCity(code: string) {
  return airportCities[code.toUpperCase()] ?? code.toUpperCase();
}

function getAirportLabel(code: string) {
  const normalizedCode = code.toUpperCase();

  return `${getAirportName(normalizedCode)} (${normalizedCode})`;
}

export function generateStaticParams() {
  return flights.map((flight) => ({
    flightId: String(flight.id),
  }));
}

export default function FlightDetailsPage(props: FlightDetailsPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#fbf9f5] px-5 pb-24 pt-28 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[1600px] animate-pulse">
            <div className="h-8 w-48 rounded bg-[#e9e3da]" />
            <div className="mt-8 grid gap-8 lg:grid-cols-[1.65fr_0.95fr]">
              <div className="h-[600px] rounded-[28px] bg-[#e9e3da]" />
              <div className="h-[450px] rounded-[28px] bg-[#e9e3da]" />
            </div>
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

  const stopCode = flight.stopCode;
  const stopCity = stopCode ? getAirportCity(stopCode) : "";

  // Demo fare calculation. Replace these estimates with actual
  // airline fare and tax data before using real bookings.
  const baseFare = flight.price * passengerCount;
  const taxesAndFees = 113 * passengerCount;
  const serviceFee = 12 * passengerCount;
  const total = baseFare + taxesAndFees + serviceFee;

  // Preserve the original search when returning to the results.
  const backParams = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value) backParams.set(key, value);
  });

  const backHref = backParams.size
    ? `/flights?${backParams.toString()}`
    : "/flights";

  return (
    <main className="min-h-screen bg-[#fbf9f5] px-5 pb-20 pt-28 text-[#191b20] sm:px-8 lg:px-10 lg:pt-32">
      <div className="mx-auto max-w-[1400px]">
        {/* Back link */}
        <Link
          href={backHref}
          className="mb-9 inline-flex items-center gap-3 text-[12px] text-[#697587] transition hover:text-[#19345e]"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
            <path d="M20 12H9" />
          </svg>
          Back to results
        </Link>

        {/* Main two-column layout */}
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.65fr)_minmax(320px,0.95fr)] xl:gap-9">
          {/* LEFT COLUMN */}
          <div className="min-w-0">
            {/* Flight heading */}
            <header className="mb-7">
              <div className="flex items-center gap-5">
                <div
                  className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[18px] text-lg font-semibold text-white"
                  style={{ backgroundColor: flight.logoColor }}
                >
                  {flight.logo}
                </div>

                <div className="min-w-0">
                  <p className="mb-1 text-[12px] text-[#697587]">
                    {flight.airline} · {flight.flightNumber}
                  </p>

                  <h1 className="font-serif text-[clamp(1.9rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.04em]">
                    {getAirportCity(from)}
                    <span className="mx-2 text-[#69717c]">→</span>
                    {getAirportCity(to)}
                  </h1>
                </div>
              </div>

              <p className="mt-5 text-[12px] text-[#697587] sm:text-[14px]">
                {formatDate(query.departureDate)}
                {" · "}
                {formatDuration(flight.duration)} total
                {" · "}
                {flight.stops === 0 ? "Nonstop" : `${flight.stops} stop`}
                {" · "}
                {cabin}
              </p>
            </header>

            {/* Flight itinerary */}
            <section className="rounded-[24px] border border-[#e2ddd5] bg-white/70 p-5 sm:p-7">
              <div className="space-y-6">
                {/* First departure */}
                <div className="grid grid-cols-[66px_20px_minmax(0,1fr)] items-start gap-3">
                  <p className="pt-0.5 text-[17px] font-medium tabular-nums">
                    {flight.departure}
                  </p>

                  <div className="flex justify-center pt-2">
                    <span className="h-[12px] w-[12px] rounded-full border-2 border-[#19345e] bg-white" />
                  </div>

                  <div>
                    <h2 className="text-[15px] font-medium sm:text-[16px]">
                      {getAirportLabel(from)}
                    </h2>
                    <p className="mt-1 text-[13px] text-[#697587]">
                      {getAirportCity(from)}
                    </p>
                  </div>
                </div>

                {/* First flight information */}
                <div className="grid grid-cols-[66px_20px_minmax(0,1fr)] gap-3">
                  <div />
                  <div className="flex justify-center">
                    <div className="h-12 w-px bg-[#d9d3ca]" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#697587]">
                    <span>◷</span>
                    <span>{flight.flightNumber}</span>
                    <span>·</span>
                    <span>{cabin}</span>
                  </div>
                </div>

                {/* First arrival at connecting airport */}
                {flight.stops > 0 && stopCode && (
                  <>
                    <div className="grid grid-cols-[76px_24px_minmax(0,1fr)] items-start gap-4">
                      <p className="pt-0.5 text-[17px] font-medium tabular-nums">
                        {flight.firstArrival}
                      </p>

                      <div className="flex justify-center pt-2">
                        <span className="h-[12px] w-[12px] rounded-full bg-[#19345e]" />
                      </div>

                      <div>
                        <h3 className="text-[15px] font-medium sm:text-[16px]">
                          {getAirportLabel(stopCode)}
                        </h3>
                        <p className="mt-1 text-[13px] text-[#697587]">
                          {stopCity}
                        </p>
                      </div>
                    </div>

                    {/* Layover */}
                    <div className="ml-[79px] rounded-[15px] bg-[#f1e3ce] px-4 py-3 text-[13px] text-[#343943]">
                      Layover in {stopCity}
                      {" · "}
                      {formatDuration(flight.layoverMinutes)}
                    </div>

                    {/* Second departure */}
                    <div className="grid grid-cols-[76px_24px_minmax(0,1fr)] items-start gap-4">
                      <p className="pt-0.5 text-[17px] font-medium tabular-nums">
                        {flight.secondDeparture}
                      </p>

                      <div className="flex justify-center pt-2">
                        <span className="h-[12px] w-[12px] rounded-full border-2 border-[#19345e] bg-white" />
                      </div>

                      <div>
                        <h3 className="text-[15px] font-medium sm:text-[16px]">
                          {getAirportLabel(stopCode)}
                        </h3>
                        <p className="mt-1 text-[12px] text-[#697587]">
                          {stopCity}
                        </p>
                      </div>
                    </div>

                    {/* Second flight information */}
                    <div className="grid grid-cols-[66px_20px_minmax(0,1fr)] gap-3">
                      <div />
                      <div className="flex justify-center">
                        <div className="h-12 w-px bg-[#d9d3ca]" />
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#697587]">
                        <span>◷</span>
                        <span>{flight.secondFlightNumber}</span>
                        <span>·</span>
                        <span>{cabin}</span>
                      </div>
                    </div>
                  </>
                )}

                {/* Final arrival */}
                <div className="grid grid-cols-[76px_24px_minmax(0,1fr)] items-start gap-4">
                  <p className="pt-0.5 text-[15px] font-medium tabular-nums">
                    {flight.arrival}
                    {flight.nextDay && (
                      <sup className="ml-1 text-[10px]">+1</sup>
                    )}
                  </p>

                  <div className="flex justify-center pt-2">
                    <span className="h-[12px] w-[12px] rounded-full bg-[#19345e]" />
                  </div>

                  <div>
                    <h3 className="text-[15px] font-medium sm:text-[16px]">
                      {getAirportLabel(to)}
                    </h3>
                    <p className="mt-1 text-[12px] text-[#697587]">
                      {getAirportCity(to)}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Baggage information */}
            <section className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[20px] border border-[#e2ddd5] bg-white/70 p-5">
                <svg
                  width="23"
                  height="23"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#19345e"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="7" width="18" height="14" rx="2" />
                  <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  <path d="M12 7v14" />
                </svg>

                <h3 className="mt-3 text-[15px] font-medium">Cabin baggage</h3>
                <p className="mt-1 text-[12px] text-[#697587]">
                  1 × 8 kg + personal item
                </p>
              </div>

              <div className="rounded-[20px] border border-[#e2ddd5] bg-white/70 p-5">
                <svg
                  width="23"
                  height="23"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#19345e"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="5" y="5" width="14" height="16" rx="2" />
                  <path d="M9 5V3h6v2M9 21v-3m6 3v-3M9 9v7m6-7v7" />
                </svg>

                <h3 className="mt-3 text-[15px] font-medium">
                  Checked baggage
                </h3>
                <p className="mt-1 text-[12px] text-[#697587]">
                  1 × 23 kg included
                </p>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN — FARE BREAKDOWN */}
          <aside className="lg:sticky lg:top-28">
            <section className="rounded-[26px] border border-[#e2ddd5] bg-white/80 p-6 shadow-[0_10px_35px_rgba(35,30,20,0.045)] sm:p-7">
              <h2 className="mb-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[#69717c]">
                Fare breakdown
              </h2>

              <div className="space-y-4 text-[13px] sm:text-[14px]">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#69717c]">
                    Base fare × {passengerCount}
                  </span>
                  <span className="font-medium">
                    ${baseFare.toLocaleString("en-US")}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#69717c]">Taxes & fees</span>
                  <span className="font-medium">
                    ${taxesAndFees.toLocaleString("en-US")}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#69717c]">Voyage service fee</span>
                  <span className="font-medium">
                    ${serviceFee.toLocaleString("en-US")}
                  </span>
                </div>
              </div>

              <div className="my-6 border-t border-[#e2ddd5]" />

              <div className="flex items-center justify-between gap-4">
                <span className="text-[15px] font-medium">Total</span>
                <span className="font-serif text-[36px] tracking-[-0.04em] sm:text-[40px]">
                  ${total.toLocaleString("en-US")}
                </span>
              </div>

              <Link
                href={`/flights/${flight.id}/booking${
                  backParams.size ? `?${backParams.toString()}` : ""
                }`}
                className="mt-6 flex h-[52px] w-full items-center justify-center rounded-full bg-[#19345e] px-5 text-[14px] font-medium text-white transition hover:bg-[#244675]"
              >
                Continue to booking
              </Link>

              <p className="mt-3 text-center text-[11px] text-[#697587]">
                Booking will be available soon
              </p>

              <p className="mt-6 text-[11px] leading-relaxed text-[#8a8d91]">
                Prices and baggage allowances shown are demonstration values and
                are not live airline offers.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
