
"use client";

import Image from "next/image";
import Link from "next/link";

import {
    Globe2,
    MapPin,
    Languages,
    Smartphone,
} from "lucide-react";

import germanFlag from "@/assets/germanFlag.png";

const LMS_URL = "https://medcitylms.com/";
const ACADEMY_URL = "https://medcityacademy.com/";

const LANGUAGE_PROGRAM_URL = "/courses-at-medcity";

const MOBILE_APP_URL =
    "https://play.google.com/store/apps/details?id=com.medcity.overseas";

const WebsiteSwitchHorizontal = ({ onNavigate }) => {
    return (
        <div className="w-full space-y-3 px-2 py-2">

            {/* MEDCITY FAMILY */}
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 border-b border-white/10 pb-2 text-[10px] min-[380px]:text-[11px]">

    <span className="w-full text-center font-medium text-white/55">
        More from the Medcity Family:
    </span>

    <a
        href={LMS_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onNavigate?.()}
        aria-label="Visit Medcity LMS, opens in a new tab"
        title="Medcity LMS"
        className="inline-flex items-center font-bold text-logoYellow transition-colors duration-200 hover:text-white hover:underline"
    >
        <Image
            src="/assets/Medcity-lms-logo.webp"
            alt="medcity lms logo"
            width={1200}
            height={238}
            sizes="100px"
            className="h-auto w-[100px] object-contain rounded-lg bg-white p-1"
        />
    </a>

    <span className="text-white/25">|</span>

    <a
        href={ACADEMY_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onNavigate?.()}
        aria-label="Visit Medcity Academy, opens in a new tab"
        title="Medcity Academy"
        className="inline-flex items-center font-bold text-logoYellow transition-colors duration-200 hover:text-white hover:underline"
    >
        <Image
            src="/assets/Medcity-Academy-Logo.png"
            alt="medcity academy logo"
            width={350}
            height={100}
            sizes="100px"
            className="h-auto w-[100px] object-contain rounded-lg bg-white p-1"
        />
    </a>
</div>

            {/* QUICK LINKS */}
            <nav
                aria-label="Quick website links"
                className="grid w-full grid-cols-3 items-stretch gap-1.5"
            >
                <HorizontalInternalLink
                    href="/"
                    label="Study Abroad"
                    icon={Globe2}
                    active
                    iconStyle="bg-[#c01f53]/20 text-[#ff8eaf]"
                    onNavigate={onNavigate}
                />

                <HorizontalInternalLink
                    href="/branches"
                    label="Our Branches"
                    icon={MapPin}
                    iconStyle="bg-[#0466af]/20 text-[#75c5ff]"
                    onNavigate={onNavigate}
                />

                <HorizontalInternalLink
                    href={LANGUAGE_PROGRAM_URL}
                    label="Language Programs"
                    icon={Languages}
                    iconStyle="bg-[#f0a52b]/20 text-[#ffd17c]"
                    onNavigate={onNavigate}
                />

                <HorizontalExternalLink
                    href={MOBILE_APP_URL}
                    label="Download Mobile App"
                    icon={Smartphone}
                    iconStyle="bg-[#8b6be8]/20 text-[#c4b2ff]"
                    onNavigate={onNavigate}
                />

                <HorizontalInternalLink
                    href="/study-in-germany"
                    label="German Programs"
                    image={germanFlag}
                    imageAlt="German flag"
                    onNavigate={onNavigate}
                />
            </nav>
        </div>
    );
};

/* INTERNAL LINKS */
const HorizontalInternalLink = ({
    href,
    label,
    icon: Icon,
    image,
    imageAlt = "",
    active = false,
    iconStyle = "",
    onNavigate,
}) => {
    return (
        <Link
            href={href}
            aria-label={label}
            title={label}
            onClick={() => onNavigate?.()}
            className={getLinkClasses(active)}
        >
            <HorizontalLinkContent
                label={label}
                Icon={Icon}
                image={image}
                imageAlt={imageAlt}
                active={active}
                iconStyle={iconStyle}
            />
        </Link>
    );
};

/* EXTERNAL LINKS */
const HorizontalExternalLink = ({
    href,
    label,
    icon: Icon,
    iconStyle = "",
    onNavigate,
}) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label}, opens in a new tab`}
            title={label}
            onClick={() => onNavigate?.()}
            className={getLinkClasses(false)}
        >
            <HorizontalLinkContent
                label={label}
                Icon={Icon}
                iconStyle={iconStyle}
            />
        </a>
    );
};

/* LINK CONTENT */
const HorizontalLinkContent = ({
    label,
    Icon,
    image,
    imageAlt,
    active,
    iconStyle = "",
}) => {
    return (
        <>
            {image ? (
                <span className="relative z-10 flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-white/10 transition-transform duration-300 group-hover:scale-110">
                    <Image
                        src={image}
                        alt={imageAlt}
                        width={32}
                        height={32}
                        sizes="32px"
                        className="h-full w-full object-cover"
                    />
                </span>
            ) : (
                <span
                    aria-hidden="true"
                    className={`
                        relative z-10 flex size-8 shrink-0 items-center
                        justify-center rounded-full transition-all duration-300
                        group-hover:scale-110
                        ${iconStyle}
                        ${
                            active
                                ? "ring-1 ring-[#c01f53]/40"
                                : "group-hover:ring-1 group-hover:ring-white/20"
                        }
                    `}
                >
                    {Icon && <Icon size={17} strokeWidth={2.1} />}
                </span>
            )}

            <span className="relative z-10 max-w-full whitespace-normal text-center text-[10px] font-semibold leading-tight text-white/85">
                {label}
            </span>

            {active && (
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0.5 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-logoYellow shadow-[0_0_7px_rgba(247,236,34,0.75)]"
                />
            )}
        </>
    );
};

/* COMMON LINK STYLES */
const getLinkClasses = (active) => `
    group relative flex min-h-[68px] w-full min-w-0
    flex-col items-center justify-center gap-1.5
    overflow-hidden rounded-xl border px-1 py-1.5 text-center
    transition-all duration-300
    focus-visible:outline-none
    focus-visible:ring-2 focus-visible:ring-logoYellow
    focus-visible:ring-offset-2 focus-visible:ring-offset-darkPrimary

    ${
        active
            ? "border-[#c01f53]/40 bg-gradient-to-br from-[#c01f53]/20 to-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]"
            : "border-white/[0.09] bg-white/[0.045] hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.09]"
    }
`;

export default WebsiteSwitchHorizontal;
