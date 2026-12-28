import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ClipboardCheck,
  Download,
  GraduationCap,
  UsersRound,
} from "lucide-react";

import { placementContent } from "./placementData";

const highlights = [
  {
    icon: CalendarDays,
    title: "1 Year",
    subtitle: "Pre-registration MSc",
  },
  {
    icon: GraduationCap,
    title: "₹10,00,000*",
    subtitle: "Scholarship",
  },
  {
    icon: UsersRound,
    title: "BSc Nursing Freshers",
    subtitle: "Can apply",
  },
];

export default function PlacementIntro({
  eligibilityHref = "/contact-us",
  brochureHref = "/assets/Medcity-UK-Nursing-MSc-Brochure_9.pdf",
}) {
  return (
    <div className="relative isolate flex h-full min-w-0 flex-col justify-center overflow-hidden px-5 py-12 sm:px-10 sm:py-16 lg:py-16 lg:pl-12 lg:pr-8 xl:pl-16 2xl:pl-24">
     

      <div className="relative z-10 mx-auto w-full max-w-[820px] text-center lg:mx-0 lg:text-left">
        <div className="flex justify-center lg:justify-start">
          <span className="inline-flex max-w-full items-center rounded-full bg-[#f5e83d] px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#3b1836] shadow-[0_8px_24px_rgba(224,191,36,0.2)] sm:px-7 sm:text-xs">
            {placementContent.badge}
          </span>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
          <span aria-hidden="true" className="h-0.5 w-7 shrink-0 bg-[#d61f62] sm:w-9" />
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#c51e5b] sm:text-xs sm:tracking-[0.19em]">
            {placementContent.eyebrow}
          </p>
          <span aria-hidden="true" className="h-0.5 w-7 shrink-0 bg-[#d61f62] sm:w-9" />
        </div>

        <h2
          id="placement-assistance-title"
          className="mt-5 text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-black leading-[0.98] tracking-[-0.055em] text-black/90"
        >
          <span className="block">{placementContent.title}</span>
          <span className="mt-1 block text-[#d61f62]">
            {placementContent.highlightedTitle}
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-[790px] text-[14px] leading-7 text-[#58637c] sm:text-base sm:leading-8 lg:mx-0 lg:text-[17px]">
          {placementContent.description}
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
         <Link
            href="/placement-assistance-nursing"
            className="group inline-flex items-center gap-2 rounded-2xl text-sm font-semibold bg-primary px-4 py-3 text-white transition-colors hover:text-[#7f153e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d62972] focus-visible:ring-offset-2"
          >
            Explore UK nursing pathway
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>

          <a
            href={brochureHref}
            download="Medcity-UK-Nursing-MSc-Brochure.pdf"
            className="inline-flex items-center justify-center gap-3 rounded-2xl border-2 border-[#d62972] bg-white/70 px-6 py-3 text-sm font-bold text-[#c51e5b] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white sm:px-8 sm:text-base px-4 py-3"
          >
            <Download aria-hidden="true" className="size-[18px]" />
            Get the Brochure
          </a>
        </div>

       

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {highlights.map((highlight) => {
            const Icon = highlight.icon;

            return (
              <div
                key={highlight.title}
                className="flex min-h-[118px] min-w-0 flex-col items-center justify-center rounded-2xl border border-[#e9bfd3] bg-white/45 px-3 py-4 text-center shadow-[0_8px_22px_rgba(174,52,104,0.035)] backdrop-blur-sm"
              >
                <Icon aria-hidden="true" className="mb-1.5 size-6 text-[#d62972]" />
                <p className="text-[15px] font-extrabold leading-tight text-[#172044] sm:text-base">
                  {highlight.title}
                </p>
                <p className="mt-1 text-xs leading-5 text-[#59627b] sm:text-[13px]">
                  {highlight.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-3 text-left text-[11px] leading-5 text-[#5c6274] sm:text-xs">
          *Up to ₹10,00,000, subject to university eligibility criteria.
        </p>
      </div>
    </div>
  );
}
