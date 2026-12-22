import Link from "next/link";
import {
    ArrowRight,
    UserRound,
} from "lucide-react";

import FooterHeading from "./FooterHeading";

export default function FooterAbout() {
    return (
        <section
            className="
                border-t
                border-white/10
                pt-6

                md:border-l
                md:border-t-0
                md:border-white/15
                md:pl-7
                md:pt-0

                xl:px-7
            "
        >
            <FooterHeading>
                About Us
            </FooterHeading>

            <p
                className="
                    mt-4
                    max-w-sm
                    text-sm
                    leading-6
                    text-white/65
                "
            >
                Since 2012, Medcity International Overseas Corporation has supported students who aspire to study overseas and professionals building international careers.
            </p>

            <Link
                href="/login"
                className="
                    group
                    mt-4
                    inline-flex
                    min-h-10
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-primary/50
                    bg-gradient-to-r
                    from-primary
                    to-[#a90e4b]
                    px-4
                    py-2
                    text-xs
                    font-bold
                    text-white
                    shadow-[0_8px_22px_rgba(192,31,83,0.18)]
                    transition-all
                    duration-200
                    hover:-translate-y-0.5
                    hover:shadow-[0_12px_28px_rgba(192,31,83,0.28)]
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-primary
                    focus-visible:ring-offset-2
                    focus-visible:ring-offset-[#050b1b]
                "
            >
                <UserRound
                    aria-hidden="true"
                    className="size-4"
                />
                Student Login
                <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                />
            </Link>
        </section>
    );
}
