
"use client";

import Image from "next/image";
import cn from "@/lib/cn";

import Link from "next/link";

import {
    Globe2,
    Languages,
    MapPin,
    Smartphone,
} from "lucide-react";

const LMS_URL = "https://medcitylms.com/";
const ACADEMY_URL = "https://medcityacademy.com/";
const BRANCHES_URL = "https://medcityacademy.com/centers/";

const LANGUAGE_PROGRAM_URL = "/courses-at-medcity";

const MOBILE_APP_URL =
    "https://play.google.com/store/apps/details?id=com.medcity.overseas";

import germanFlag from "@/assets/germanFlag.png";

const WebsiteSwitchVertical = () => {
    return (
        <div className="flex w-16 flex-col items-center gap-3">

            <nav
                aria-label="Quick website links"
                className="relative flex w-16 flex-col items-center gap-2 rounded-r-[20px] border-y border-r border-white/80 bg-black/80 px-2 py-2.5 shadow-[13px_19px_32px_rgba(15,23,42,0.20)] backdrop-blur-xl"
            >
                {/* STUDY ABROAD */}
                <VerticalInternalLink
                    href="/"
                    label="Study Abroad"
                    icon={Globe2}
                    active
                />

                {/* BRANCHES */}
                <VerticalExternalLink
                    href={BRANCHES_URL}
                    label="Our Branches"
                    icon={MapPin}
                />

                {/* LANGUAGE PROGRAMS */}
                <VerticalInternalLink
                    href={LANGUAGE_PROGRAM_URL}
                    label="Our Language Programs"
                    icon={Languages}
                />

                {/* MOBILE APP */}
                <VerticalExternalLink
                    href={MOBILE_APP_URL}
                    label="Download Mobile App"
                    icon={Smartphone}
                />

                {/* GERMAN PROGRAMS */}
                <VerticalInternalLink
                    href="/study-in-germany"
                    label="German Programs"
                    image={germanFlag}
                />

                {/* MEDCITY FAMILY LINKS */}
                <div className="my-1 w-full border-t border-white/15 pt-3">

                    <p className="mb-2 text-center text-[8px] font-bold leading-3 text-white/60">
                        More from
                        <br />
                        Medcity Family
                    </p>

                    <div className="flex flex-col items-center gap-2">

                        <FamilyLink
                            href={LMS_URL}
                            label="Medcity LMS"
                        />

                        <FamilyLink
                            href={ACADEMY_URL}
                            label="Medcity Academy"
                        />

                    </div>
                </div>
            </nav>
        </div>
    );
};

/* =====================================================
   INTERNAL LINK
===================================================== */

const VerticalInternalLink = ({
    href,
    label,
    icon: Icon,
    image,
    active = false,
}) => {
    return (
        <Link
            href={href}
            aria-label={label}
            title={label}
            className={getLinkClasses(active)}
        >
            <VerticalLinkContent
                label={label}
                Icon={Icon}
                image={image}
                active={active}
            />
        </Link>
    );
};

/* =====================================================
   EXTERNAL LINK
===================================================== */

const VerticalExternalLink = ({
    href,
    label,
    icon: Icon,
}) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label}, opens in a new tab`}
            title={label}
            className={getLinkClasses(false)}
        >
            <VerticalLinkContent
                label={label}
                Icon={Icon}
            />
        </a>
    );
};

/* =====================================================
   LINK CONTENT
===================================================== */

const VerticalLinkContent = ({
    label,
    Icon,
    image,
    active = false,
}) => {
    return (
        <>
            {image ? (
                <span className="relative z-10 flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-white shadow-md transition-all duration-300 group-hover:scale-110">
                    <Image
                        src={image}
                        alt={`${label} flag`}
                        width={36}
                        height={36}
                        sizes="36px"
                        className="h-full w-full object-cover"
                    />
                </span>
            ) : (
                <span
                    className={cn(
                        "relative z-10 flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110",
                        active
                            ? "bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
                            : "bg-white text-primary shadow-sm group-hover:bg-primary group-hover:text-white"
                    )}
                >
                    {Icon && (
                        <Icon
                            size={21}
                            strokeWidth={2.3}
                            aria-hidden="true"
                        />
                    )}
                </span>
            )}

            <Tooltip label={label} />

            {active && (
                <span className="pointer-events-none absolute -left-2 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-logoYellow shadow-[0_0_9px_rgba(247,236,34,0.90)]" />
            )}
        </>
    );
};

/* =====================================================
   MEDCITY FAMILY LINKS
===================================================== */

const FamilyLink = ({ href, label }) => {
    const isLms = label === "Medcity LMS";

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label}, opens in a new tab`}
            title={label}
            className="
                group/family
                relative
                flex
                h-9
                w-12
                items-center
                justify-center
                rounded-xl
                border
                border-white/20
                bg-white
                text-[10px]
                font-extrabold
                tracking-wide
                text-white
                shadow-sm
                transition-all
                duration-300
                hover:scale-105
                hover:border-logoYellow/60
                hover:bg-white/20
                hover:text-logoYellow
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-logoYellow
            "
        >
            <Image
                src={
                    isLms
                        ? "/assets/Medcity-lms-logo.webp"
                        : "/assets/Medcity-Academy-Logo.png"
                }
                alt={isLms ? "medcity lms logo" : "medcity academy logo"}
                width={isLms ? 1200 : 350}
                height={isLms ? 238 : 100}
                sizes="40px"
                className="h-auto max-h-6 w-10 object-contain"
            />

            <Tooltip label={label} />
        </a>
    );
};

/* =====================================================
   TOOLTIP
===================================================== */

const Tooltip = ({ label }) => {
    return (
        <span
            role="tooltip"
            className="
                pointer-events-none
                absolute
                left-[calc(100%+12px)]
                top-1/2
                z-[9999]
                -translate-y-1/2
                translate-x-2
                whitespace-nowrap
                rounded-xl
                border
                border-white/10
                bg-slate-950
                px-3
                py-2
                text-xs
                font-semibold
                text-white
                opacity-0
                shadow-xl
                transition-all
                duration-200
                group-hover:translate-x-0
                group-hover:opacity-100
                group-focus-visible:translate-x-0
                group-focus-visible:opacity-100
            "
        >
            {label}

            <span className="absolute right-full top-1/2 -translate-y-1/2 border-[6px] border-transparent border-r-slate-950" />
        </span>
    );
};

/* =====================================================
   COMMON LINK STYLES
===================================================== */

const getLinkClasses = (active) =>
    `group relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 ${
        active
            ? "bg-darkPrimary text-white shadow-[0_6px_16px_rgba(99,26,51,0.42)]"
            : "border border-slate-100 bg-white text-primary shadow-[0_4px_12px_rgba(15,23,42,0.10)] hover:-translate-y-0.5 hover:border-primary/20 hover:bg-primary/[0.04] hover:shadow-[0_7px_18px_rgba(192,31,83,0.22)]"
    }`;

export default WebsiteSwitchVertical;
