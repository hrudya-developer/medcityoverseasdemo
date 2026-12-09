"use client";

import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaWhatsapp,
    FaYoutube,
} from "react-icons/fa";

import { Sparkles } from "lucide-react";

const socialLinks = [
    {
        name: "WhatsApp",
        href: "https://wa.me/919072982555",
        icon: FaWhatsapp,
        color: "from-[#25D366] to-[#128C7E]",
        glow: "group-hover:shadow-[#25D366]/40",
        delay: "0ms",
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/medcitystudyabroad",
        icon: FaInstagram,
        color: "from-[#feda75] via-[#d62976] to-[#4f5bd5]",
        glow: "group-hover:shadow-[#d62976]/40",
        delay: "100ms",
    },
    {
        name: "Facebook",
        href: "https://www.facebook.com/share/1D8vQXJskS/",
        icon: FaFacebookF,
        color: "from-[#1877F2] to-[#0755b5]",
        glow: "group-hover:shadow-[#1877F2]/40",
        delay: "200ms",
    },
    {
        name: "LinkedIn",
        href: "https://in.linkedin.com/company/medcity-study-abroad",
        icon: FaLinkedinIn,
        color: "from-[#0A66C2] to-[#004182]",
        glow: "group-hover:shadow-[#0A66C2]/40",
        delay: "300ms",
    },
    {
        name: "YouTube",
        href: "https://youtube.com/@medcitystudyabroad",
        icon: FaYoutube,
        color: "from-[#FF0000] to-[#b90000]",
        glow: "group-hover:shadow-[#FF0000]/40",
        delay: "400ms",
    },
];

const HeroSocialLinks = ({ visible = true }) => {
    return (
        <aside
            aria-label="Medcity Study Abroad social media profiles"
            className={`
                absolute right-1 top-1/2 z-40 hidden -translate-y-1/2
                lg:block
                transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
                ${
                    visible
                        ? "translate-x-0 opacity-100"
                        : "pointer-events-none translate-x-16 opacity-0"
                }
            `}
        >
            <div className="relative flex flex-col items-center gap-3">

                {/* FOLLOW US LABEL */}
                {/* <div className="mb-2 flex flex-col items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-full border border-white/20 bg-white/10 text-logoYellow shadow-lg backdrop-blur-md">
                        <Sparkles size={13} />
                    </span>

                    <span className="text-[9px] font-extrabold uppercase tracking-[0.25em] text-logoYellow [writing-mode:vertical-rl] rotate-180">
                        Follow Us
                    </span>
                </div> */}

                {/* DECORATIVE LINE */}
                <span className="h-8 w-px bg-gradient-to-b from-logoYellow/60 to-logoYellow/10" />

                {/* SOCIAL ICONS */}
                <ul className="flex flex-col items-center gap-2.5">
                    {socialLinks.map(
                        ({ name, href, icon: Icon, color, glow, delay }) => (
                            <li key={name}>
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Visit Medcity Study Abroad on ${name}`}
                                    title={name}
                                    style={{ animationDelay: delay }}
                                    className={`
                                        group relative flex size-11 items-center justify-center
                                        overflow-hidden rounded-2xl
                                        border border-white/30
                                        bg-gradient-to-br ${color}
                                        text-lg text-white
                                        shadow-[0_8px_24px_rgba(0,0,0,0.22)]
                                        transition-all duration-300 ease-out
                                        hover:-translate-x-2 hover:scale-110
                                        hover:shadow-xl ${glow}
                                        focus-visible:outline-none
                                        focus-visible:ring-2 focus-visible:ring-white
                                        focus-visible:ring-offset-2
                                        focus-visible:ring-offset-slate-900
                                        motion-safe:animate-[socialIconFloat_3.2s_ease-in-out_infinite]
                                    `}
                                >
                                    {/* GLASS HIGHLIGHT */}
                                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/35 via-transparent to-black/10" />

                                    {/* SHINE EFFECT */}
                                    <span className="pointer-events-none absolute -left-10 top-0 h-full w-8 rotate-12 bg-white/30 blur-md transition-all duration-700 group-hover:left-[130%]" />

                                    <Icon className="relative z-10 transition-transform duration-300 group-hover:scale-125" />

                                    {/* TOOLTIP */}
                                    <span className="
                                        pointer-events-none absolute right-[calc(100%+14px)]
                                        top-1/2 z-50 -translate-y-1/2 translate-x-2
                                        whitespace-nowrap rounded-xl
                                        border border-white/15
                                        bg-slate-950/90 px-3.5 py-2
                                        text-[11px] font-bold tracking-wide text-white
                                        opacity-0 shadow-xl backdrop-blur-xl
                                        transition-all duration-300
                                        group-hover:translate-x-0 group-hover:opacity-100
                                        group-focus-visible:translate-x-0
                                        group-focus-visible:opacity-100
                                    ">
                                        {name}
                                        <span className="absolute left-full top-1/2 -translate-y-1/2 border-[6px] border-transparent border-l-slate-950/90" />
                                    </span>
                                </a>
                            </li>
                        )
                    )}
                </ul>

                {/* BOTTOM DECORATION */}
                <span className="mt-1 h-8 w-px bg-gradient-to-b from-white/30 to-transparent" />

            </div>
        </aside>
    );
};

export default HeroSocialLinks;