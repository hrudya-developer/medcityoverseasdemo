import Image from "next/image";
import Link from "next/link";
import { GraduationCap, MoveRight } from "lucide-react";

import logo from "@/assets/logo.png";
import FooterServiceIcons from "./FooterServiceIcons";

export default function FooterBrand() {
    return (
        <div className="flex w-full flex-col items-center gap-8 text-center lg:items-start lg:text-left lg:max-w-md">
            {/* Left block: Logo + Description */}
            <div className="flex w-full flex-col items-center lg:items-start">
                <Link
                    href="/"
                    aria-label="Medcity Study Abroad home"
                    className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c01f53]"
                >
                    <Image
                        src={logo}
                        alt="Medcity International Overseas Corporation"
                        className="h-auto w-32 sm:w-36"
                        sizes="144px"
                        priority
                    />
                </Link>

                {/* Accent */}
                <div className="mt-4 flex items-center justify-center gap-2 lg:justify-start">
                    <span className="h-[2px] w-8 rounded-full bg-[#c01f53]" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/50">
                        Your Global Journey
                    </span>
                </div>

                {/* Description */}
                <p className="mt-3 max-w-[340px] text-[13px] leading-7 text-white/55">
                    Supporting students and professionals with overseas
                    education, career and migration opportunities. Your journey
                    to a brighter future starts here.
                </p>

                <FooterServiceIcons />

                <Link
                    href="/login"
                    className="group mt-6 inline-flex min-h-10 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-[#c01f53]/50 hover:bg-[#c01f53] hover:shadow-xl hover:shadow-[#c01f53]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c01f53] lg:mt-7"
                >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-[#c01f53]/15 transition-colors group-hover:bg-white/15">
                        <GraduationCap className="size-4 text-[#ed7196] group-hover:text-white" />
                    </span>

                    Student Login

                    <MoveRight className="size-4 text-white/50 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white" />
                </Link>

                <Image
                    src="/assets/worldmap.png"
                    alt=""
                    width={320}
                    height={120}
                    className="mt-4 h-auto w-full max-w-[320px] object-contain opacity-70"
                />
            </div>
        </div>
    );
}
