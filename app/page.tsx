"use client";
import { useEffect, useRef } from "react";
import TopAppBar from "@/app/components/TopAppBar";
import BottomNav from "@/app/components/BottomNav";
import ToggleSwitch from "@/app/components/ToggleSwitch";
import Link from "next/link";

const appliances = [
  {
    id: "hvac",
    icon: "ac_unit",
    label: "HVAC",
    metric: "Current Draw",
    value: "1.2 kW",
    pct: 66,
    on: true,
    color: "primary",
  },
  {
    id: "ev",
    icon: "ev_station",
    label: "EV Charger",
    metric: "Current Draw",
    value: "7.4 kW",
    pct: 85,
    on: true,
    color: "primary",
  },
  {
    id: "sprinkler",
    icon: "sprinkler",
    label: "Smart Sprinkler",
    metric: "Water Flow",
    value: "0 L/m",
    pct: 0,
    on: false,
    color: "secondary",
  },
];

export default function DashboardPage() {
  const outerRingRef = useRef<SVGCircleElement>(null);
  const innerRingRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    // Animate SVG rings on mount
    const outerTarget = 70;
    const innerTarget = 120;
    const totalLength = 282.7;

    if (outerRingRef.current) {
      outerRingRef.current.style.strokeDashoffset = String(totalLength);
      requestAnimationFrame(() => {
        setTimeout(() => {
          if (outerRingRef.current) {
            outerRingRef.current.style.transition =
              "stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)";
            outerRingRef.current.style.strokeDashoffset = String(outerTarget);
          }
        }, 100);
      });
    }

    if (innerRingRef.current) {
      innerRingRef.current.style.strokeDashoffset = String(totalLength);
      requestAnimationFrame(() => {
        setTimeout(() => {
          if (innerRingRef.current) {
            innerRingRef.current.style.transition =
              "stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1) 0.2s";
            innerRingRef.current.style.strokeDashoffset = String(innerTarget);
          }
        }, 100);
      });
    }
  }, []);

  return (
    <>
      <TopAppBar />
      <main className="max-w-5xl mx-auto px-6 pt-8 pb-6 space-y-12 page-enter">
        {/* ── Luminous Engine Dial ── */}
        <section className="flex flex-col items-center">
          <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
            {/* Glow halo */}
            <div className="absolute inset-0 rounded-full bg-[#006d32]/5 blur-3xl" />

            {/* Outer ring – Energy */}
            <svg
              className="absolute w-full h-full -rotate-90"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50" cy="50" r="45" fill="transparent"
                stroke="#e5eeff" strokeWidth="6"
              />
              <circle
                ref={outerRingRef}
                cx="50" cy="50" r="45" fill="transparent"
                stroke="#00d166" strokeWidth="6"
                strokeDasharray="282.7"
                strokeLinecap="round"
              />
            </svg>

            {/* Inner ring – Water */}
            <svg
              className="absolute w-3/4 h-3/4 -rotate-90"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50" cy="50" r="45" fill="transparent"
                stroke="#dce9ff" strokeWidth="8"
              />
              <circle
                ref={innerRingRef}
                cx="50" cy="50" r="45" fill="transparent"
                stroke="#0059bb" strokeWidth="8"
                strokeDasharray="282.7"
                strokeLinecap="round"
              />
            </svg>

            {/* Centre content */}
            <div className="z-10 text-center">
              <div
                className="text-5xl md:text-6xl font-bold text-[#0b1c30]"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                12.4
              </div>
              <div className="text-xs font-medium text-[#6c7b6c] uppercase tracking-widest mt-1">
                kWh Today
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-[#0059bb] font-semibold">
                <span className="material-symbols-outlined text-sm">water_drop</span>
                <span
                  className="text-xl font-bold"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  240L
                </span>
              </div>
            </div>
          </div>

          {/* Stats metadata */}
          <div className="grid grid-cols-2 gap-8 mt-10 w-full max-w-md">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-tighter text-[#6c7b6c]">
                Energy Efficiency
              </span>
              <div className="flex items-baseline gap-1">
                <span
                  className="text-2xl font-bold text-[#006d32]"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  88%
                </span>
                <span className="material-symbols-outlined text-[#006d32] text-sm">
                  trending_up
                </span>
              </div>
            </div>
            <div className="space-y-1 text-right">
              <span className="text-xs font-bold uppercase tracking-tighter text-[#6c7b6c]">
                Resource Health
              </span>
              <div
                className="text-2xl font-bold text-[#0b1c30]"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Optimal
              </div>
            </div>
          </div>
        </section>

        {/* ── Active Appliances ── */}
        <section className="space-y-6">
          <div className="flex items-end justify-between px-2">
            <div>
              <h2
                className="text-2xl font-bold tracking-tight text-[#0b1c30]"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Active Appliances
              </h2>
              <p className="text-sm text-[#6c7b6c]">3 systems drawing power</p>
            </div>
            <Link
              href="/usage"
              className="text-[#006d32] font-semibold text-sm hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4 snap-x">
            {appliances.map((a) => {
              const isGreen = a.color === "primary";
              return (
                <div
                  key={a.id}
                  className="snap-start flex-shrink-0 w-64 p-6 rounded-xl bg-[#eff4ff] shadow-sm transition-all hover:bg-[#dce9ff]"
                >
                  <div className="flex justify-between items-start mb-8">
                    <div
                      className={`p-3 rounded-lg ${
                        isGreen
                          ? "bg-[#00d166]/20 text-[#006d32]"
                          : "bg-[#0070ea]/10 text-[#0059bb]"
                      }`}
                    >
                      <span className="material-symbols-outlined">{a.icon}</span>
                    </div>
                    <ToggleSwitch
                      defaultChecked={a.on}
                      colorClass={
                        isGreen
                          ? "peer-checked:bg-[#006d32]"
                          : "peer-checked:bg-[#0059bb]"
                      }
                    />
                  </div>
                  <h3
                    className="text-lg font-bold text-[#0b1c30]"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {a.label}
                  </h3>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#6c7b6c]">{a.metric}</span>
                      <span
                        className="font-bold text-[#0b1c30]"
                        style={{ fontFamily: "Space Grotesk, sans-serif" }}
                      >
                        {a.value}
                      </span>
                    </div>
                    <div className="w-full bg-[#d3e4fe] h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isGreen ? "bg-[#006d32]" : "bg-[#0059bb]"
                        }`}
                        style={{ width: `${a.pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Bento Grid Insights ── */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Peak Saving Window */}
          <div className="md:col-span-2 p-8 rounded-2xl bg-white editorial-shadow relative overflow-hidden group">
            <div className="relative z-10">
              <h4
                className="text-xl font-bold text-[#0b1c30]"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Peak Saving Window
              </h4>
              <p className="text-sm text-[#6c7b6c] mt-2 max-w-xs">
                Lower rates available between 11 PM and 5 AM. Schedule your EV charge now.
              </p>
              <Link href="/automations">
                <button className="mt-6 px-6 py-2.5 bg-[#006d32] text-white font-semibold rounded-lg hover:opacity-90 transition-opacity cursor-pointer">
                  Schedule Now
                </button>
              </Link>
            </div>
            <div className="absolute right-0 bottom-0 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined text-[160px] translate-x-12 translate-y-12">
                bolt
              </span>
            </div>
          </div>

          {/* Water Leak Alert */}
          <div className="p-8 rounded-2xl bg-[#0059bb] text-white flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-3xl">water_drop</span>
              <h4
                className="text-lg font-bold mt-4"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Water Leak Alert
              </h4>
            </div>
            <p className="text-sm opacity-90 mt-2">
              No abnormal flow detected in the main line today.
            </p>
            <div
              className="mt-6 text-2xl font-bold"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Secure
            </div>
          </div>
        </section>
      </main>
      <BottomNav />
    </>
  );
}
