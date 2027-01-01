import Image from "next/image";
import {
    ArrowDown,
    ArrowRight,
    BadgeCheck,
    Globe2,
    GlobeIcon,
    Handshake,
    Headphones,
    Lightbulb,
    Plane,
    Star,
} from "lucide-react";
import Link from "next/link";

import { CONTACT_WHATSAPP } from "@/lib/seoSchema";
import PreDepartureVideoCarousel from "./PreDepartureVideoCarousel";
import PreDepartureVideoGallery from "./PreDepartureVideoGallery";

const departureTips = [
    {
        icon: BadgeCheck,
        label: "Get Travel Ready",
        tone: "bg-rose-50 text-primary ring-rose-100",
    },
    {
        icon: Globe2,
        label: "Understand Your Destination",
        tone: "bg-teal-50 text-teal-700 ring-teal-100",
    },
    {
        icon: Handshake,
        label: "Adapt Easily",
        tone: "bg-amber-50 text-amber-700 ring-amber-100",
    },
    {
        icon: Star,
        label: "Make the Most of Your Experience",
        tone: "bg-violet-50 text-violet-700 ring-violet-100",
    },
];

export const metadata = {
    title: "Pre-departure Videos",
    description:
        "Watch practical pre-departure videos from Medcity Overseas and get ready for your study abroad journey.",
};

