"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import type { Flight } from "../../../flightData";
import { saveBooking } from "@/src/lib/bookings";

type ReviewPageClientProps = {
  flight: Flight;
  from: string;
  to: string;
  departureDate: string;
  passengerCount: number;
  cabin: string;
  baseFare: number;
  taxesAndFees: number;
  serviceFee: number;
  total: number;
};

type PassengerDetails = {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  phone: string;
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

function formatBirthDate(value: string) {
  if (!value) return "";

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

function formatPrice(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

export default function ReviewPageClient({
  flight,
  from,
  to,
  departureDate,
  passengerCount,
  cabin,
  baseFare,
  taxesAndFees,
  serviceFee,
  total,
}: ReviewPageClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [passenger, setPassenger] = useState<PassengerDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedPassenger = sessionStorage.getItem(
      `voyage-booking-${flight.id}`,
    );

    if (savedPassenger) {
      try {
        setPassenger(JSON.parse(savedPassenger) as PassengerDetails);
      } catch {
        setPassenger(null);
      }
    }

    setIsLoading(false);
  }, [flight.id]);

  const query = searchParams.toString();
  const bookingUrl = `/flights/${flight.id}/booking${query ? `?${query}` : ""}`;

  function handleConfirmBooking() {
    if (!passenger) return;

    const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const randomValues = new Uint8Array(8);

    crypto.getRandomValues(randomValues);

    const reference = Array.from(
      randomValues,
      (value) => characters[value % characters.length],
    ).join("");

    const confirmedAt = new Date().toISOString();

    const confirmation = {
      reference,
      confirmedAt,
    };

    // Save the complete booking permanently in the browser.
    saveBooking({
      reference,
      confirmedAt,
      flight,
      from,
      to,
      departureDate,
      passengerCount,
      cabin,
      passenger,
      baseFare,
      taxesAndFees,
      serviceFee,
      total,
      status: "upcoming",
    });

    // Keep these session values for the existing confirmation page.
    sessionStorage.setItem(
      `voyage-booking-${flight.id}`,
      JSON.stringify(passenger),
    );

    sessionStorage.setItem(
      `voyage-confirmation-${flight.id}`,
      JSON.stringify(confirmation),
    );

    // Preserve the search parameters and add the booking reference.
    const params = new URLSearchParams(query);
    params.set("reference", reference);

    router.push(
      `/flights/${flight.id}/booking/confirmation?${params.toString()}`,
    );
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#fbf9f5] px-5 pb-20 pt-28 text-[#191b20] sm:px-8 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-[1240px] animate-pulse">
          <div className="mb-8 h-12 w-80 rounded bg-[#e9e3da]" />
          <div className="h-60 rounded-[26px] bg-[#e9e3da]" />
          <div className="mt-7 grid gap-6 lg:grid-cols-2">
            <div className="h-64 rounded-[26px] bg-[#e9e3da]" />
            <div className="h-64 rounded-[26px] bg-[#e9e3da]" />
          </div>
        </div>
      </main>
    );
  }

  if (!passenger) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fbf9f5] px-5 pt-24 text-[#191b20]">
        <div className="max-w-md text-center">
          <h1 className="font-serif text-3xl">Passenger details not found</h1>
          <p className="mt-3 text-sm text-[#73777d]">
            Please enter your passenger information before reviewing your trip.
          </p>
          <Link
            href={bookingUrl}
            className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#19345e] px-6 text-sm font-medium text-white transition hover:bg-[#244675]"
          >
            Return to passenger details
          </Link>
        </div>
      </main>
    );
  }

  const departureCity = airportCities[from] || from;
  const arrivalCity = airportCities[to] || to;

  const fullName = `${passenger.firstName} ${passenger.lastName}`.trim();
  const gender =
    passenger.gender.charAt(0).toUpperCase() + passenger.gender.slice(1);

  return (
    <main className="min-h-screen bg-[#fbf9f5] px-5 pb-16 pt-28 text-[#191b20] sm:px-8 lg:px-10 lg:pb-20 lg:pt-32">
      <div className="mx-auto max-w-[1240px]">
        {/* Page heading */}
        <header className="mb-8">
          <h1 className="font-serif text-[clamp(2.5rem,4.5vw,3.5rem)] leading-[1.05] tracking-[-0.045em]">
            Review your trip
          </h1>
        </header>

        {/* Flight itinerary */}
        <section className="rounded-[26px] border border-[#e2ddd5] bg-white/70 px-6 py-7 sm:px-8 sm:py-8">
          <p className="mb-7 text-[11px] font-medium uppercase tracking-[0.2em] text-[#62666c]">
            Itinerary · {formatDate(departureDate)}
          </p>

          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 sm:gap-6">
            {/* Departure */}
            <div className="flex items-center gap-4">
              <div
                className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full text-[15px] font-semibold text-white"
                style={{ backgroundColor: flight.logoColor }}
              >
                {flight.code}
              </div>

              <div>
                <p className="text-[25px] font-medium leading-none tracking-[-0.04em] sm:text-[29px]">
                  {flight.departure}
                </p>
                <p className="mt-2 text-[13px] text-[#73777d]">{from}</p>
              </div>
            </div>

            {/* Route timeline */}
            <div className="min-w-0 px-1">
              <p className="mb-2 text-center text-[12px] text-[#73777d]">
                {formatDuration(flight.duration)}
              </p>

              <div className="relative flex h-px items-center bg-[#dedbd4]">
                {flight.stops > 0 && (
                  <>
                    <span className="absolute left-[35%] h-3 w-3 -translate-x-1/2 rounded-full border border-[#dedbd4] bg-[#fbf9f5]" />
                    {flight.stops > 1 && (
                      <span className="absolute left-[65%] h-3 w-3 -translate-x-1/2 rounded-full border border-[#dedbd4] bg-[#fbf9f5]" />
                    )}
                  </>
                )}
              </div>

              <p className="mt-3 text-center text-[12px] text-[#73777d]">
                {flight.stops === 0
                  ? "Direct flight"
                  : `${flight.stops} ${flight.stops === 1 ? "stop" : "stops"}${flight.stopCode ? ` · ${flight.stopCode}` : ""}`}
              </p>
            </div>

            {/* Arrival */}
            <div className="text-right">
              <p className="text-[25px] font-medium leading-none tracking-[-0.04em] sm:text-[29px]">
                {flight.arrival}
                {flight.nextDay && (
                  <sup className="ml-1 text-[12px] font-normal">+1</sup>
                )}
              </p>
              <p className="mt-2 text-[13px] text-[#73777d]">{to}</p>
            </div>
          </div>

          <p className="mt-7 text-[14px] text-[#73777d]">
            {flight.airline} · {flight.flightNumber} · {cabin}
          </p>
        </section>

        {/* Passenger and price cards */}
        <div className="mt-7 grid items-stretch gap-6 lg:grid-cols-2">
          {/* Passenger details */}
          <section className="min-h-[260px] rounded-[26px] border border-[#e2ddd5] bg-white/70 p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#62666c]">
                Passenger
              </p>

              <Link
                href={bookingUrl}
                className="text-[14px] font-medium text-[#19345e] transition hover:text-[#42618b]"
              >
                Edit
              </Link>
            </div>

            <h2 className="text-[23px] font-medium leading-tight tracking-[-0.035em]">
              {fullName}
            </h2>

            <p className="mt-1 text-[15px] text-[#73777d]">
              {gender} · Born {formatBirthDate(passenger.dateOfBirth)}
            </p>

            <div className="mt-4 space-y-1 text-[15px] leading-relaxed">
              <p className="break-all">{passenger.email}</p>
              {passenger.phone && <p>{passenger.phone}</p>}
            </div>
          </section>

          {/* Price breakdown */}
          <section className="min-h-[260px] rounded-[26px] border border-[#e2ddd5] bg-white/70 p-6 sm:p-8">
            <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.2em] text-[#62666c]">
              Price breakdown
            </p>

            <div className="space-y-4 text-[15px]">
              <div className="flex items-center justify-between gap-4">
                <span>Base fare × {passengerCount}</span>
                <span>{formatPrice(baseFare)}</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span>Taxes &amp; fees</span>
                <span>{formatPrice(taxesAndFees)}</span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span>Service fee</span>
                <span>{formatPrice(serviceFee)}</span>
              </div>
            </div>

            <div className="mt-6 border-t border-[#dedbd4] pt-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[17px] font-medium">Total</span>
                <span className="font-serif text-[36px] leading-none tracking-[-0.045em] sm:text-[40px]">
                  {formatPrice(total)}
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Bottom actions */}
        <div className="mt-8 flex flex-col-reverse items-center justify-between gap-5 sm:flex-row">
          <button
            type="button"
            onClick={() => router.push(bookingUrl)}
            className="flex h-[56px] w-full items-center justify-center rounded-full border border-[#dedbd4] px-9 text-[15px] font-medium shadow-sm transition hover:bg-white sm:w-auto"
          >
            Back
          </button>

          <button
            type="button"
            onClick={handleConfirmBooking}
            className="flex h-[56px] w-full items-center justify-center rounded-full bg-[#19345e] px-9 text-[15px] font-medium text-white transition hover:bg-[#244675] sm:w-auto"
          >
            Confirm booking · {formatPrice(total)}
          </button>
        </div>

        <p className="mt-8 text-center text-[13px] text-[#73777d]">
          This is a simulated booking — no payment is taken.
        </p>
      </div>
    </main>
  );
}
