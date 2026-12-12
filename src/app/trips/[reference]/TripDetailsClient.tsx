"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  cancelBooking,
  getBookingByReference,
  removeBooking,
  type VoyageBooking,
} from "@/src/lib/bookings";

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

function formatBookedDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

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

function formatPrice(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

type TripDetailsClientProps = {
  reference: string;
};

export default function TripDetailsClient({
  reference,
}: TripDetailsClientProps) {
  const router = useRouter();

  const [booking, setBooking] = useState<VoyageBooking | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setBooking(getBookingByReference(reference));
    setIsLoading(false);
  }, [reference]);

  function handleCancelBooking() {
    const updatedBooking = cancelBooking(reference);

    if (updatedBooking) {
      setBooking(updatedBooking);
    }
  }

  function handleRemoveBooking() {
    removeBooking(reference);
    router.push("/trips");
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#fbf9f5] px-5 pb-20 pt-28 text-[#191b20] sm:px-8 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-[1240px] animate-pulse">
          <div className="mb-7 h-10 w-72 rounded bg-[#e9e3da]" />
          <div className="h-48 rounded-[24px] bg-[#e9e3da]" />
          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            <div className="h-44 rounded-[24px] bg-[#e9e3da]" />
            <div className="h-44 rounded-[24px] bg-[#e9e3da]" />
            <div className="h-44 rounded-[24px] bg-[#e9e3da]" />
          </div>
        </div>
      </main>
    );
  }

  if (!booking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fbf9f5] px-5 pt-24 text-[#191b20]">
        <div className="max-w-md text-center">
          <h1 className="font-serif text-[clamp(1.8rem,3vw,2.4rem)] leading-tight tracking-[-0.035em]">
            Booking not found
          </h1>

          <p className="mt-3 text-[13px] leading-relaxed text-[#73777d]">
            We couldn't find a booking with this reference. It may have been
            removed from your trips.
          </p>

          <Link
            href="/trips"
            className="mt-6 inline-flex h-[46px] items-center justify-center rounded-full bg-[#19345e] px-6 text-[13px] font-medium text-white transition hover:bg-[#244675]"
          >
            Return to My Trips
          </Link>
        </div>
      </main>
    );
  }

  const { flight, passenger } = booking;

  const departureCity = airportCities[booking.from] || booking.from;
  const arrivalCity = airportCities[booking.to] || booking.to;

  const fullName = `${passenger.firstName} ${passenger.lastName}`.trim();

  const isCancelled = booking.status === "cancelled";

  return (
    <main className="min-h-screen bg-[#fbf9f5] px-5 pb-16 pt-28 text-[#191b20] sm:px-8 lg:px-10 lg:pb-20 lg:pt-32">
      <div className="mx-auto max-w-[1240px]">
        {/* Header */}
        <header className="mb-8">
          <Link
            href="/trips"
            className="mb-6 inline-flex items-center gap-2 text-[12px] font-medium text-[#73777d] transition hover:text-[#19345e]"
          >
            <ArrowLeft size={15} />
            My Trips
          </Link>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#62666c]">
                Booking {booking.reference}
              </p>

              <h1 className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.05] tracking-[-0.045em]">
                {departureCity} <span className="text-[#73777d]">→</span>{" "}
                {arrivalCity}
              </h1>
            </div>

            <span
              className={`inline-flex w-fit items-center rounded-full px-5 py-2.5 text-[12px] font-medium ${
                isCancelled
                  ? "bg-[#f8e9e6] text-[#ad4940]"
                  : "bg-[#e2eee5] text-[#34805a]"
              }`}
            >
              {isCancelled ? "Cancelled" : "Confirmed"}
            </span>
          </div>
        </header>

        {/* Flight itinerary */}
        <section className="rounded-[24px] border border-[#e2ddd5] bg-white/70 px-5 py-6 sm:px-7 sm:py-7">
          <p className="mb-6 text-[12px] text-[#73777d]">
            {formatDate(booking.departureDate)} · {flight.airline}{" "}
            {flight.flightNumber} · {booking.cabin}
          </p>

          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 sm:gap-6">
            {/* Departure */}
            <div className="flex items-center gap-3 sm:gap-4">
              <div
                className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full text-[13px] font-semibold text-white sm:h-[52px] sm:w-[52px]"
                style={{ backgroundColor: flight.logoColor }}
              >
                {flight.code}
              </div>

              <div>
                <p className="text-[23px] font-medium leading-none tracking-[-0.04em] sm:text-[28px]">
                  {flight.departure}
                </p>

                <p className="mt-2 text-[12px] text-[#73777d] sm:text-[13px]">
                  {booking.from}
                </p>
              </div>
            </div>

            {/* Duration */}
            <div className="min-w-0 px-1">
              <p className="mb-2 text-center text-[11px] text-[#73777d] sm:text-[12px]">
                {formatDuration(flight.duration)}
              </p>

              <div className="relative h-px bg-[#dedbd4]">
                {flight.stops > 0 && (
                  <>
                    <span className="absolute left-[35%] top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#dedbd4] bg-[#fbf9f5]" />

                    {flight.stops > 1 && (
                      <span className="absolute left-[65%] top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#dedbd4] bg-[#fbf9f5]" />
                    )}
                  </>
                )}
              </div>

              <p className="mt-2 text-center text-[10px] text-[#73777d] sm:text-[12px]">
                {flight.stops === 0
                  ? "Direct flight"
                  : `${flight.stops} ${
                      flight.stops === 1 ? "stop" : "stops"
                    }${flight.stopCode ? ` · ${flight.stopCode}` : ""}`}
              </p>
            </div>

            {/* Arrival */}
            <div className="text-right">
              <p className="text-[23px] font-medium leading-none tracking-[-0.04em] sm:text-[28px]">
                {flight.arrival}
                {flight.nextDay && (
                  <sup className="ml-1 text-[11px] font-normal">+1</sup>
                )}
              </p>

              <p className="mt-2 text-[12px] text-[#73777d] sm:text-[13px]">
                {booking.to}
              </p>
            </div>
          </div>
        </section>

        {/* Booking information */}
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Passenger */}
          <section className="min-h-[170px] rounded-[24px] border border-[#e2ddd5] bg-white/70 p-6">
            <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#62666c]">
              Passenger
            </p>

            <h2 className="text-[17px] font-medium tracking-[-0.02em]">
              {fullName}
            </h2>

            <div className="mt-1 space-y-1 text-[13px] leading-relaxed text-[#73777d]">
              <p className="break-all">{passenger.email}</p>
              {passenger.phone && <p>{passenger.phone}</p>}
            </div>
          </section>

          {/* Baggage */}
          <section className="min-h-[170px] rounded-[24px] border border-[#e2ddd5] bg-white/70 p-6">
            <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#62666c]">
              Baggage
            </p>

            <div className="space-y-1 text-[14px]">
              <p>Cabin baggage · 8 kg</p>
              <p>Checked baggage · 23 kg</p>
            </div>

            <p className="mt-3 text-[10px] text-[#8b8d91]">
              Demonstration allowance
            </p>
          </section>

          {/* Total paid */}
          <section className="min-h-[170px] rounded-[24px] border border-[#e2ddd5] bg-white/70 p-6">
            <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#62666c]">
              Total paid
            </p>

            <p className="font-serif text-[34px] leading-none tracking-[-0.045em]">
              {formatPrice(booking.total)}
            </p>

            <p className="mt-2 text-[12px] text-[#73777d]">
              Booked {formatBookedDate(booking.confirmedAt)}
            </p>
          </section>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          {!isCancelled && (
            <button
              type="button"
              onClick={handleCancelBooking}
              className="inline-flex h-[46px] items-center justify-center rounded-full border border-[#dedbd4] px-6 text-[13px] font-medium shadow-sm transition hover:bg-white"
            >
              Cancel booking
            </button>
          )}

          <button
            type="button"
            onClick={handleRemoveBooking}
            className="text-[13px] font-medium text-[#b6443e] transition hover:text-[#8f2e29]"
          >
            Remove booking
          </button>
        </div>
      </div>
    </main>
  );
}