export default function PreDepartureVideosPage() {
    return (
        <>
            <section
                aria-labelledby="predeparture-heading"
                className="
                    relative
                    isolate
                    overflow-hidden
                    bg-[#040b16]
                "
            >
                <Image
                    src="/assets/pre-departure.png"
                    alt=""
                    fill
                    loading="eager"
                    sizes="100vw"
                    className="
                        pointer-events-none
                        -z-20
                        object-cover
                        object-[72%_center]
                        opacity-[0.1]
                        mix-blend-screen
                        sm:object-center
                    "
                />
                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none
                        absolute
                        inset-0
                        -z-10
                        bg-[radial-gradient(ellipse_at_17%_42%,rgba(4,102,175,0.32),transparent_38%),radial-gradient(ellipse_at_82%_44%,rgba(37,99,235,0.2),transparent_36%),radial-gradient(ellipse_at_52%_110%,rgba(247,236,34,0.05),transparent_30%),linear-gradient(125deg,#040b16_0%,#0b1c34_50%,#061226_100%)]
                    "
                />
                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none
                        absolute
                        inset-0
                        -z-10
                        bg-[radial-gradient(rgba(220,237,255,0.18)_0.75px,transparent_0.75px)]
                        [background-size:24px_24px]
                        [mask-image:linear-gradient(to_bottom,black,transparent_86%)]
                    "
                />
                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none
                        absolute
                        inset-x-0
                        bottom-0
                        z-0
                        h-px
                        bg-gradient-to-r
                        from-transparent
                        via-sky-200/30
                        to-transparent
                    "
                />

                <div
                    className="
                        relative
                        z-10
                        mx-auto
                        grid
                        w-full
                        max-w-[1440px]
                        grid-cols-1
                        items-center
                        gap-8
                        px-5
                        py-12

                        sm:px-8
                        sm:py-14

                        lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]
                        lg:gap-12
                        lg:px-12
                        lg:py-16
                    "
                >
                    <div className="flex w-full flex-col items-center text-center lg:items-start lg:text-left">
                        <div
                            className="
                                inline-flex
                                items-center
                                gap-2
                                rounded-full
                                border
                                border-sky-100/20
                                bg-slate-950/25
                                px-4
                                py-2
                                text-xs
                                font-bold
                                tracking-wide
                                text-sky-100
                                shadow-[0_10px_30px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]
                                backdrop-blur
                            "
                        >
                            <Plane
                                aria-hidden="true"
                                className="h-4 w-4 text-[var(--color-logoYellow)]"
                            />
                            Your next chapter starts here
                        </div>

                        <h1
                            id="predeparture-heading"
                            className="
                                mt-5
                                max-w-2xl
                                text-3xl
                                font-black
                                leading-[1.05]
                                tracking-tight
                                text-white

                                sm:text-4xl
                                lg:text-5xl

                                xl:text-6xl
                            "
                        >
                            Feel ready for your{" "}
                            <span className="bg-gradient-to-r from-[var(--color-logoYellow)] via-sky-200 to-secondary bg-clip-text text-transparent">
                                study abroad journey.
                            </span>
                        </h1>

                        <p
                            className="
                                mt-5
                                max-w-xl
                                text-base
                                leading-7
                                text-slate-300

                                sm:text-lg
                                sm:leading-8
                            "
                        >
                            A little preparation goes a long way. Explore practical
                            videos to feel confident, informed, and ready for the
                            adventure ahead.
                        </p>

                        <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row lg:flex-col lg:items-start xl:flex-row">
                            <a
                                href="#predeparture-library"
                                className="
                                    inline-flex
                                    min-h-12
                                    items-center
                                    justify-center
                                    gap-3
                                    rounded-xl
                                    bg-gradient-to-r
                                    from-primary
                                    to-secondary
                                    px-6
                                    py-3
                                    text-sm
                                    font-bold
                                    text-white
                                    shadow-[0_14px_34px_rgba(4,102,175,0.3)]
                                    transition
                                    duration-200
                                    hover:-translate-y-0.5
                                    hover:shadow-[0_18px_40px_rgba(4,102,175,0.4)]
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-secondary
                                    focus-visible:ring-offset-2
                                    focus-visible:ring-offset-[#061327]
                                "
                            >
                                Explore the videos
                                <ArrowDown
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />
                            </a>
                            <a
                                href={CONTACT_WHATSAPP}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Talk to a counsellor on WhatsApp"
                                className="
                                    inline-flex
                                    min-h-12
                                    items-center
                                    justify-center
                                    gap-2.5
                                    rounded-xl
                                    border
                                    border-white/20
                                    bg-white/5
                                    px-6
                                    py-3
                                    text-sm
                                    font-bold
                                    text-white
                                    shadow-sm
                                    transition
                                    duration-200
                                    hover:-translate-y-0.5
                                    hover:border-logoYellow/60
                                    hover:bg-white/10
                                    hover:shadow-md
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-secondary
                                    focus-visible:ring-offset-2
                                    focus-visible:ring-offset-[#061327]
                                "
                            >
                                <Headphones
                                    aria-hidden="true"
                                    className="h-4 w-4 text-[var(--color-logoYellow)]"
                                />
                                Talk to a counsellor
                                <ArrowRight
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />
                            </a>
                        </div>
                    </div>

                    <div className="mt-10 w-full sm:mt-12 lg:mt-0">
                        <PreDepartureVideoCarousel />
                    </div>
                </div>
            </section>

            <section
                id="predeparture-library"
                aria-labelledby="predeparture-library-heading"
                className="
                    scroll-mt-24
                    bg-gradient-to-b
                    from-[#fffafc]
                    via-[#f4f8ff]
                    to-[#fffafc]
                    px-5
                    py-14

                    sm:px-8
                    sm:py-16

                    lg:px-12
                    lg:py-20
                "
            >
                <div className="mx-auto max-w-[1320px]">
                    <div
                        className="
                            mb-8
                            flex
                            flex-col
                            gap-4

                            sm:mb-10
                            sm:flex-row
                            sm:items-end
                            sm:justify-between
                        "
                    >
                        <div className="max-w-2xl">
                            <p
                                className="
                                    mb-3
                                    text-xs
                                    font-extrabold
                                    uppercase
                                    tracking-[0.2em]
                                    text-primary
                                "
                            >
                                Before you go
                            </p>
                            <h2
                                id="predeparture-library-heading"
                                className="
                                    text-3xl
                                    font-extrabold
                                    tracking-tight
                                    text-slate-900

                                    sm:text-4xl
                                "
                            >
                                Pre-departure video library
                            </h2>
                            <p className="mt-3 text-base leading-7 text-slate-600">
                                Watch at your own pace. Choose a video to
                                open it directly on YouTube.
                            </p>
                        </div>
                    </div>

                    <PreDepartureVideoGallery />
                </div>
            </section>

            <section
                aria-labelledby="predeparture-tips-heading"
                className="bg-[#fffafc] px-5 pb-6 sm:px-8 lg:px-12"
            >
                <div className="mx-auto max-w-[1320px]">
                    <div
                        className="
                            relative
                            isolate
                            overflow-hidden
                            rounded-[1.75rem]
                            border
                            border-rose-100
                            bg-gradient-to-br
                            from-white
                            via-[#fffafd]
                            to-[#fcebf1]
                            px-5
                            py-6
                            shadow-[0_20px_60px_rgba(192,31,83,0.08)]

                            sm:px-8
                            sm:py-8

                            lg:px-10
                            lg:py-9
                        "
                    >
                        <div
                            aria-hidden="true"
                            className="
                                pointer-events-none
                                absolute
                                -right-24
                                -top-32
                                -z-10
                                size-80
                                rounded-full
                                bg-primary/10
                                blur-3xl
                            "
                        />

                        <div
                            className="
                                relative
                                grid
                                gap-6

                                lg:grid-cols-[minmax(220px,0.85fr)_2fr]
                                lg:items-center
                                lg:gap-8
                            "
                        >
                            <div
                                className="
                                    flex
                                    items-center
                                    gap-4
                                    border-b
                                    border-rose-100
                                    pb-5

                                    lg:border-b-0
                                    lg:border-r
                                    lg:pb-0
                                    lg:pr-8
                                "
                            >
                                <span
                                    aria-hidden="true"
                                    className="
                                        flex
                                        h-14
                                        w-14
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-2xl
                                        bg-white
                                        text-primary
                                        ring-1
                                        ring-rose-200
                                        shadow-[0_8px_24px_rgba(192,31,83,0.1)]

                                        sm:h-16
                                        sm:w-16
                                    "
                                >
                                    <Lightbulb className="h-7 w-7 sm:h-8 sm:w-8" />
                                </span>
                                <div>
                                    <h2
                                        id="predeparture-tips-heading"
                                        className="text-xl font-extrabold tracking-tight text-darkPrimary sm:text-2xl"
                                    >
                                        Pro Tips
                                    </h2>
                                    <p className="mt-1.5 max-w-sm text-sm leading-6 text-slate-600">
                                        Watch these videos to be well-prepared,
                                        confident, and ready for a smooth
                                        transition abroad.
                                    </p>
                                </div>
                            </div>

                            <ul
                                className="
                                    grid
                                    grid-cols-2
                                    gap-3

                                    sm:grid-cols-4
                                    sm:gap-4
                                "
                            >
                                {departureTips.map(({ icon: Icon, label, tone }) => (
                                    <li
                                        key={label}
                                        className="
                                            flex
                                            flex-col
                                            items-center
                                            gap-2
                                            rounded-2xl
                                            border
                                            border-white
                                            bg-white/80
                                            px-2
                                            py-3
                                            text-center
                                            shadow-[0_8px_24px_rgba(15,23,42,0.05)]
                                            transition
                                            duration-200
                                            hover:-translate-y-0.5
                                            hover:shadow-[0_12px_28px_rgba(15,23,42,0.09)]
                                        "
                                    >
                                        <span
                                            aria-hidden="true"
                                            className={`
                                                flex
                                                h-11
                                                w-11
                                                items-center
                                                justify-center
                                                rounded-2xl
                                                ring-1
                                                ${tone}
                                            `}
                                        >
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="max-w-32 text-xs font-bold leading-5 text-slate-800 sm:text-sm">
                                            {label}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section
                aria-labelledby="predeparture-questions-heading"
                className="
                    bg-[#fffafc]
                    px-5
                    pb-14
                    pt-4

                    sm:px-8
                    sm:pb-20

                    lg:px-12
                "
            >
                <div className="mx-auto max-w-[1320px]">
                    <div
                        className="
                            relative
                            isolate
                            overflow-hidden
                            rounded-[1.75rem]
                            bg-gradient-to-br
                            from-[#071a33]
                            via-[#0b2f63]
                            to-[#123b73]
                            px-6
                            py-9
                            shadow-[0_24px_70px_rgba(7,26,51,0.28)]
                            ring-1
                            ring-white/15

                            sm:px-9
                            sm:py-11

                            lg:px-12
                            lg:py-12
                        "
                    >
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 z-0 opacity-80"
                            style={{
                                backgroundImage:
                                    "radial-gradient(ellipse at 82% 18%, rgba(96, 165, 250, 0.3), transparent 38%), radial-gradient(ellipse at 8% 100%, rgba(14, 165, 233, 0.2), transparent 42%)",
                            }}
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 z-0 opacity-25"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle, rgba(219, 234, 254, 0.4) 1px, transparent 1.35px)",
                                backgroundSize: "24px 24px",
                                maskImage:
                                    "linear-gradient(90deg, transparent 0%, #000 42%, #000 100%)",
                                WebkitMaskImage:
                                    "linear-gradient(90deg, transparent 0%, #000 42%, #000 100%)",
                            }}
                        />
                        <div
                            aria-hidden="true"
                            className="
                                pointer-events-none
                                absolute
                                right-5
                                top-1/2
                                z-0
                                hidden
                                -translate-y-1/2
                                items-center
                                justify-center
                                sm:flex
                                md:right-8
                                lg:right-12
                            "
                        >
                            <div
                                className="
                                    relative
                                    flex
                                    size-44
                                    items-center
                                    justify-center
                                    md:size-52
                                    lg:size-60
                                "
                            >
                                <span
                                    className="
                                        absolute
                                        inset-4
                                        rounded-full
                                        bg-gradient-to-br
                                        from-white/25
                                        via-primary/30
                                        to-[#071a33]/35
                                        shadow-[inset_0_1px_18px_rgba(255,255,255,0.22),0_16px_50px_rgba(7,26,51,0.22)]
                                        ring-1
                                        ring-white/30
                                    "
                                />
                                <span
                                    className="
                                        absolute
                                        inset-x-0
                                        top-1/2
                                        h-[34%]
                                        -translate-y-1/2
                                        rotate-[-15deg]
                                        rounded-[50%]
                                        border
                                        border-dashed
                                        border-white/35
                                    "
                                />
                                <span
                                    className="
                                        absolute
                                        left-1/2
                                        top-1/2
                                        h-[74%]
                                        w-[38%]
                                        -translate-x-1/2
                                        -translate-y-1/2
                                        rounded-[50%]
                                        border
                                        border-white/30
                                    "
                                />
                                <GlobeIcon
                                    className="
                                        relative
                                        z-10
                                        h-32
                                        w-32
                                        text-white/90
                                        drop-shadow-[0_4px_12px_rgba(7,26,51,0.35)]

                                        md:h-40
                                        md:w-40

                                        lg:h-48
                                        lg:w-48
                                    "
                                    strokeWidth={1.15}
                                />
                                <span
                                    className="
                                        absolute
                                        right-10
                                        top-9
                                        z-20
                                        h-2.5
                                        w-2.5
                                        rounded-full
                                        bg-rose-100
                                        shadow-[0_0_16px_rgba(255,255,255,0.9)]

                                        lg:right-12
                                        lg:top-12
                                    "
                                />
                            </div>
                        </div>
                        <div
                            aria-hidden="true"
                            className="
                                pointer-events-none
                                absolute
                                -right-10
                                top-1/2
                                z-0
                                -translate-y-1/2
                                text-white/[0.12]
                            "
                        >
                            <span
                                className="
                                    block
                                    h-56
                                    w-56
                                    rounded-full
                                    bg-[#60a5fa]/20
                                    blur-3xl

                                    sm:h-72
                                    sm:w-72
                                "
                            />
                        </div>
                        <div
                            aria-hidden="true"
                            className="
                                pointer-events-none
                                absolute
                                right-[36%]
                                top-9
                                hidden
                                rotate-12
                                text-white/70

                                sm:block
                            "
                        >
                            <Plane className="h-8 w-8" />
                        </div>
                        <div
                            aria-hidden="true"
                            className="
                                pointer-events-none
                                absolute
                                right-[40%]
                                top-20
                                hidden
                                h-20
                                w-28
                                rotate-[-25deg]
                                rounded-full
                                border-b-2
                                border-dashed
                                border-white/35

                                sm:block
                            "
                        />

                        <div className="relative max-w-2xl sm:max-w-[65%] lg:max-w-2xl">
                            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-rose-200">
                                We’re here to help
                            </p>
                            <h2
                                id="predeparture-questions-heading"
                                className="
                                    text-3xl
                                    font-extrabold
                                    tracking-tight
                                    text-white

                                    sm:text-4xl
                                "
                            >
                                Have More Questions?
                            </h2>
                            <p className="mt-3 max-w-xl text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
                                Our expert counsellors are here to help you
                                with any queries about your study abroad journey.
                            </p>

                            <Link
                                href="/contact-us"
                                className="
                                    group
                                    mt-6
                                    inline-flex
                                    min-h-12
                                    items-center
                                    justify-center
                                    gap-2.5
                                    rounded-xl
                                    bg-white
                                    px-5
                                    py-3
                                    text-sm
                                    font-extrabold
                                    text-primary
                                    shadow-[0_10px_28px_rgba(8,19,40,0.2)]
                                    transition
                                    hover:-translate-y-0.5
                                    hover:bg-rose-50
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-white
                                    focus-visible:ring-offset-2
                                    focus-visible:ring-offset-primary
                                "
                            >
                                <Headphones
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />
                                Contact Us
                                <ArrowRight
                                    aria-hidden="true"
                                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
