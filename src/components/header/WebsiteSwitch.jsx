
const WebsiteSwitch = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-3">



      {/* MEDCITY LMS */}
      <a
        href="https://medcitylms.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Medcity LMS, opens in a new tab"
        className="
          group relative inline-flex items-center gap-3
          overflow-hidden
          bg-gradient-to-br from-[#fff5f8] to-white
          px-3.5 py-2.5
          shadow-sm shadow-[#c01f53]/5
          transition-all duration-300
          hover:-translate-y-1 hover:border-[#c01f53]/40
          hover:shadow-lg hover:shadow-[#c01f53]/10
        "
      >
        <span className="flex size-8 items-center justify-center rounded-lg bg-[#322046] text-white shadow-md shadow-[#c01f53]/20 transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110">
          <svg viewBox="0 0 24 24" fill="none" className="size-[17px]" stroke="currentColor" strokeWidth="1.8">
            <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H20v16H5.5A2.5 2.5 0 0 1 3 16.5z" />
            <path d="M3 16.5A2.5 2.5 0 0 1 5.5 14H20M8 7h8M8 10h6" />
          </svg>
        </span>

        <span className="flex flex-col items-start">
          <span className="text-[10px] font-medium text-[#322046]/65">
            Learning platform
          </span>
          <span className="whitespace-nowrap text-xs font-semibold text-[#221630] sm:text-[13px]">
            Medcity LMS
          </span>
        </span>

        <span className="ml-1 text-sm text-[#322046]/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#322046]">
          ↗
        </span>
      </a>

      {/* MEDCITY ACADEMY */}
      <a
        href="https://medcityacademy.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Medcity Academy, opens in a new tab"
        className="
          group relative inline-flex items-center gap-3
          overflow-hidden
          bg-gradient-to-br from-[#f1f8ff] to-white
          px-3.5 py-2.5
          shadow-sm shadow-[#0466af]/5
          transition-all duration-300
          hover:-translate-y-1 hover:border-[#0466af]/40
          hover:shadow-lg hover:shadow-[#0466af]/10
        "
      >
        <span className="flex size-8 items-center justify-center rounded-lg bg-[#0466af] text-white shadow-md shadow-[#0466af]/20 transition-transform duration-300 group-hover:rotate-[6deg] group-hover:scale-110">
          <svg viewBox="0 0 24 24" fill="none" className="size-[17px]" stroke="currentColor" strokeWidth="1.8">
            <path d="M2 9l10-5 10 5-10 5z" />
            <path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v7" />
          </svg>
        </span>

        <span className="flex flex-col items-start">
          <span className="text-[10px] font-medium text-[#0466af]/65">
            Education & training
          </span>
          <span className="whitespace-nowrap text-xs font-semibold text-[#0B5294] sm:text-[13px]">
            Medcity Academy
          </span>
        </span>

        <span className="ml-1 text-sm text-[#0466af]/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0466af]">
          ↗
        </span>
      </a>
    </div>
  );
};

export default WebsiteSwitch;
