
import FooterBrand from "./FooterBrand";
import FooterQuickLinks from "./FooterQuickLinks";
import FooterContact from "./FooterContact";
import FooterExploreLinks from "./FooterExploreLinks";
import BottomBar from "./BottomBar";
import FooterBottom from "./FooterBottom";
import FooterDecorations from "./FooterDecorations";

const footerColumns = [
    {
        id: "brand",
        component: <FooterBrand />,
        className: "xl:pr-8 2xl:pr-10",
    },
    {
        id: "links",
        component: <FooterQuickLinks />,
        className: `
            border-t border-white/[0.09] pt-8
            md:border-t-0 md:pt-0
            xl:border-l xl:border-white/[0.09]
            xl:pl-8
            2xl:px-8
        `,
    },
    {
        id: "contact",
        component: <FooterContact />,
        className: `
            border-t border-white/[0.09] pt-8
            md:col-span-2
            xl:col-span-2
            xl:border-l-0 xl:border-t
            xl:pt-8
            2xl:col-span-1
            2xl:border-l 2xl:border-t-0
            2xl:pl-8 2xl:pt-0
        `,
    },
];

export default function Footer() {
    return (
        <footer
            className="
                relative isolate w-full
                overflow-hidden bg-[#070D20]
                text-white
            "
            aria-labelledby="footer-heading"
        >
            <h2 id="footer-heading" className="sr-only">
                Medcity Study Abroad footer
            </h2>

         {/* Subtle light dots pattern */}
<div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0"
    style={{
        backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.22) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        opacity: 0.35,
    }}
/>

            {/* Top accent */}
            <div
                aria-hidden="true"
                className="
                    absolute inset-x-0 top-0 z-20 h-px
                    bg-gradient-to-r
                    from-transparent via-white/20 to-transparent
                "
            />

            <FooterDecorations />

            {/* Ambient lighting */}
            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute
                    -left-40 -top-40
                    size-[450px] rounded-full
                    bg-[#263e78]/15 blur-[130px]
                "
            />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute
                    -right-40 top-20
                    size-[400px] rounded-full
                    bg-[#263e78]/10 blur-[120px]
                "
            />

            {/* Explore section */}
            <div className="relative z-10">
                <FooterExploreLinks />
            </div>

            {/* Main footer */}
            <div
                className="
                    relative z-10 mx-auto
                    w-full max-w-[1440px]
                    px-4 py-10
                    text-center
                    sm:px-6 sm:py-12
                    lg:px-8 lg:py-14
                    2xl:px-10 2xl:py-16
                "
            >
                <div
                    className="
                        grid grid-cols-1
                        gap-y-8
                        md:grid-cols-2
                        md:gap-x-8
                        md:gap-y-10
                        xl:grid-cols-2
                        xl:gap-x-10
                        xl:gap-y-10
                        2xl:grid-cols-[1.05fr_0.95fr_1.15fr]
                        2xl:gap-x-0
                        2xl:gap-y-0
                        2xl:items-start
                        2xl:text-left
                    "
                >
                    {footerColumns.map((column) => (
                        <div
                            key={column.id}
                            className={`min-w-0 w-full ${column.className}`}
                        >
                            {column.component}
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom section */}
            <div
                className="
                    relative z-10
                    border-t border-white/[0.08]
                    bg-[#050a18]/50
                "
            >
                <BottomBar />
                <FooterBottom />
            </div>
        </footer>
    );
}
