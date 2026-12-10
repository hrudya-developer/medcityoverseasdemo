import Image from "next/image";
import { ExternalLink } from "lucide-react";

const WebsiteSwitch = () => {
  return (
    <div className="flex items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white/75 p-1 shadow-[0_8px_24px_rgba(15,23,42,0.08)] backdrop-blur-md">
      <span className="flex shrink-0 flex-col gap-1 px-1.5 leading-none">
        <span className="text-[8px] font-bold uppercase tracking-[0.15em] text-slate-400">
          More from
        </span>
        <span className="whitespace-nowrap text-[10px] font-extrabold tracking-tight text-slate-700">
          Medcity Family
        </span>
      </span>

      <span aria-hidden="true" className="h-7 w-px shrink-0 bg-slate-200" />

      <a
        href="https://medcitylms.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Medcity LMS, opens in a new tab"
        title="Visit Medcity LMS"
        className="group relative inline-flex h-10 w-[148px] items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-transparent bg-gradient-to-br from-rose-50/80 to-white px-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c01f53]/20 hover:shadow-[0_7px_18px_rgba(192,31,83,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <Image
          src="/assets/Medcity-lms-logo.webp"
          alt=""
          width={1200}
          height={238}
          sizes="104px"
          className="h-auto w-[104px] object-contain"
        />
        <ExternalLink
          aria-hidden="true"
          size={13}
          strokeWidth={2.2}
          className="shrink-0 text-slate-400 transition-colors duration-200 group-hover:text-[#c01f53]"
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-3 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#ffbb69] to-[#c01f53] transition-transform duration-300 group-hover:scale-x-100" />
      </a>

      <span aria-hidden="true" className="h-7 w-px shrink-0 bg-slate-200" />

      <a
        href="https://medcityacademy.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Medcity Academy, opens in a new tab"
        title="Visit Medcity Academy"
        className="group relative inline-flex h-10 w-[148px] items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-transparent bg-gradient-to-br from-sky-50/80 to-white px-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0466af]/20 hover:shadow-[0_7px_18px_rgba(4,102,175,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
      >
        <Image
          src="/assets/Medcity-Academy-Logo.png"
          alt=""
          width={350}
          height={100}
          sizes="104px"
          className="h-auto w-[104px] object-contain"
        />
        <ExternalLink
          aria-hidden="true"
          size={13}
          strokeWidth={2.2}
          className="shrink-0 text-slate-400 transition-colors duration-200 group-hover:text-[#0466af]"
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-3 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#59bbf4] to-[#0466af] transition-transform duration-300 group-hover:scale-x-100" />
      </a>
    </div>
  );
};

export default WebsiteSwitch;
