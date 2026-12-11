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
  passengerCount,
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
      <main className="min-h-screen bg-[#fbf9f5] px-5 pb-20 pt-28 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1100px] animate-pulse">
          <div className="mx-auto mb-10 h-12 w-64 rounded bg-[#e9e3da]" />
          <div className="mx-auto h-64 max-w-[650px] rounded-[26px] bg-[#e9e3da]" />
          <div className="mx-auto mt-12 h-64 max-w-[1000px] rounded-[26px] bg-[#e9e3da]" />
        </div>
      </main>
    );
  }

  if (!passenger || !confirmation) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fbf9f5] px-5 pt-24 text-[#191b20]">
        <div className="max-w-md text-center">
          <h1 className="font-serif text-3xl">Confirmation not found</h1>

          <p className="mt-3 text-sm leading-relaxed text-[#73777d]">
            We couldn't find a completed booking for this flight. Please return
            to the review step to confirm your booking.
          </p>

          <button
            type="button"
            onClick={() => router.push(`/flights/${flight.id}/booking/review`)}
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#19345e] px-7 text-sm font-medium text-white transition hover:bg-[#244675]"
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
    <main className="relative min-h-screen bg-[#fbf9f5] px-5 pb-20 pt-28 text-[#191b20] sm:px-8 lg:px-10 lg:pt-32">
      {/* Temporary success toast */}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed left-1/2 top-5 z-[100] w-[calc(100%-32px)] max-w-[520px] -translate-x-1/2 transition-all duration-500 ${
          showToast ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0"
        }`}
      >
        <div className="flex items-center gap-4 rounded-xl border border-[#e8e6e1] bg-white px-5 py-4 shadow-[0_8px_30px_rgba(0,0,0,0.10)] sm:px-6">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#191b20] text-white">
            <Check size={17} strokeWidth={2.5} />
          </span>

          <div className="min-w-0">
            <p className="text-[15px] font-medium text-[#191b20]">
              Booking confirmed
            </p>
            <p className="mt-0.5 text-[14px] text-[#73777d]">
              Reference {confirmation.reference}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1100px]">
        {/* Booking progress */}
        <div className="mb-16 flex items-center justify-center">
          <div className="flex w-full max-w-[900px] items-center">
            {/* Passenger completed */}
            <div className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#19345e] text-white sm:h-12 sm:w-12">
                <Check size={22} strokeWidth={2} />
              </span>
              <span className="text-[12px] font-medium sm:text-[18px]">
                Passenger
              </span>
            </div>

            <div className="mx-3 h-px flex-1 bg-[#19345e] sm:mx-5" />

            {/* Review completed */}
            <div className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#19345e] text-white sm:h-12 sm:w-12">
                <Check size={22} strokeWidth={2} />
              </span>
              <span className="text-[12px] font-medium sm:text-[18px]">
                Review
              </span>
            </div>

            <div className="mx-3 h-px flex-1 bg-[#19345e] sm:mx-5" />

            {/* Confirmation active */}
            <div className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#19345e] text-[15px] text-[#19345e] sm:h-12 sm:w-12 sm:text-[18px]">
                3
              </span>
              <span className="text-[12px] font-medium sm:text-[18px]">
                Confirmation
              </span>
            </div>
          </div>
        </div>

        {/* Success heading */}
        <section className="mx-auto max-w-[850px] text-center">
          <CheckCircle2
            className="mx-auto h-[66px] w-[66px] text-[#278653] sm:h-[76px] sm:w-[76px]"
            strokeWidth={2}
          />

          <h1 className="mt-7 font-serif text-[clamp(2.7rem,5.5vw,4.5rem)] leading-[1.08] tracking-[-0.045em]">
            You're going to {destination}.
          </h1>

          <p className="mt-4 text-[15px] leading-relaxed text-[#73777d] sm:text-[18px]">
            Your booking confirmation is ready for {passenger.email}.
          </p>

          {/* Booking reference */}
          <div className="mx-auto mt-12 inline-flex min-w-[280px] flex-col items-center rounded-[27px] border-2 border-dashed border-[#19345e] px-9 py-5 sm:min-w-[480px] sm:px-12 sm:py-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#73777d] sm:text-[14px]">
              Booking reference
            </p>

            <p className="mt-1 font-serif text-[34px] tracking-[0.19em] sm:text-[48px] sm:tracking-[0.22em]">
              {confirmation.reference}
            </p>
          </div>
        </section>

        {/* Confirmed flight details */}
        <section
          id="booking-details"
          className="mx-auto mt-14 max-w-[1000px] rounded-[32px] border border-[#e2ddd5] bg-white/60 px-6 py-7 sm:px-9 sm:py-9"
        >
          {/* Flight route */}
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 sm:gap-6">
            {/* Departure */}
            <div className="flex items-center gap-3 sm:gap-6">
              <div
                className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full text-[15px] font-semibold text-white sm:h-[60px] sm:w-[60px]"
                style={{ backgroundColor: flight.logoColor }}
              >
                {flight.code}
              </div>

              <div>
                <p className="text-[24px] font-medium leading-none tracking-[-0.04em] sm:text-[30px]">
                  {flight.departure}
                </p>
                <p className="mt-2 text-[13px] text-[#73777d] sm:text-[15px]">
                  {from}
                </p>
              </div>
            </div>

            {/* Duration and route */}
            <div className="min-w-0 px-1">
              <p className="mb-2 text-center text-[12px] text-[#73777d] sm:text-[14px]">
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

              <p className="mt-2 text-center text-[11px] text-[#73777d] sm:text-[14px]">
                {flight.stops === 0
                  ? "Direct flight"
                  : `${flight.stops} ${flight.stops === 1 ? "stop" : "stops"}${flight.stopCode ? ` · ${flight.stopCode}` : ""}`}
              </p>
            </div>

            {/* Arrival */}
            <div className="text-right">
              <p className="text-[24px] font-medium leading-none tracking-[-0.04em] sm:text-[30px]">
                {flight.arrival}
                {flight.nextDay && (
                  <sup className="ml-1 text-[11px] font-normal">+1</sup>
                )}
              </p>

              <p className="mt-2 text-[13px] text-[#73777d] sm:text-[15px]">
                {to}
              </p>
            </div>
          </div>

          {/* Flight metadata */}
          <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-5 border-t border-[#dedbd4] pt-6 sm:grid-cols-4 sm:gap-6">
            <div>
              <p className="text-[13px] text-[#73777d] sm:text-[15px]">
                Passenger
              </p>
              <p className="mt-1 text-[14px] font-medium sm:text-[17px]">
                {fullName}
              </p>
            </div>

            <div>
              <p className="text-[13px] text-[#73777d] sm:text-[15px]">Date</p>
              <p className="mt-1 text-[14px] font-medium sm:text-[17px]">
                {formatDate(departureDate)}
              </p>
            </div>

            <div>
              <p className="text-[13px] text-[#73777d] sm:text-[15px]">Cabin</p>
              <p className="mt-1 text-[14px] font-medium sm:text-[17px]">
                {cabin}
              </p>
            </div>

            <div>
              <p className="text-[13px] text-[#73777d] sm:text-[15px]">
                Total paid
              </p>
              <p className="mt-1 text-[14px] font-medium sm:text-[17px]">
                {formatPrice(total)}
              </p>
            </div>
          </div>
        </section>

        {/* Final actions */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="#booking-details"
            className="flex h-[58px] w-full items-center justify-center rounded-full bg-[#19345e] px-10 text-[15px] font-medium text-white shadow-sm transition hover:bg-[#244675] sm:w-auto sm:min-w-[230px]"
          >
            View booking
          </Link>

          <Link
            href="/trips"
            className="flex h-[58px] w-full items-center justify-center rounded-full border border-[#dedbd4] bg-transparent px-10 text-[15px] font-medium text-[#191b20] shadow-sm transition hover:bg-white sm:w-auto sm:min-w-[245px]"
          >
            Go to My Trips
          </Link>
        </div>
      </div>
    </main>
  );
}
