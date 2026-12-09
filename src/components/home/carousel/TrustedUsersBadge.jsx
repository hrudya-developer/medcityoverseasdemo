
"use client";

import {
    ArrowUpRight,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

const TrustedUsersBadge = () => {
    return (
        <div
            className="
                trusted-users-badge group
                absolute bottom-1 right-9 z-30
                hidden lg:flex items-center gap-4
                overflow-hidden rounded-[22px]
                p-4 pr-5 bg-black/10
                transition-all duration-500
                hover:-translate-y-2
                hover:bg-black/35
                hover:shadow-[0_22px_55px_rgba(192,31,83,0.2)]
            "
        >
            {/* Number badge - Solid black */}
            <div className="
                relative flex size-[82px] shrink-0
                items-center justify-center overflow-hidden
                rounded-[21px]
                border border-white/15
                bg-black
                shadow-[0_8px_28px_rgba(0,0,0,0.35)]
                transition-transform duration-500
                group-hover:scale-105
            ">
                {/* Subtle decorative circle */}
                <div className="
                    absolute -right-5 -top-5 size-20
                    rounded-full border border-primary/30
                " />

                <div className="
                    absolute -bottom-8 -left-5 size-20
                    rounded-full bg-primary/15 blur-xl
                " />

                {/* Number */}
                <div className="relative text-center">
                    <p className="
                        text-[27px] font-black
                        leading-none tracking-tight text-white
                    ">
                        10K<span className="text-logoYellow">+</span>
                    </p>

                    <p className="
                        mt-1.5 text-[8px] font-extrabold
                        uppercase tracking-[0.2em]
                        text-white/70
                    ">
                        Students
                    </p>
                </div>

                <Sparkles className="
                    absolute right-2 top-2 size-4
                    text-logoYellow animate-pulse
                " />
            </div>

            {/* Text content */}
            <div className="relative min-w-[185px]">

                {/* Trust label */}
                <div className="mb-2 flex items-center gap-1.5">
                    <div className="
                        flex size-5 items-center justify-center
                        rounded-full bg-primary/15
                        ring-1 ring-primary/25
                    ">
                        <ShieldCheck
                            size={12}
                            className="text-logoYellow"
                        />
                    </div>

                    <span className="
                        text-[9px] font-extrabold
                        uppercase tracking-[0.16em]
                        text-logoYellow
                    ">
                        A Community of Trust
                    </span>
                </div>

                {/* Heading */}
                <h3 className="
                    whitespace-nowrap text-[15px]
                    font-extrabold tracking-tight
                    text-white
                ">
                    Dreams Without Borders
                </h3>

                <p className="
                    mt-1 text-[10px]
                    font-semibold tracking-wide
                    text-white/65
                ">
                    Students & Families Choose Medcity
                </p>

                {/* Bottom trust indicator */}
                <div className="mt-3 flex items-center gap-2.5">

                    {/* Avatar initials */}
                    <div className="flex items-center">
                        {["S", "A", "M", "R"].map((letter, index) => (
                            <div
                                key={letter}
                                style={{
                                    marginLeft: index === 0 ? 0 : "-7px",
                                    zIndex: 4 - index,
                                }}
                                className="
                                    flex size-6 items-center justify-center
                                    rounded-full border-2 border-black
                                    bg-gradient-to-br
                                    from-yellow-100 to-rose-100
                                    text-[8px] font-black
                                    text-primary shadow-sm
                                "
                            >
                                {letter}
                            </div>
                        ))}
                    </div>

                    {/* Trust text */}
                    <span className="
                        text-[9px] font-extrabold
                        text-logoYellow
                    ">
                        Growing Together
                    </span>

                    {/* Arrow */}
                    <div className="
                        ml-auto flex size-6 items-center justify-center
                        rounded-full
                        border border-logoYellow/30
                        bg-primary/30
                        backdrop-blur-md
                        transition-all duration-300
                        group-hover:translate-x-1
                    ">
                        <ArrowUpRight
                            size={13}
                            className="text-logoYellow"
                        />
                    </div>
                </div>
            </div>

            {/* Brand gradient accent */}
            <div className="
                absolute left-0 top-0 h-[2px] w-full
                bg-gradient-to-r
                from-primary via-logoYellow to-primary
            " />

            {/* Glass reflection */}
            <div className="
                pointer-events-none absolute inset-0
                rounded-[22px]
                border border-white/[0.06]
                bg-gradient-to-br
                from-white/[0.06] via-transparent
                to-primary/[0.05]
            " />
        </div>
    );
};

export default TrustedUsersBadge;
