
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, ArrowUpRight } from "lucide-react";

import logo from "@/assets/logo.png";
import FooterServiceIcons from "./FooterServiceIcons";

export default function FooterBrand() {
    return (
        <div
            className="
                flex w-full flex-col
                items-center text-center
                2xl:items-start 2xl:text-left
                2xl:pr-7
            "
        >
            {/* Logo */}
            <Link
                href="/"
                aria-label="Medcity Study Abroad home"
                className="
                    inline-flex rounded-md
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-primary
                    focus-visible:ring-offset-4
                    focus-visible:ring-offset-[#050b1b]
                "
            >
                <Image
                    src={logo}
                    alt="Medcity International Overseas Corporation"
                    className="
                        h-auto w-40
                        sm:w-44
                        2xl:w-48
                    "
                    sizes="
                        (max-width: 640px) 160px,
                        (max-width: 1280px) 176px,
                        192px
                    "
                />
            </Link>

           

            {/* Description */}
            <p
                className="
                    mt-4 w-full max-w-sm
                    text-sm leading-6
                    text-white/65
                "
            >
                Supporting students and professionals with overseas
                education, career and migration opportunities.
            </p>

            {/* Service icons */}
            <div className="mt-5">
                <FooterServiceIcons />
            </div>
             {/* Student Login */}
            <Link
                href="/login"
                className="
                    group mt-10
                    inline-flex min-h-11
                    items-center justify-center
                    gap-2 rounded-xl
                    bg-white
                    px-5 py-2.5
                    text-sm font-semibold
                    text-darkPrimary
                    shadow-lg shadow-[#e60067]/20
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:shadow-xl
                    hover:shadow-[#e60067]/30
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#e60067]
                    focus-visible:ring-offset-2
                    focus-visible:ring-offset-[#070D20]
                "
            >
                <GraduationCap className="size-4" />

                <span>Student Login</span>

                <ArrowUpRight
                    className="
                        size-4 opacity-70
                        transition-transform
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                    "
                />
            </Link>
        </div>
    );
}
