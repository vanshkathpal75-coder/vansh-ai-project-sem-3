"use client";
import { useEffect, useRef, useState } from "react";
import TopAppBar from "@/app/components/TopAppBar";
import BottomNav from "@/app/components/BottomNav";
import Link from "next/link";

const days = [
  { label: "MON", energy: 40, water: 60 },
  { label: "TUE", energy: 55, water: 45 },
  { label: "WED", energy: 70, water: 80 },
  { label: "THU", energy: 85, water: 40, highlight: true },
  { label: "FRI", energy: 40, water: 50 },
  { label: "SAT", energy: 30, water: 35 },
  { label: "SUN", energy: 50, water: 40 },
];

const consumers = [
  {
    id: "hvac",
    icon: "hvac",
    name: "HVAC System",
    value: "84.2",
    unit: "kWh",
    pct: 75,
    change: "+4% vs LW",
    changeType: "error",
    color: "primary",
  },
  {
    id: "dish",
    icon: "local_laundry_service",
    name: "Dishwasher",
    value: "156",
    unit: "Liters",
    pct: 45,
    change: "-12% vs LW",
    changeType: "success",
    color: "secondary",
  },
  {
    id: "ev",
    icon: "ev_station",
    name: "EV Charger",
    value: "52.0",
    unit: "kWh",
    pct: 60,
    change: "Stable",
    changeType: "neutral",
    color: "primary",
  },
];

