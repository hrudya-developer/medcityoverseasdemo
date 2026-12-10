
"use client";

import Image from "next/image";
import { ExternalLink, Sparkles } from "lucide-react";

const websites = [
    {
        name: "Medcity LMS",
        url: "https://medcitylms.com/",
        logo: "/assets/Medcity-lms-logo.webp",
        width: 1200,
        height: 238,
        accent: "#c01f53",
        bg: "from-rose-50 to-white",
        hover: "hover:border-[#c01f53]/25",
        glow: "hover:shadow-[0_8px_25px_rgba(192,31,83,0.12)]",
        label: "Learning Platform",
    },
    {
        name: "Medcity Academy",
        url: "https://medcityacademy.com/",
        logo: "/assets/Medcity-Academy-Logo.png",
        width: 350,
        height: 100,
        accent: "#0466af",
        bg: "from-sky-50 to-white",
        hover: "hover:border-[#0466af]/25",
        glow: "hover:shadow-[0_8px_25px_rgba(4,102,175,0.12)]",
        label: "Training & Education",
    },
];

const WebsiteSwitch = () => {
    return (
        <div className="
            group/network relative
            inline-flex max-w-full items-center
            gap-2 overflow-hidden
            rounded-[18px]
            border border-slate-200/80
            bg-white/90
            p-2
            shadow-[0_8px_30px_rgba(15,23,42,0.07)]
            backdrop-blur-xl
            transition-all duration-300
            hover:shadow-[0_12px_35px_rgba(15,23,42,0.10)]
        ">

            {/* Network label */}
            <div className="
                flex shrink-0 items-center
                gap-2 px-2 sm:px-3
            ">
                <div className="
                    flex h-9 w-9 shrink-0
                    items-center justify-center
                    rounded-xl
                    bg-gradient-to-br
                    from-[#c01f53] to-[#0466af]
                    text-white
                    shadow-[0_4px_12px_rgba(192,31,83,0.20)]
                ">
                    <Sparkles size={17} strokeWidth={2.2} />
                </div>

                <div className="flex flex-col">
                    <span className="
                        text-[8px] font-extrabold
                        uppercase tracking-[0.16em]
                        text-slate-400
                    ">
                        Explore more
                    </span>

                    <span className="
                        whitespace-nowrap
                        text-[11px] font-extrabold
                        tracking-tight text-slate-800
                        sm:text-xs
                    ">
                        Medcity Family
                    </span>
                </div>
            </div>

            {/* Divider */}
            <div className="
                h-9 w-px shrink-0
                bg-gradient-to-b
                from-transparent via-slate-200 to-transparent
            " />

            {/* Website links */}
            {websites.map((site) => (
                <a
                    key={site.name}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${site.name}, opens in a new tab`}
                    title={`Visit ${site.name}`}
                    className={`
                        group/site relative
                        flex h-[48px] min-w-0
                        flex-1 items-center
                        justify-center gap-2
                        overflow-hidden
                        rounded-xl border border-transparent
                        bg-gradient-to-br ${site.bg}
                        px-2.5 sm:px-3
                        transition-all duration-300
                        hover:-translate-y-0.5
                        ${site.hover} ${site.glow}
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-offset-2
                    `}
                >
                    {/* Logo */}
                    <Image
                        src={site.logo}
                        alt={site.name}
                        width={site.width}
                        height={site.height}
                        sizes="(max-width: 640px) 90px, 110px"
                        loading="eager"
                        fetchPriority="low"
                        unoptimized
                        className="
                            h-auto max-h-[27px]
                            w-auto max-w-[105px]
                            object-contain
                            transition-transform duration-300
                            group-hover/site:scale-[1.04]
                        "
                    />

                    {/* External link icon */}
                    <ExternalLink
                        size={12}
                        strokeWidth={2.4}
                        aria-hidden="true"
                        className="
                            shrink-0 text-slate-400
                            transition-all duration-300
                            group-hover/site:translate-x-0.5
                            group-hover/site:-translate-y-0.5
                        "
                    />

                    {/* Bottom animated accent */}
                    <span
                        aria-hidden="true"
                        className="
                            absolute bottom-0 left-3 right-3
                            h-[2px] origin-left scale-x-0
                            rounded-full
                            transition-transform duration-300
                            group-hover/site:scale-x-100
                        "
                        style={{
                            background: `linear-gradient(to right, ${site.accent}55, ${site.accent})`,
                        }}
                    />
                </a>
            ))}
        </div>
    );
};

export default WebsiteSwitch;
