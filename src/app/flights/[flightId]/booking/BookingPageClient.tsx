"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { Flight } from "../../flightData";

type BookingPageClientProps = {
  flight: Flight;
  from: string;
  to: string;
  departureDate: string;
  passengerCount: number;
  cabin: string;
  total: number;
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

export default function BookingPageClient({
  flight,
  from,
  to,
  departureDate,
  passengerCount,
  cabin,
  total,
}: BookingPageClientProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  const inputClassName =
    "mt-2 h-[52px] w-full rounded-full border border-[#dedbd4] bg-transparent px-5 text-[14px] text-[#191b20] outline-none transition placeholder:text-[#999a9b] focus:border-[#19345e] focus:ring-2 focus:ring-[#19345e]/10";

  const labelClassName =
    "block text-[12px] font-medium uppercase tracking-[0.04em] text-[#62666c]";

  return (
    <main className="min-h-screen bg-[#fbf9f5] px-5 pb-20 pt-28 text-[#191b20] sm:px-8 lg:px-10 lg:pt-32">
      <div className="mx-auto max-w-[1240px]">
        {/* Booking progress */}
        <div className="mb-10 flex items-center justify-center">
          <div className="flex w-full max-w-[1040px] items-center">
            <div className="flex shrink-0 items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#19345e] text-[17px] text-[#19345e]">
                1
              </span>
              <span className="text-[14px] font-medium text-[#191b20] sm:text-[16px]">
                Passenger
              </span>
            </div>

            <div className="mx-4 h-px flex-1 bg-[#dedbd4] sm:mx-6" />

            <div className="flex shrink-0 items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e1ded8] text-[17px] text-[#777b80]">
                2
              </span>
              <span className="text-[14px] text-[#777b80] sm:text-[16px]">
                Review
              </span>
            </div>

            <div className="mx-4 h-px flex-1 bg-[#dedbd4] sm:mx-6" />

            <div className="flex shrink-0 items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e1ded8] text-[17px] text-[#777b80]">
                3
              </span>
              <span className="text-[14px] text-[#777b80] sm:text-[16px]">
                Confirmation
              </span>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.6fr)_minmax(320px,1fr)]">
          {/* Passenger form */}
          <section className="rounded-[26px] border border-[#e2ddd5] bg-white/70 p-6 sm:p-8 lg:p-10">
            <header className="mb-8">
              <h1 className="font-serif text-[clamp(2rem,3.5vw,2.8rem)] leading-tight tracking-[-0.035em]">
                Lead passenger
              </h1>
              <p className="mt-2 text-[14px] text-[#73777d] sm:text-[15px]">
                Enter details exactly as shown on your passport.
              </p>
            </header>

            <form onSubmit={handleSubmit}>
              <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
                {/* First name */}
                <div>
                  <label htmlFor="firstName" className={labelClassName}>
                    First name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    className={inputClassName}
                  />
                </div>

                {/* Last name */}
                <div>
                  <label htmlFor="lastName" className={labelClassName}>
                    Last name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    className={inputClassName}
                  />
                </div>

                {/* Date of birth */}
                <div>
                  <label htmlFor="dateOfBirth" className={labelClassName}>
                    Date of birth
                  </label>
                  <input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    required
                    className={inputClassName}
                  />
                </div>

                {/* Gender */}
                <div>
                  <label htmlFor="gender" className={labelClassName}>
                    Gender
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    required
                    defaultValue=""
                    className={`${inputClassName} appearance-none`}
                  >
                    <option value="" disabled>
                      Select...
                    </option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className={labelClassName}>
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className={inputClassName}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className={labelClassName}>
                    Phone number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+1 555 000 0000"
                    className={inputClassName}
                  />
                </div>
              </div>

              <div className="mt-9">
                <button
                  type="submit"
                  className="flex h-[54px] w-full items-center justify-center rounded-full bg-[#19345e] px-8 text-[14px] font-medium text-white transition hover:bg-[#244675] sm:w-auto sm:min-w-[230px]"
                >
                  Continue to review
                </button>

                {submitted && (
                  <p role="status" className="mt-4 text-[13px] text-[#287052]">
                    Passenger details are valid. We'll connect the review step
                    next.
                  </p>
                )}
              </div>
            </form>
          </section>

          {/* Flight summary */}
          <aside className="lg:sticky lg:top-28">
            <section className="rounded-[26px] bg-[#f1eadd] p-7 sm:p-8">
              <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#69717c]">
                Your flight
              </p>

              <div className="flex items-center gap-3">
                <h2 className="font-serif text-[clamp(1.65rem,2.5vw,2.15rem)] leading-tight tracking-[-0.035em]">
                  {airportCities[from] || from}
                  <span className="mx-2 text-[#69717c]">→</span>
                  {airportCities[to] || to}
                </h2>
              </div>

              <p className="mt-2 text-[14px] leading-relaxed text-[#69717c]">
                {formatDate(departureDate)} · {flight.airline}{" "}
                {flight.flightNumber}
              </p>

              <p className="mt-2 text-[14px] text-[#69717c]">
                {cabin} · {passengerCount}{" "}
                {passengerCount === 1 ? "traveller" : "travellers"}
              </p>

              <div className="my-7 border-t border-[#ded5c8]" />

              <div className="flex items-center justify-between gap-4">
                <span className="text-[16px] font-medium">Total</span>
                <span className="font-serif text-[34px] tracking-[-0.04em]">
                  ${total.toLocaleString("en-US")}
                </span>
              </div>
            </section>

            <p className="mt-4 px-2 text-[11px] leading-relaxed text-[#8a8d91]">
              Prices shown are demonstration values and are not live airline
              offers.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
