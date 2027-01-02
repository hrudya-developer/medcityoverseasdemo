import { FaGraduationCap } from "react-icons/fa";

import FooterBrand from "./FooterBrand";
import FooterQuickLinks from "./FooterQuickLinks";
import FooterContact from "./FooterContact";
import FooterExploreLinks from "./FooterExploreLinks";
import BottomBar from "./BottomBar";
import FooterBottom from "./FooterBottom";
import FooterFamilyLinks from "./FooterFamilyLinks";

export default function Footer() {
  return (
    <footer
      aria-labelledby="footer-heading"
      className="relative isolate w-full overflow-hidden bg-[#080D1B] text-white mt-5"
    >
      <h2 id="footer-heading" className="sr-only">
        Medcity Study Abroad footer
      </h2>

      {/* Subtle dotted background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.13) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          backgroundPosition: "0 0",
        }}
      />

      {/* Explore links section */}
      <div className="relative z-10">
        <FooterExploreLinks />
      </div>

      {/* Main footer content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16 2xl:px-12">
        <div className="relative z-10 grid grid-cols-1 gap-y-10 md:grid-cols-2 md:gap-x-10 lg:grid-cols-[1.15fr_0.8fr_1.05fr] lg:gap-x-10 xl:gap-x-14 2xl:gap-x-16">

          {/* Brand */}
          <div className="border-b border-white/[0.08] pb-10 md:col-span-2 lg:col-span-1 lg:border-b-0 lg:pb-0">
            <FooterBrand />
          </div>

          {/* Quick links */}
          <div className="lg:border-l lg:border-white/[0.08] lg:pl-10">
            <FooterQuickLinks />
          </div>

          {/* Contact */}
          <div className="border-t border-white/[0.08] pt-10 md:border-l md:border-t-0 md:pl-10 md:pt-0 lg:border-l lg:border-white/[0.08] lg:pl-10">
            <FooterContact />
          </div>
        </div>
      </div>

      <FooterFamilyLinks />

      {/* Bottom section */}
      <div className="relative z-10 border-t border-white/[0.08] bg-[#050914]/75">
        <BottomBar />
        <FooterBottom />
      </div>
    </footer>
  );
}
