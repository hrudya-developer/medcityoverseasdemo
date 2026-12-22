
"use client";

import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import FooterHeading from "./FooterHeading";

const quickLinks = [
    { label: "Study Destinations", href: "/destinations" },
    { label: "Universities", href: "/universities" },
    { label: "Find a Course", href: "/courses" },
    { label: "Events and Webinars", href: "/events" },
    { label: "Our Branches", href: "/branches" },
    { label: "Contact", href: "/contact-us" },
];

export default function FooterQuickLinks() {
    return (
        <nav
            aria-label="Footer navigation"
            className="@container w-full min-w-0"
        >
            {/* Heading */}
            <div className="
                flex flex-col items-center
                gap-2 text-center
            ">
                <div className="
                    flex size-10 shrink-0
                    items-center justify-center
                    rounded-xl border border-white/10
                    bg-white/[0.05]
                    transition-all duration-300
                    hover:border-primary/40
                    hover:bg-primary/10
                ">
                    <Compass className="size-5 text-primary" />
                </div>

                <div className="flex flex-col items-center">
                    <FooterHeading>
                        Quick Links
                    </FooterHeading>

                    <p className="mt-1 text-[11px] text-white/40">
                        Navigate Medcity
                    </p>
                </div>
            </div>

            {/* Navigation Links */}
            <ul className="
                mx-auto mt-5 grid
                w-full max-w-[440px]
                grid-cols-1 gap-x-4 gap-y-1

                @min-[420px]:grid-cols-2
                @min-[420px]:max-w-none
            ">
                {quickLinks.map((item) => (
                    <li
                        key={item.href}
                        className="min-w-0"
                    >
                        <Link
                            href={item.href}
                            className="
                                group flex min-h-[42px]
                                w-full min-w-0
                                items-center justify-between
                                gap-2 rounded-lg
                                px-3 py-2

                                text-[12px] font-medium
                                leading-5 text-white/60

                                transition-all duration-300
                                hover:border-primary/30
                                hover:bg-white/[0.06]
                                hover:text-white

                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-primary
                            "
                        >
                            <span className="
                                min-w-0 flex-1
                                transition-transform duration-300
                                group-hover:translate-x-1
                            ">
                                {item.label}
                            </span>

                            <ArrowUpRight
                                aria-hidden="true"
                                className="
                                    size-3.5 shrink-0
                                    text-white/30
                                    transition-all duration-300
                                    group-hover:-translate-y-0.5
                                    group-hover:translate-x-0.5
                                    group-hover:text-primary
                                "
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
