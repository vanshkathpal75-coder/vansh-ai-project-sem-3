"use client";
import { useState } from "react";
import TopAppBar from "@/app/components/TopAppBar";
import BottomNav from "@/app/components/BottomNav";
import ToggleSwitch from "@/app/components/ToggleSwitch";

const stats = [
  { label: "Daily Savings", value: "$4.20" },
  { label: "Carbon Offset", value: "12.4kg" },
  { label: "Efficiency Score", value: "94/100", highlight: true },
  { label: "Grid Health", value: "Stable" },
];

export default function AutomationsPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <TopAppBar />
      <main className="max-w-5xl mx-auto px-6 py-8 page-enter">
        {/* ── Editorial Header ── */}
        <section className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-xl">
              <span className="inline-block px-3 py-1 rounded-full bg-[#64ff92] text-[#00210b] text-xs font-bold mb-4 uppercase tracking-wide">
                Optimized
              </span>
              <h2
                className="text-5xl md:text-6xl font-medium tracking-tighter leading-none mb-6 text-[#0b1c30]"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Automations
              </h2>
              <p className="text-[#3c4a3d] text-lg leading-relaxed font-light">
                The Luminous Engine is currently managing{" "}
                <span className="font-bold text-[#006d32] italic">7 active flows</span>{" "}
                to reduce your carbon footprint while maximizing grid efficiency.
              </p>
            </div>
            <div className="flex gap-2">
              <button className="px-6 py-3 bg-[#d3e4fe] rounded-lg font-medium flex items-center gap-2 hover:bg-[#dce9ff] transition-all">
                <span className="material-symbols-outlined text-sm">filter_list</span>
                <span>Filter</span>
              </button>
              <button
                onClick={() => setShowModal(true)}
                className="px-6 py-3 bg-[#006d32] text-white rounded-lg font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-[#00d166]/20 transition-all"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                <span>New Flow</span>
              </button>
            </div>
          </div>
        </section>

        {/* ── Automation Cards Bento Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Featured Card: Peak Hours Eco Mode */}
          <div className="md:col-span-8 bg-white rounded-xl p-8 editorial-shadow flex flex-col justify-between min-h-[320px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00d166]/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-[#00d166]/20 transition-all duration-700 pointer-events-none" />
            <div className="relative z-10 flex justify-between items-start">
              <div className="flex flex-col gap-1">
                <div className="w-12 h-12 rounded-lg bg-[#006d32]/10 flex items-center justify-center mb-4">
                  <span
                    className="material-symbols-outlined text-[#006d32]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    eco
                  </span>
                </div>
                <h3
                  className="text-3xl font-bold tracking-tight text-[#0b1c30]"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  Peak Hours Eco Mode
                </h3>
                <p className="text-[#3c4a3d] text-lg mt-2 max-w-md">
                  Automatically dims lights and adjusts HVAC when energy demand is highest.
                </p>
              </div>
              <ToggleSwitch
                defaultChecked={true}
                colorClass="peer-checked:bg-[#006d32]"
              />
            </div>
            <div className="relative z-10 mt-8 flex items-center gap-6">
              <div className="flex -space-x-2">
                {["lightbulb", "thermostat"].map((icon) => (
                  <div
                    key={icon}
                    className="w-8 h-8 rounded-full bg-[#d3e4fe] border-2 border-white flex items-center justify-center"
                  >
                    <span className="material-symbols-outlined text-xs">{icon}</span>
                  </div>
                ))}
              </div>
              <span className="text-sm text-[#3c4a3d]">Influences 12 devices</span>
              <div
                className="ml-auto flex items-center gap-2 text-[#006d32] font-bold text-xl"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                <span className="material-symbols-outlined text-sm">bolt</span>
                <span>-15% kWh</span>
              </div>
            </div>
          </div>

          {/* Smart Sprinkler Card */}
          <div className="md:col-span-4 bg-[#e5eeff] rounded-xl p-8 flex flex-col justify-between min-h-[320px] relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#0059bb]/10 rounded-full blur-2xl -mb-10 -mr-10 pointer-events-none" />
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-lg bg-[#0059bb]/10 flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-[#0059bb]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  water_drop
                </span>
              </div>
              <ToggleSwitch
                defaultChecked={true}
                colorClass="peer-checked:bg-[#0059bb]"
              />
            </div>
            <div>
              <h3
                className="text-2xl font-bold tracking-tight mb-2 text-[#0b1c30]"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Smart Sprinkler
              </h3>
              <p className="text-[#3c4a3d] text-sm leading-relaxed">
                Based on local rain forecast. Skips cycles when precipitation is predicted.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#bbcbb9]/20 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#0059bb] text-sm">cloud</span>
                <span className="text-xs font-medium">80% Rain Chance</span>
              </div>
              <span className="text-xs font-bold text-[#0059bb] uppercase tracking-widest">
                Idle
              </span>
            </div>
          </div>

          {/* Stats Row */}
          <div className="md:col-span-12 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="p-6 bg-[#eff4ff] rounded-lg">
                  <p className="text-xs uppercase tracking-widest text-[#3c4a3d] mb-2">
                    {s.label}
                  </p>
                  <p
                    className={`text-3xl font-medium ${
                      s.highlight ? "text-[#006d32]" : "text-[#0b1c30]"
                    }`}
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {s.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* EV Scheduled Charging – Dark card */}
          <div className="md:col-span-12 bg-[#213145] rounded-xl p-8 editorial-shadow relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCm2Yb6C5b8Pg21lDgFnJrwBr6VQ7Ba2Pr7rf_16s-_dEIJ2RgvH-aH6qox-w0or5-UZXInT67oSrC15ujc4oqt73eJXdMDN5kXpy9LLB1EbFxvHN4LYepa0PGvgUeT12vtDR_ljtoqDHqngfSE9-nKtGizjXTmYXyML7cJ_wtvrjx75C5gjIuT8D-dW6tp-ClwOOa5c6X6VxJsxQwb24Q0QZUmSHo91_u8OcowPZRPbp4zUXX_osms8_3E6iI7HMq2Ns5h0N0t_SuT')",
                backgroundSize: "cover",
              }}
            />
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-[#006d32] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-white text-3xl">
                    ev_station
                  </span>
                </div>
                <div>
                  <h3
                    className="text-3xl font-bold text-[#eaf1ff] tracking-tight"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    EV Scheduled Charging
                  </h3>
                  <p className="text-[#d3e4fe] text-lg max-w-md mt-1">
                    Charges during lowest tariff rates between 12:00 AM and 5:00 AM.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-12 w-full md:w-auto">
                <div className="hidden lg:block text-right">
                  <p className="text-[#d3e4fe] text-xs uppercase tracking-widest mb-1">
                    Next Active Cycle
                  </p>
                  <p
                    className="text-[#eaf1ff] text-xl"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    Today, 11:45 PM
                  </p>
                </div>
                <ToggleSwitch
                  defaultChecked={true}
                  colorClass="peer-checked:bg-[#00d166]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer line */}
        <section className="mt-20 flex flex-col items-center">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#bbcbb9]/30 to-transparent mb-8" />
          <p className="text-sm text-[#3c4a3d] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#006d32] text-base">verified</span>
            System algorithms are optimized for Northern European Grid Standards
          </p>
        </section>
      </main>

      {/* ── New Flow Modal ── */}
      {showModal && (
        <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl editorial-shadow">
            <div className="flex justify-between items-start mb-6">
              <h3
                className="text-2xl font-bold text-[#0b1c30]"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Create New Flow
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-full bg-[#e5eeff] flex items-center justify-center hover:bg-[#dce9ff] transition-colors"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#3c4a3d] block mb-1">
                  Flow Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Night Energy Saver"
                  className="w-full px-4 py-3 rounded-lg bg-[#eff4ff] text-[#0b1c30] placeholder:text-[#6c7b6c] border border-[#bbcbb9]/30 focus:outline-none focus:border-[#006d32] transition-colors"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#3c4a3d] block mb-1">
                  Trigger
                </label>
                <select className="w-full px-4 py-3 rounded-lg bg-[#eff4ff] text-[#0b1c30] border border-[#bbcbb9]/30 focus:outline-none focus:border-[#006d32] transition-colors">
                  <option>Time-based</option>
                  <option>Energy threshold</option>
                  <option>Weather condition</option>
                  <option>Price signal</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#3c4a3d] block mb-1">
                  Devices
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["HVAC", "Lights", "EV Charger", "Sprinkler", "Dishwasher", "Boiler"].map(
                    (d) => (
                      <button
                        key={d}
                        className="px-3 py-2 rounded-lg bg-[#eff4ff] text-xs font-medium hover:bg-[#006d32] hover:text-white transition-all border border-[#bbcbb9]/20"
                      >
                        {d}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-6 py-3 rounded-lg bg-[#e5eeff] font-medium hover:bg-[#dce9ff] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-6 py-3 rounded-lg bg-[#006d32] text-white font-medium hover:opacity-90 transition-opacity"
              >
                Create Flow
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </>
  );
}
