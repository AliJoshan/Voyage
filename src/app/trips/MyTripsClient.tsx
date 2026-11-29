"use client";

import Link from "next/link";
import { useState } from "react";
import { Luggage } from "lucide-react";

type TripTab = "upcoming" | "previous";

export default function MyTripsClient() {
  const [activeTab, setActiveTab] = useState<TripTab>("upcoming");

  const isUpcoming = activeTab === "upcoming";

  return (
    <main className="min-h-screen bg-[#fbf9f5] px-5 pb-24 pt-28 text-[#191b20] sm:px-8 lg:px-12 lg:pt-32">
      <div className="mx-auto max-w-[1800px]">
        {/* Page heading */}
        <header className="mb-8 sm:mb-9">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.20em] text-[#526174]">
            Traveller Dashboard
          </p>

          <h1 className="font-serif text-[clamp(2.8rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.045em]">
            My Trips
          </h1>
        </header>

        {/* Trip tabs */}
        <div className="mb-10 inline-flex items-center rounded-full bg-[#f0ece5] p-1">
          <button
            type="button"
            onClick={() => setActiveTab("upcoming")}
            aria-pressed={isUpcoming}
            className={`rounded-full px-5 py-2.5 text-[12px] font-medium transition-all duration-200 sm:px-6 sm:text-[13px] ${
              isUpcoming
                ? "bg-white text-[#191b20] shadow-sm"
                : "text-[#526174] hover:text-[#191b20]"
            }`}
          >
            Upcoming (0)
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("previous")}
            aria-pressed={!isUpcoming}
            className={`rounded-full px-5 py-2.5 text-[12px] font-medium transition-all duration-200 sm:px-6 sm:text-[13px] ${
              !isUpcoming
                ? "bg-white text-[#191b20] shadow-sm"
                : "text-[#526174] hover:text-[#191b20]"
            }`}
          >
            Previous &amp; Cancelled (0)
          </button>
        </div>

        {/* Empty state */}
        <section className="flex min-h-[370px] items-center justify-center rounded-[28px] border border-dashed border-[#e3ddd3] px-5 py-12 sm:min-h-[400px] sm:rounded-[32px] sm:px-8">
          <div className="flex max-w-[500px] flex-col items-center text-center">
            <Luggage
              size={40}
              strokeWidth={2}
              className="mb-6 text-[#69717c]"
            />

            <h2 className="font-serif text-[clamp(1.65rem,2.8vw,2.1rem)] leading-[1.15] tracking-[-0.025em] text-[#191b20]">
              {isUpcoming ? "No trips planned yet" : "No previous trips"}
            </h2>

            <p className="mt-3 max-w-[460px] text-[14px] leading-[1.65] text-[#697587] sm:text-[15px]">
              {isUpcoming
                ? "Your next adventure is a search away. Bookings you make will appear here."
                : "Your completed and cancelled trips will appear here."}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/flights"
                className="inline-flex items-center justify-center rounded-full bg-[#19345e] px-5 py-2.5 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[#244878]"
              >
                Find flights
              </Link>

              <Link
                href="/explore"
                className="inline-flex items-center justify-center rounded-full border border-[#ded7cd] bg-transparent px-5 py-2.5 text-[13px] font-medium text-[#191b20] shadow-sm transition-colors duration-200 hover:bg-white"
              >
                Get inspired
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
