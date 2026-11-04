import Image from "next/image";

export default function TopAppBar() {
  return (
    <header className="sticky top-0 z-50 glass-nav border-b border-[#bbcbb9]/10 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#d3e4fe] flex items-center justify-center overflow-hidden border border-[#bbcbb9]/20">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8cq54f5W_Hc1G7J8KPwmxs2pA1MK3tSDEuLFc62_88b0qe2hlMRDGgCjoitJACUsvO8cU9G45NyvLIr5U3ihCAu4Jhtyg0IMaysoo0FNtDheNZJ6zoBotOSWAFZRVC87NAgyHN1oYiIUHUMWsSsvYRh_HtSxDyhDlnkc4n2I3EQAw4tNPkxx0RSdFteolYI-xfBVFcf51WpY8-e6BJhLjx-YOm2Ld_SabY43c78wbfhrrJD2KotZ6jLCKRrdw_grhT9JUxerEQW2S"
            alt="User Profile"
            width={40}
            height={40}
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <span
          className="text-xl font-bold tracking-tight text-[#0b1c30]"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          EcoSync
        </span>
      </div>
      <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#e5eeff] transition-colors">
        <span className="material-symbols-outlined text-[#3c4a3d]">notifications</span>
      </button>
    </header>
  );
}
