"use client";
import Image from "next/image";
import { useState } from "react";
import TopAppBar from "@/app/components/TopAppBar";
import BottomNav from "@/app/components/BottomNav";
import ToggleSwitch from "@/app/components/ToggleSwitch";

const tariffBands = [
  { label: "Off-Peak", time: "11 PM – 7 AM", rate: "8.2¢", color: "#006d32" },
  { label: "Standard", time: "7 AM – 4 PM", rate: "14.5¢", color: "#0059bb" },
  { label: "Peak", time: "4 PM – 11 PM", rate: "22.8¢", color: "#ba1a1a" },
];

const notifSettings = [
  { id: "usage-alerts", label: "Usage Alerts", desc: "Get notified when usage exceeds threshold", on: true },
  { id: "savings-reports", label: "Weekly Savings Report", desc: "Summary of your weekly energy savings", on: true },
  { id: "anomaly-detect", label: "Anomaly Detection", desc: "Alerts for unusual consumption patterns", on: false },
  { id: "peak-warnings", label: "Peak Price Warnings", desc: "30-min warning before peak tariff starts", on: true },
];

const profileFields = [
  { id: "name", label: "Full Name", value: "Alex Rivera", type: "text" },
  { id: "email", label: "Email Address", value: "alex@ecosync.io", type: "email" },
  { id: "address", label: "Home Address", value: "14 Elm Crescent, Dublin", type: "text" },
  { id: "grid-zone", label: "Grid Zone", value: "IE-East Zone A", type: "text" },
];

