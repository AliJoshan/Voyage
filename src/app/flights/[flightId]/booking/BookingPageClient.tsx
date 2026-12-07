"use client";

import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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
  const router = useRouter();
  const searchParams = useSearchParams();

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const savedPassenger = sessionStorage.getItem(
      `voyage-booking-${flight.id}`,
    );

    if (!savedPassenger || !formRef.current) return;

    try {
      const passenger = JSON.parse(savedPassenger) as Record<string, string>;

      Object.entries(passenger).forEach(([name, value]) => {
        const field = formRef.current?.elements.namedItem(name);

        if (
          field instanceof HTMLInputElement ||
          field instanceof HTMLSelectElement
        ) {
          field.value = value;
        }
      });
    } catch {
      sessionStorage.removeItem(`voyage-booking-${flight.id}`);
    }
  }, [flight.id]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const passenger = {
      firstName: String(formData.get("firstName") || "").trim(),
      lastName: String(formData.get("lastName") || "").trim(),
      dateOfBirth: String(formData.get("dateOfBirth") || ""),
      gender: String(formData.get("gender") || ""),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
    };

    sessionStorage.setItem(
      `voyage-booking-${flight.id}`,
      JSON.stringify(passenger),
    );

    const query = searchParams.toString();

    router.push(
      `/flights/${flight.id}/booking/review${query ? `?${query}` : ""}`,
    );
  }

  const inputClassName =
    "mt-1.5 h-[46px] w-full rounded-full border border-[#dedbd4] bg-transparent px-4 text-[13px] text-[#191b20] outline-none transition placeholder:text-[#999a9b] focus:border-[#19345e] focus:ring-2 focus:ring-[#19345e]/10";

  const labelClassName =
    "block text-[11px] font-medium uppercase tracking-[0.045em] text-[#62666c]";

  return (
    <main className="min-h-screen bg-[#fbf9f5] px-5 pb-20 pt-28 text-[#191b20] sm:px-8 lg:px-10 lg:pt-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-8 flex items-center justify-center">
          <div className="flex w-full max-w-[900px] items-center">
            <div className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#19345e] text-[14px] text-[#19345e]">
                1
              </span>
              <span className="text-[13px] font-medium text-[#191b20]">
                Passenger
              </span>
            </div>

            <div className="mx-3 h-px flex-1 bg-[#dedbd4] sm:mx-5" />

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e1ded8] text-[14px] text-[#777b80]">
                2
              </span>
              <span className="text-[13px] text-[#777b80]">Review</span>
            </div>

            <div className="mx-3 h-px flex-1 bg-[#dedbd4] sm:mx-5" />

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e1ded8] text-[14px] text-[#777b80]">
                3
              </span>
              <span className="text-[13px] text-[#777b80]">Confirmation</span>
            </div>
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(300px,1fr)]">
          <section className="rounded-[24px] border border-[#e2ddd5] bg-white/70 p-5 sm:p-7 lg:p-8">
            <header className="mb-7">
              <h1 className="font-serif text-[clamp(1.8rem,3vw,2.4rem)] leading-[1.12] tracking-[-0.035em]">
                Lead passenger
              </h1>
              <p className="mt-2 text-[13px] text-[#73777d]">
                Enter details exactly as shown on your passport.
              </p>
            </header>

            <form ref={formRef} onSubmit={handleSubmit}>
              <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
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

              <div className="mt-7">
                <button
                  type="submit"
                  className="flex h-[48px] w-full items-center justify-center rounded-full bg-[#19345e] px-7 text-[13px] font-medium text-white transition hover:bg-[#244675] sm:w-auto sm:min-w-[210px]"
                >
                  Continue to review
                </button>
              </div>
            </form>
          </section>

          <aside className="lg:sticky lg:top-28">
            <section className="rounded-[24px] bg-[#f1eadd] p-6 sm:p-7">
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.19em] text-[#69717c]">
                Your flight
              </p>

              <h2 className="font-serif text-[clamp(1.5rem,2.3vw,1.9rem)] leading-tight tracking-[-0.035em]">
                {airportCities[from] || from}
                <span className="mx-2 text-[#69717c]">→</span>
                {airportCities[to] || to}
              </h2>

              <p className="mt-2 text-[12px] leading-relaxed text-[#69717c]">
                {formatDate(departureDate)} · {flight.airline}{" "}
                {flight.flightNumber}
              </p>

              <p className="mt-1.5 text-[12px] text-[#69717c]">
                {cabin} · {passengerCount}{" "}
                {passengerCount === 1 ? "traveller" : "travellers"}
              </p>

              <div className="my-6 border-t border-[#ded5c8]" />

              <div className="flex items-center justify-between gap-4">
                <span className="text-[14px] font-medium">Total</span>
                <span className="font-serif text-[30px] tracking-[-0.04em]">
                  ${total.toLocaleString("en-US")}
                </span>
              </div>
            </section>

            <p className="mt-3 px-2 text-[10px] leading-relaxed text-[#8a8d91]">
              Prices shown are demonstration values and are not live airline
              offers.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
