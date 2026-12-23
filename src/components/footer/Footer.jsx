import FooterBrand from "./FooterBrand";
import FooterQuickLinks from "./FooterQuickLinks";
import FooterContact from "./FooterContact";
import FooterExploreLinks from "./FooterExploreLinks";
import BottomBar from "./BottomBar";
import FooterBottom from "./FooterBottom";
import FooterDecorations from "./FooterDecorations";

export default function Footer() {
    return (
        <footer
            aria-labelledby="footer-heading"
            className="relative isolate w-full overflow-hidden bg-[#080D1B] text-white"
        >
            <h2 id="footer-heading" className="sr-only">
                Medcity Study Abroad footer
            </h2>

            {/* Background pattern */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.16]"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.35) 0.7px, transparent 0.7px)",
                    backgroundSize: "25px 25px",
                }}
            />

            {/* Ambient lighting */}
            <div className="pointer-events-none absolute -left-40 -top-48 size-[500px] rounded-full bg-[#c01f53]/10 blur-[140px]" />
            <div className="pointer-events-none absolute -right-40 top-[30%] size-[450px] rounded-full bg-[#0466af]/10 blur-[140px]" />

            <FooterDecorations />

            {/* Top accent */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c01f53]/80 to-transparent" />

            {/* Explore links */}
            <div className="relative z-10">
                <FooterExploreLinks />
            </div>

            {/* Main footer */}
            <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16 2xl:px-12">
                <div className="grid grid-cols-1 gap-y-10 md:grid-cols-2 md:gap-x-10 lg:grid-cols-[1.15fr_0.8fr_1.05fr] lg:gap-x-10 xl:gap-x-14 2xl:gap-x-16">
                    {/* Brand — full-width horizontal band on tablet, left column on desktop */}
                    <div className="border-b border-white/[0.08] pb-10 md:col-span-2 lg:col-span-1 lg:border-b-0 lg:pb-0">
                        <FooterBrand />
                    </div>

                    {/* Quick Links */}
                    <div className="lg:border-l lg:border-white/[0.08] lg:pl-10">
                        <FooterQuickLinks />
                    </div>

                    {/* Contact */}
                    <div className="border-t border-white/[0.08] pt-10 md:border-l md:border-t-0 md:pl-10 md:pt-0 lg:border-l lg:border-white/[0.08] lg:pl-10">
                        <FooterContact />
                    </div>
                </div>
            </div>

            {/* Bottom */}
            <div className="relative z-10 border-t border-white/[0.08] bg-[#050914]/70">
                <BottomBar />
                <FooterBottom />
            </div>
        </footer>
    );
}