export default function SettingsPage() {
  const [tariffRate, setTariffRate] = useState(14);
  const [notifications, setNotifications] = useState(
    notifSettings.reduce<Record<string, boolean>>(
      (acc, n) => ({ ...acc, [n.id]: n.on }),
      {}
    )
  );
  const [saved, setSaved] = useState(false);

  const toggleNotification = (id: string, nextValue: boolean) => {
    setNotifications((prev) => ({ ...prev, [id]: nextValue }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <>
      <TopAppBar />
      <main className="max-w-5xl mx-auto px-6 py-8 space-y-10 page-enter">
        {/* ── Page Header ── */}
        <section>
          <span className="inline-block px-3 py-1 rounded-full bg-[#64ff92] text-[#00210b] text-xs font-bold mb-4 uppercase tracking-wide">
            Configuration
          </span>
          <h1
            className="text-5xl md:text-6xl font-medium tracking-tighter text-[#0b1c30] leading-none"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Settings
          </h1>
          <p className="text-[#3c4a3d] mt-3 text-lg font-light">
            Manage your profile, tariff configuration, and notification preferences.
          </p>
        </section>

        {/* ── Profile Section ── */}
        <section className="bg-white rounded-xl editorial-shadow p-8 space-y-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#00d166]">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8cq54f5W_Hc1G7J8KPwmxs2pA1MK3tSDEuLFc62_88b0qe2hlMRDGgCjoitJACUsvO8cU9G45NyvLIr5U3ihCAu4Jhtyg0IMaysoo0FNtDheNZJ6zoBotOSWAFZRVC87NAgyHN1oYiIUHUMWsSsvYRh_HtSxDyhDlnkc4n2I3EQAw4tNPkxx0RSdFteolYI-xfBVFcf51WpY8-e6BJhLjx-YOm2Ld_SabY43c78wbfhrrJD2KotZ6jLCKRrdw_grhT9JUxerEQW2S"
                alt="Profile"
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2
                className="text-2xl font-bold text-[#0b1c30]"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Profile
              </h2>
              <p className="text-sm text-[#6c7b6c]">Your personal & home details</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {profileFields.map((f) => (
              <div key={f.id}>
                <label
                  htmlFor={f.id}
                  className="text-xs font-bold uppercase tracking-wider text-[#3c4a3d] block mb-1"
                >
                  {f.label}
                </label>
                <input
                  id={f.id}
                  type={f.type}
                  defaultValue={f.value}
                  className="w-full px-4 py-3 rounded-lg bg-[#eff4ff] text-[#0b1c30] border border-[#bbcbb9]/30 focus:outline-none focus:border-[#006d32] focus:ring-1 focus:ring-[#006d32] transition-all"
                />
              </div>
            ))}
          </div>
        </section>

        {/* ── Tariff Configuration ── */}
        <section className="bg-white rounded-xl editorial-shadow p-8">
          <div className="mb-6">
            <h2
              className="text-2xl font-bold text-[#0b1c30]"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Tariff Configuration
            </h2>
            <p className="text-sm text-[#6c7b6c] mt-1">
              Set your electricity provider&apos;s rate structure
            </p>
          </div>

          {/* Tariff bands */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {tariffBands.map((band) => (
              <div
                key={band.label}
                className="p-5 rounded-xl border-2 transition-all"
                style={{ borderColor: `${band.color}30`, background: `${band.color}08` }}
              >
                <div className="flex justify-between items-start">
                  <span
                    className="text-xs font-bold uppercase tracking-widest"
                    style={{ color: band.color }}
                  >
                    {band.label}
                  </span>
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: band.color }}
                  />
                </div>
                <p
                  className="text-2xl font-bold mt-3 text-[#0b1c30]"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  {band.rate}
                  <span className="text-sm font-normal text-[#6c7b6c]">/kWh</span>
                </p>
                <p className="text-xs text-[#6c7b6c] mt-1">{band.time}</p>
              </div>
            ))}
          </div>

          {/* Rate slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-wider text-[#3c4a3d]">
                Your Standard Rate
              </label>
              <span
                className="text-2xl font-bold text-[#006d32]"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                {tariffRate}¢ /kWh
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={40}
              value={tariffRate}
              onChange={(e) => setTariffRate(Number(e.target.value))}
              className="w-full h-2 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #006d32 ${((tariffRate - 5) / 35) * 100}%, #d3e4fe ${((tariffRate - 5) / 35) * 100}%)`,
              }}
            />
            <div className="flex justify-between text-xs text-[#6c7b6c]">
              <span>5¢</span>
              <span>40¢</span>
            </div>
            <p className="text-xs text-[#3c4a3d]">
              Estimated monthly bill at current usage:{" "}
              <strong className="text-[#0b1c30]">
                ${((tariffRate * 14.2 * 30) / 100).toFixed(2)}
              </strong>
            </p>
          </div>
        </section>

        {/* ── Notifications ── */}
        <section className="bg-white rounded-xl editorial-shadow p-8">
          <div className="mb-6">
            <h2
              className="text-2xl font-bold text-[#0b1c30]"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Notifications
            </h2>
            <p className="text-sm text-[#6c7b6c] mt-1">
              Control which alerts and reports you receive
            </p>
          </div>
          <div className="space-y-4">
            {notifSettings.map((n) => (
              <div
                key={n.id}
                className="flex items-center justify-between p-4 rounded-xl bg-[#eff4ff] hover:bg-[#e5eeff] transition-colors"
              >
                <div>
                  <p className="font-semibold text-[#0b1c30]">{n.label}</p>
                  <p className="text-xs text-[#6c7b6c] mt-0.5">{n.desc}</p>
                </div>
                <ToggleSwitch
                  checked={notifications[n.id]}
                  onChange={(nextValue) => toggleNotification(n.id, nextValue)}
                  colorClass="peer-checked:bg-[#006d32]"
                />
              </div>
            ))}
          </div>
        </section>

        {/* ── Danger Zone ── */}
        <section className="bg-[#ffdad6] rounded-xl p-8">
          <h2
            className="text-xl font-bold text-[#93000a] mb-2"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Danger Zone
          </h2>
          <p className="text-sm text-[#93000a]/70 mb-6">
            Irreversible actions. Proceed with caution.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="px-5 py-2.5 rounded-lg border-2 border-[#ba1a1a]/30 text-[#ba1a1a] font-medium hover:bg-[#ba1a1a] hover:text-white transition-all">
              Reset Automations
            </button>
            <button className="px-5 py-2.5 rounded-lg border-2 border-[#ba1a1a]/30 text-[#ba1a1a] font-medium hover:bg-[#ba1a1a] hover:text-white transition-all">
              Clear Usage History
            </button>
            <button className="px-5 py-2.5 rounded-lg bg-[#ba1a1a] text-white font-medium hover:opacity-90 transition-opacity">
              Delete Account
            </button>
          </div>
        </section>

        {/* ── Save Button ── */}
        <div className="flex justify-end pb-6">
          <button
            onClick={handleSave}
            className={`px-10 py-3.5 rounded-xl font-bold text-white transition-all duration-300 ${
              saved
                ? "bg-[#00d166] scale-95"
                : "bg-[#006d32] hover:opacity-90 hover:shadow-lg hover:shadow-[#006d32]/20"
            }`}
          >
            {saved ? (
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">check_circle</span>
                Saved!
              </span>
            ) : (
              "Save Changes"
            )}
          </button>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
