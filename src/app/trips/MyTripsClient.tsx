"use client";

import Link from "next/link";
import { startTransition, useEffect, useState } from "react";
import { ArrowUpRight, Luggage } from "lucide-react";
import { getBookings, type VoyageBooking } from "@/src/lib/bookings";

type TripTab = "upcoming" | "previous";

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

function formatDate(value: string) {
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

function formatPrice(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

export default function MyTripsClient() {
  const [activeTab, setActiveTab] = useState<TripTab>("upcoming");
  const [bookings, setBookings] = useState<VoyageBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [today, setToday] = useState("");

  useEffect(() => {
    startTransition(() => {
      setBookings(getBookings());
      setToday(new Date().toISOString().slice(0, 10));
      setIsLoading(false);
    });
  }, []);

  const upcomingBookings = bookings.filter(
    (booking) =>
      booking.status === "upcoming" &&
      (!booking.departureDate || booking.departureDate >= today),
  );

  const previousBookings = bookings.filter(
    (booking) =>
      booking.status === "cancelled" ||
      (booking.departureDate && booking.departureDate < today),
  );

  const visibleBookings =
    activeTab === "upcoming" ? upcomingBookings : previousBookings;

  const isUpcoming = activeTab === "upcoming";

  return (
    <main className="min-h-screen bg-[#fbf9f5] px-5 pb-24 pt-28 text-[#191b20] sm:px-8 lg:px-12 lg:pt-32">
      <div className="mx-auto max-w-[1240px]">
        {/* Page heading */}
        <header className="mb-7 sm:mb-8">
          <p className="mb-2.5 text-[10px] font-medium uppercase tracking-[0.19em] text-[#526174]">
            Traveller Dashboard
          </p>

          <h1 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.04] tracking-[-0.045em]">
            My Trips
          </h1>
        </header>

        {/* Tabs */}
        <div className="mb-9 inline-flex items-center rounded-full bg-[#f0ece5] p-1">
          <button
            type="button"
            onClick={() => setActiveTab("upcoming")}
            aria-pressed={isUpcoming}
            className={`rounded-full px-4 py-2 text-[11px] font-medium transition-all duration-200 sm:px-5 sm:text-[12px] ${
              isUpcoming
                ? "bg-white text-[#191b20] shadow-sm"
                : "text-[#526174] hover:text-[#191b20]"
            }`}
          >
            Upcoming ({upcomingBookings.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("previous")}
            aria-pressed={!isUpcoming}
            className={`rounded-full px-4 py-2 text-[11px] font-medium transition-all duration-200 sm:px-5 sm:text-[12px] ${
              !isUpcoming
                ? "bg-white text-[#191b20] shadow-sm"
                : "text-[#526174] hover:text-[#191b20]"
            }`}
          >
            Previous & Cancelled ({previousBookings.length})
          </button>
        </div>

        {/* Loading */}
        {isLoading ? (
          <div className="animate-pulse space-y-4">
            <div className="h-48 rounded-[24px] bg-[#e9e3da]" />
            <div className="h-48 rounded-[24px] bg-[#e9e3da]" />
          </div>
        ) : visibleBookings.length > 0 ? (
          <section className="space-y-4">
            {visibleBookings.map((booking) => {
              const departureCity = airportCities[booking.from] || booking.from;
              const arrivalCity = airportCities[booking.to] || booking.to;

              const isCancelled = booking.status === "cancelled";

              return (
                <article
                  key={booking.reference}
                  className="rounded-[24px] border border-[#e2ddd5] bg-white/70 p-5 sm:p-6"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#73777d]">
                          {booking.flight.airline}
                        </span>

                        <span className="text-[10px] text-[#a5a29d]">·</span>

                        <span className="text-[10px] text-[#73777d]">
                          {booking.flight.flightNumber}
                        </span>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
                            isCancelled
                              ? "bg-[#f8e9e6] text-[#ad4940]"
                              : "bg-[#e2eee5] text-[#34805a]"
                          }`}
                        >
                          {isCancelled ? "Cancelled" : "Confirmed"}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h2 className="font-serif text-[clamp(1.5rem,3vw,2rem)] leading-tight tracking-[-0.035em]">
                          {departureCity}
                        </h2>

                        <span className="text-[20px] text-[#8b8d91]">→</span>

                        <h2 className="font-serif text-[clamp(1.5rem,3vw,2rem)] leading-tight tracking-[-0.035em]">
                          {arrivalCity}
                        </h2>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[12px] text-[#73777d]">
                        <span>{formatDate(booking.departureDate)}</span>
                        <span>
                          {booking.passengerCount}{" "}
                          {booking.passengerCount === 1
                            ? "passenger"
                            : "passengers"}
                        </span>
                        <span>{booking.cabin}</span>
                      </div>

                      <p className="mt-2 text-[11px] text-[#73777d]">
                        Booking reference:{" "}
                        <span className="font-medium tracking-[0.08em] text-[#191b20]">
                          {booking.reference}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 border-t border-[#e8e3dc] pt-4 sm:min-w-[190px] sm:flex-col sm:items-end sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                      <div className="sm:text-right">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[#73777d]">
                          Total paid
                        </p>
                        <p className="mt-1 font-serif text-[25px] leading-none tracking-[-0.035em]">
                          {formatPrice(booking.total)}
                        </p>
                      </div>

                      <Link
                        href={`/trips/${booking.reference}`}
                        className="inline-flex h-[42px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#19345e] px-5 text-[12px] font-medium text-white transition hover:bg-[#244675]"
                      >
                        View booking
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        ) : (
          /* Empty state */
          <section className="flex min-h-[370px] items-center justify-center rounded-[28px] border border-dashed border-[#e3ddd3] px-5 py-12 sm:min-h-[400px] sm:rounded-[32px] sm:px-8">
            <div className="flex max-w-[500px] flex-col items-center text-center">
              <Luggage
                size={38}
                strokeWidth={1.8}
                className="mb-6 text-[#69717c]"
              />

              <h2 className="font-serif text-[clamp(1.65rem,2.8vw,2.1rem)] leading-[1.15] tracking-[-0.025em]">
                {isUpcoming ? "No trips planned yet" : "No previous trips"}
              </h2>

              <p className="mt-3 max-w-[460px] text-[13px] leading-[1.65] text-[#697587]">
                {isUpcoming
                  ? "Your next adventure is a search away. Confirmed bookings will appear here."
                  : "Your completed and cancelled trips will appear here."}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/flights"
                  className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#19345e] px-5 text-[12px] font-medium text-white transition hover:bg-[#244878]"
                >
                  Find flights
                </Link>

                <Link
                  href="/explore"
                  className="inline-flex h-[42px] items-center justify-center rounded-full border border-[#ded7cd] px-5 text-[12px] font-medium text-[#191b20] transition hover:bg-white"
                >
                  Get inspired
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
