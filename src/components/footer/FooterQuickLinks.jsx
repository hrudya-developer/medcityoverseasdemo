import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";

import FooterHeading from "./FooterHeading";

const quickLinks = [
    { label: "Study Destinations", href: "/destinations" },
    { label: "Universities", href: "/universities" },
    { label: "Find a Course", href: "/courses" },
    { label: "Events & Webinars", href: "/events" },
    { label: "Our Branches", href: "/branches" },
    { label: "Contact Us", href: "/contact-us" },
];

export default function FooterQuickLinks() {
    return (
        <nav aria-label="Footer navigation" className="w-full">
            {/* Heading */}
        <div className="flex w-full flex-col items-center justify-center gap-3 text-center sm:items-start sm:text-left">
    <div className="
        flex size-11 shrink-0 items-center justify-center
        rounded-xl border border-[#c01f53]/20
        bg-[#c01f53]/10
    ">
        <Compass className="size-5 text-[#e45a84]" />
    </div>

    <div className="flex w-full flex-col items-center sm:items-start text-center sm:text-left">
        <FooterHeading>Quick Links</FooterHeading>

        <p className="mt-1 text-center text-[11px] text-white/35 sm:text-left">
            Everything you need to explore
        </p>
    </div>
</div>

            {/* Links */}
            <ul className="mx-auto mt-6 grid w-full max-w-[420px] grid-cols-1 gap-x-6 sm:mx-0 sm:grid-cols-2 md:max-w-none md:grid-cols-1">
                {quickLinks.map((item) => (
                    <li
                        key={item.href}
                        className="min-w-0 border-b border-white/[0.06]"
                    >
                        <Link
                            href={item.href}
                            className="group flex min-h-[45px] w-full items-center justify-center gap-2 py-2 text-[12px] font-medium text-white/55 transition-all duration-300 hover:text-white focus-visible:text-[#ed7196] focus-visible:outline-none sm:justify-start sm:hover:pl-2"
                        >
                            <span className="text-center transition-colors group-hover:text-white sm:text-left">
                                {item.label}
                            </span>

                            <ArrowUpRight className="size-3.5 shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ed7196]" />
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
