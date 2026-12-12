"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, CheckCircle2 } from "lucide-react";
import type { Flight } from "../../../flightData";

type ConfirmationPageClientProps = {
  flight: Flight;
  from: string;
  to: string;
  departureDate: string;
  passengerCount: number;
  cabin: string;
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

type BookingConfirmation = {
  reference: string;
  confirmedAt: string;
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

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return `${hours}h ${remainingMinutes.toString().padStart(2, "0")}m`;
}

function formatPrice(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

export default function ConfirmationPageClient({
  flight,
  from,
  to,
  departureDate,
  cabin,
  total,
}: ConfirmationPageClientProps) {
  const router = useRouter();

  const [passenger, setPassenger] = useState<PassengerDetails | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const passengerKey = `voyage-booking-${flight.id}`;
    const confirmationKey = `voyage-confirmation-${flight.id}`;

    try {
      const savedPassenger = sessionStorage.getItem(passengerKey);
      const savedConfirmation = sessionStorage.getItem(confirmationKey);

      if (savedPassenger && savedConfirmation) {
        setPassenger(JSON.parse(savedPassenger) as PassengerDetails);
        setConfirmation(JSON.parse(savedConfirmation) as BookingConfirmation);

        const toastKey = `voyage-toast-shown-${flight.id}`;

        if (!sessionStorage.getItem(toastKey)) {
          setShowToast(true);
          sessionStorage.setItem(toastKey, "true");
        }
      }
    } catch {
      setPassenger(null);
      setConfirmation(null);
    }

    setIsLoading(false);
  }, [flight.id]);

  useEffect(() => {
    if (!showToast) return;

    const timeout = window.setTimeout(() => {
      setShowToast(false);
    }, 4500);

    return () => window.clearTimeout(timeout);
  }, [showToast]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#fbf9f5] px-5 pb-20 pt-28 text-[#191b20] sm:px-8 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-[1240px] animate-pulse">
          <div className="mx-auto mb-8 h-10 w-full max-w-64 rounded bg-[#e9e3da]" />
          <div className="mx-auto h-56 max-w-[650px] rounded-[24px] bg-[#e9e3da]" />
          <div className="mx-auto mt-10 h-60 max-w-[1000px] rounded-[24px] bg-[#e9e3da]" />
        </div>
      </main>
    );
  }

  if (!passenger || !confirmation) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fbf9f5] px-5 pt-24 text-[#191b20]">
        <div className="max-w-md text-center">
          <h1 className="font-serif text-[clamp(1.8rem,3vw,2.4rem)] leading-tight tracking-[-0.035em]">
            Confirmation not found
          </h1>

          <p className="mt-3 text-[13px] leading-relaxed text-[#73777d]">
            We couldn't find a completed booking for this flight. Please return
            to the review step to confirm your booking.
          </p>

          <button
            type="button"
            onClick={() => router.push(`/flights/${flight.id}/booking/review`)}
            className="mt-6 inline-flex h-[48px] items-center justify-center rounded-full bg-[#19345e] px-7 text-[13px] font-medium text-white transition hover:bg-[#244675]"
          >
            Return to review
          </button>
        </div>
      </main>
    );
  }

  const destination = airportCities[to] || to;
  const fullName = `${passenger.firstName} ${passenger.lastName}`.trim();

  return (
    <main className="relative min-h-screen bg-[#fbf9f5] px-5 pb-16 pt-28 text-[#191b20] sm:px-8 lg:px-10 lg:pb-20 lg:pt-32">
      {/* Success toast */}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed left-1/2 top-5 z-[100] w-[calc(100%-32px)] max-w-[520px] -translate-x-1/2 transition-all duration-500 ${
          showToast ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 rounded-xl border border-[#e8e6e1] bg-white px-5 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.10)] sm:px-6">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#191b20] text-white">
            <Check size={16} strokeWidth={2.5} />
          </span>

          <div className="min-w-0">
            <p className="text-[13px] font-medium text-[#191b20]">
              Booking confirmed
            </p>
            <p className="mt-0.5 text-[12px] text-[#73777d]">
              Reference {confirmation.reference}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1240px]">
        {/* Booking progress */}
        <div className="mb-10 flex items-center justify-center">
          <div className="flex w-full max-w-[900px] items-center">
            {/* Passenger completed */}
            <div className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#19345e] text-white">
                <Check size={17} strokeWidth={2.5} />
              </span>
              <span className="text-[13px] font-medium text-[#191b20]">
                Passenger
              </span>
            </div>

            <div className="mx-3 h-px flex-1 bg-[#19345e] sm:mx-5" />

            {/* Review completed */}
            <div className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#19345e] text-white">
                <Check size={17} strokeWidth={2.5} />
              </span>
              <span className="text-[13px] font-medium text-[#191b20]">
                Review
              </span>
            </div>

            <div className="mx-3 h-px flex-1 bg-[#19345e] sm:mx-5" />

            {/* Confirmation active */}
            <div className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#19345e] text-[14px] text-[#19345e]">
                3
              </span>
              <span className="text-[13px] font-medium text-[#191b20]">
                Confirmation
              </span>
            </div>
          </div>
        </div>

        {/* Success heading */}
        <section className="mx-auto max-w-[760px] text-center">
          <CheckCircle2
            className="mx-auto h-[58px] w-[58px] text-[#278653] sm:h-[64px] sm:w-[64px]"
            strokeWidth={1.8}
          />

          <h1 className="mt-5 font-serif text-[clamp(1.9rem,3.5vw,2.8rem)] leading-[1.1] tracking-[-0.04em]">
            You're going to {destination}.
          </h1>

          <p className="mt-3 text-[13px] leading-relaxed text-[#73777d] sm:text-[14px]">
            Your booking confirmation is ready for {passenger.email}.
          </p>

          {/* Booking reference */}
          <div className="mx-auto mt-8 inline-flex min-w-[250px] flex-col items-center rounded-[24px] border border-dashed border-[#19345e] px-8 py-5 sm:min-w-[360px] sm:px-10">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#73777d]">
              Booking reference
            </p>

            <p className="mt-2 font-serif text-[30px] tracking-[0.16em] sm:text-[36px]">
              {confirmation.reference}
            </p>
          </div>
        </section>

        {/* Confirmed flight details */}
        <section
          id="booking-details"
          className="mx-auto mt-10 max-w-[1000px] rounded-[24px] border border-[#e2ddd5] bg-white/70 px-5 py-6 sm:px-7 sm:py-7"
        >
          {/* Flight route */}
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
                  {from}
                </p>
              </div>
            </div>

            {/* Duration and route */}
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
                {to}
              </p>
            </div>
          </div>

          {/* Flight metadata */}
          <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-5 border-t border-[#dedbd4] pt-5 sm:grid-cols-4 sm:gap-6">
            <div>
              <p className="text-[11px] text-[#73777d] sm:text-[12px]">
                Passenger
              </p>
              <p className="mt-1 text-[13px] font-medium sm:text-[14px]">
                {fullName}
              </p>
            </div>

            <div>
              <p className="text-[11px] text-[#73777d] sm:text-[12px]">Date</p>
              <p className="mt-1 text-[13px] font-medium sm:text-[14px]">
                {formatDate(departureDate)}
              </p>
            </div>

            <div>
              <p className="text-[11px] text-[#73777d] sm:text-[12px]">Cabin</p>
              <p className="mt-1 text-[13px] font-medium sm:text-[14px]">
                {cabin}
              </p>
            </div>

            <div>
              <p className="text-[11px] text-[#73777d] sm:text-[12px]">
                Total paid
              </p>
              <p className="mt-1 text-[13px] font-medium sm:text-[14px]">
                {formatPrice(total)}
              </p>
            </div>
          </div>
        </section>

        {/* Final actions */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={`/trips/${confirmation.reference}`}
            className="flex h-[48px] w-full items-center justify-center rounded-full bg-[#19345e] px-8 text-[13px] font-medium text-white transition hover:bg-[#244675] sm:w-auto sm:min-w-[190px]"
          >
            View booking
          </Link>

          <Link
            href="/trips"
            className="flex h-[48px] w-full items-center justify-center rounded-full border border-[#dedbd4] bg-transparent px-8 text-[13px] font-medium text-[#191b20] transition hover:bg-white sm:w-auto sm:min-w-[200px]"
          >
            Go to My Trips
          </Link>
        </div>
      </div>
    </main>
  );
}
