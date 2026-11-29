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
        <header className="mb-10 sm:mb-12">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#526174] sm:text-xs">
            Traveller Dashboard
          </p>

          <h1 className="font-serif text-[clamp(3.5rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.045em]">
            My Trips
          </h1>
        </header>

        {/* Trip tabs */}
        <div className="mb-12 inline-flex items-center rounded-full bg-[#f0ece5] p-[6px]">
          <button
            type="button"
            onClick={() => setActiveTab("upcoming")}
            aria-pressed={isUpcoming}
            className={`rounded-full px-6 py-3 text-[13px] font-medium transition-all duration-200 sm:px-8 sm:text-[14px] ${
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
            className={`rounded-full px-6 py-3 text-[13px] font-medium transition-all duration-200 sm:px-8 sm:text-[14px] ${
              !isUpcoming
                ? "bg-white text-[#191b20] shadow-sm"
                : "text-[#526174] hover:text-[#191b20]"
            }`}
          >
            Previous &amp; Cancelled (0)
          </button>
        </div>

        {/* Empty state */}
        <section className="flex min-h-[420px] items-center justify-center rounded-[32px] border border-dashed border-[#e3ddd3] px-6 py-16 sm:min-h-[445px] sm:rounded-[40px]">
          <div className="flex max-w-[560px] flex-col items-center text-center">
            <Luggage
              size={48}
              strokeWidth={2}
              className="mb-7 text-[#69717c]"
            />

            <h2 className="font-serif text-[clamp(1.8rem,3vw,2.5rem)] leading-tight tracking-[-0.025em] text-[#191b20]">
              {isUpcoming ? "No trips planned yet" : "No previous trips"}
            </h2>

            <p className="mt-4 max-w-[520px] text-[15px] leading-[1.65] text-[#697587] sm:text-[16px]">
              {isUpcoming
                ? "Your next adventure is a search away. Bookings you make will appear here."
                : "Your completed and cancelled trips will appear here."}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/flights"
                className="inline-flex items-center justify-center rounded-full bg-[#19345e] px-6 py-3 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#244878]"
              >
                Find flights
              </Link>

              <Link
                href="/explore"
                className="inline-flex items-center justify-center rounded-full border border-[#ded7cd] bg-transparent px-6 py-3 text-[14px] font-medium text-[#191b20] shadow-sm transition-colors duration-200 hover:bg-white"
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