export default function UsagePage() {
  const [animated, setAnimated] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <TopAppBar />
      <main className="px-6 py-8 max-w-5xl mx-auto space-y-10 page-enter">
        {/* ── Hero Summary ── */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 p-8 rounded-xl bg-[#eff4ff] flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <span className="text-xs font-semibold tracking-widest text-[#006d32] uppercase bg-[#64ff92]/30 px-3 py-1 rounded-full">
                Weekly Insight
              </span>
              <h2
                className="text-4xl mt-4 font-bold leading-tight text-[#0b1c30]"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Your efficiency rose by{" "}
                <span className="text-[#006d32]">12%</span> since last Monday.
              </h2>
            </div>
            <div className="mt-8 flex gap-8 relative z-10">
              <div>
                <p className="text-sm text-[#3c4a3d]">Avg. Daily Energy</p>
                <p
                  className="text-2xl font-bold text-[#0b1c30]"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  14.2 kWh
                </p>
              </div>
              <div>
                <p className="text-sm text-[#3c4a3d]">Avg. Daily Water</p>
                <p
                  className="text-2xl font-bold text-[#0b1c30]"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  420 L
                </p>
              </div>
            </div>
            {/* Gradient decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#00d166]/20 to-transparent rounded-full -mr-20 -mt-20 blur-3xl pointer-events-none" />
          </div>

          <div className="md:col-span-4 p-8 rounded-xl bg-[#006d32] text-white flex flex-col justify-between shadow-xl">
            <div className="flex justify-between items-start">
              <span
                className="material-symbols-outlined text-4xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                bolt
              </span>
              <span className="material-symbols-outlined opacity-50">arrow_outward</span>
            </div>
            <div>
              <p
                className="text-4xl font-bold"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                -$42.00
              </p>
              <p className="text-sm opacity-80 mt-1">Estimated Savings this month</p>
            </div>
          </div>
        </section>

        {/* ── Usage Trends Chart ── */}
        <section className="space-y-6" ref={sectionRef}>
          <div className="flex items-end justify-between">
            <div>
              <h3
                className="text-2xl font-bold text-[#0b1c30]"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Usage Trends
              </h3>
              <p className="text-sm text-[#3c4a3d]">7-Day Resource Comparison</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#006d32]" />
                <span className="text-xs font-medium">Energy (kWh)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#0059bb]" />
                <span className="text-xs font-medium">Water (L)</span>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-xl bg-white border border-[#bbcbb9]/10 shadow-sm h-80 flex flex-col">
            <div className="flex-1 flex items-end gap-2 md:gap-4 px-2">
              {days.map((d, i) => (
                <div
                  key={d.label}
                  className="flex-1 flex flex-col items-center gap-2 h-full justify-end cursor-pointer"
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Tooltip */}
                  {hovered === i && (
                    <div className="absolute mb-2 bg-[#213145] text-white text-[10px] font-bold px-2 py-1 rounded-lg pointer-events-none z-10 whitespace-nowrap">
                      ⚡ {d.energy}% · 💧 {d.water}%
                    </div>
                  )}
                  <div className="w-full flex justify-center items-end gap-1 h-full">
                    <div
                      className={`w-2 md:w-4 rounded-t-full transition-all duration-500 ${
                        d.highlight || hovered === i
                          ? "bg-[#006d32]"
                          : "bg-[#006d32]/20"
                      }`}
                      style={{
                        height: animated ? `${d.energy}%` : "0%",
                        transitionDelay: `${i * 60}ms`,
                      }}
                    />
                    <div
                      className={`w-2 md:w-4 rounded-t-full transition-all duration-500 ${
                        d.highlight || hovered === i
                          ? "bg-[#0059bb]"
                          : "bg-[#0059bb]/20"
                      }`}
                      style={{
                        height: animated ? `${d.water}%` : "0%",
                        transitionDelay: `${i * 60 + 30}ms`,
                      }}
                    />
                  </div>
                  <span
                    className={`text-[10px] font-bold ${
                      d.highlight ? "text-[#0b1c30]" : "text-[#3c4a3d]"
                    }`}
                  >
                    {d.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Top Consumers ── */}
        <section className="space-y-6">
          <h3
            className="text-2xl font-bold text-[#0b1c30]"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Top Consumers
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {consumers.map((c) => {
              const isGreen = c.color === "primary";
              return (
                <div
                  key={c.id}
                  className="bg-[#e5eeff] p-6 rounded-xl flex flex-col justify-between hover:bg-[#dce9ff] transition-all"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 rounded-lg bg-[#d3e4fe] flex items-center justify-center">
                      <span
                        className={`material-symbols-outlined ${
                          isGreen ? "text-[#006d32]" : "text-[#0059bb]"
                        }`}
                      >
                        {c.icon}
                      </span>
                    </div>
                    <span
                      className={`text-xs font-bold ${
                        c.changeType === "error"
                          ? "text-[#ba1a1a]"
                          : c.changeType === "success"
                          ? "text-[#006d32]"
                          : "text-[#3c4a3d]"
                      }`}
                    >
                      {c.change}
                    </span>
                  </div>
                  <div className="mt-8">
                    <h4
                      className="text-lg font-bold text-[#0b1c30]"
                      style={{ fontFamily: "Space Grotesk, sans-serif" }}
                    >
                      {c.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-2">
                      <span
                        className="text-2xl font-bold text-[#0b1c30]"
                        style={{ fontFamily: "Space Grotesk, sans-serif" }}
                      >
                        {c.value}
                      </span>
                      <span className="text-sm text-[#3c4a3d]">{c.unit}</span>
                    </div>
                    <div className="w-full bg-[#d3e4fe] h-1 rounded-full mt-4 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${
                          isGreen ? "bg-[#006d32]" : "bg-[#0059bb]"
                        }`}
                        style={{ width: animated ? `${c.pct}%` : "0%" }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Optimization Tip ── */}
        <section className="bg-[#d8e2ff] text-[#001a41] p-6 rounded-xl flex flex-col md:flex-row gap-6 items-center">
          <div className="flex-shrink-0 w-16 h-16 bg-[#001a41]/10 rounded-full flex items-center justify-center">
            <span
              className="material-symbols-outlined text-3xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              lightbulb
            </span>
          </div>
          <div className="flex-1">
            <h4
              className="text-xl font-bold"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Smart Optimization Tip
            </h4>
            <p className="mt-1 opacity-80">
              Your hot water usage peaks between 7 AM and 8 AM. Shifting your
              dishwasher cycle to 11 PM could save you{" "}
              <strong>$14.50/month</strong> on off-peak rates.
            </p>
          </div>
          <Link href="/automations">
            <button className="bg-[#001a41] text-[#d8e2ff] px-6 py-3 rounded-lg font-bold whitespace-nowrap hover:opacity-90 transition-opacity cursor-pointer">
              Automate Now
            </button>
          </Link>
        </section>
      </main>
      <BottomNav />
    </>
  );
}
