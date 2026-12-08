
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    Sparkles,
} from "lucide-react";

import HeroVideo from "./HeroVideo";
import HeroSocialLinks from "./HeroSocialLinks";

const heroSlides = [
    {
        eyebrow: "Guidance for your next chapter",
        title: "Study abroad",
        highlight: "with confidence.",
        description:
            "Personal guidance to match your goals with the right country, course and university.",
        accent: "Explore possibilities. Build your future.",
    },
    {
        eyebrow: "Find the path that fits you",
        title: "Find your place",
        highlight: "in the world.",
        description:
            "Make your next move with application, scholarship and student visa support.",
        accent: "Your dream destination starts here.",
    },
    {
        eyebrow: "Support beyond the acceptance letter",
        title: "From first plan",
        highlight: "to first flight.",
        description:
            "From your first application to departure day, our counsellors keep you moving forward.",
        accent: "Every step. Every milestone. Together.",
    },
];

export default function Carousel() {
    const sectionRef = useRef(null);
    const [activeSlide, setActiveSlide] = useState(0);
    const [prefersReducedMotion, setPrefersReducedMotion] =
        useState(false);

    // Accessibility: respect reduced motion preference
    useEffect(() => {
        const media = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const update = () => setPrefersReducedMotion(media.matches);

        update();
        media.addEventListener("change", update);

        return () => media.removeEventListener("change", update);
    }, []);

    // Scroll-controlled slides
    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        let ticking = false;

        const updateSlide = () => {
            const rect = section.getBoundingClientRect();
            const distance =
                section.offsetHeight - window.innerHeight;

            if (distance > 0) {
                const progress = Math.min(
                    1,
                    Math.max(0, -rect.top / distance)
                );

                const next = Math.min(
                    heroSlides.length - 1,
                    Math.floor(progress * heroSlides.length)
                );

                setActiveSlide((current) =>
                    current === next ? current : next
                );
            }

            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateSlide);
                ticking = true;
            }
        };

        updateSlide();

        window.addEventListener("scroll", onScroll, {
            passive: true,
        });
        window.addEventListener("resize", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    // Navigate using the slide controls
    const showSlide = (index) => {
        const section = sectionRef.current;
        if (!section) return;

        const safeIndex = Math.max(
            0,
            Math.min(heroSlides.length - 1, index)
        );

        const sectionTop =
            section.getBoundingClientRect().top + window.scrollY;

        const distance =
            section.offsetHeight - window.innerHeight;

        const target =
            sectionTop +
            distance * (safeIndex / heroSlides.length);

        window.scrollTo({
            top: target,
            behavior: prefersReducedMotion ? "instant" : "smooth",
        });
    };

    const currentSlide = heroSlides[activeSlide];

    return (
        <section
            ref={sectionRef}
            id="hero-section"
            aria-label="Study abroad hero carousel"
            aria-roledescription="carousel"
            className="relative h-[300svh] bg-[#080b18]"
        >
            <div
                className="
                    sticky top-0 isolate
                    h-[100svh] min-h-[560px]
                    w-full overflow-hidden
                    bg-[#080b18]
                "
            >
                {/* Background video */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <HeroVideo />
                </div>

                {/* Lighter overlay to preserve video visibility */}
                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute inset-0 z-10
                        bg-gradient-to-r
                        from-[#080b18]/75
                        via-[#080b18]/40
                        to-[#080b18]/10
                    "
                />

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute inset-0 z-10
                        bg-gradient-to-t
                        from-[#080b18]/50
                        via-transparent
                        to-[#080b18]/15
                    "
                />

                {/* Brand glow */}
                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute
                        -left-40 top-1/4 z-10
                        size-[380px] rounded-full
                        bg-[#c01f53]/20 blur-[120px]
                    "
                />

                {/* Progress line */}
                <div className="absolute left-0 right-0 top-0 z-40 h-[3px] bg-white/15">
                    <div
                        className="
                            h-full bg-gradient-to-r
                            from-[#c01f53] via-[#e74778]
                            to-[#f0ea2c]
                            transition-all duration-500
                        "
                        style={{
                            width: `${
                                ((activeSlide + 1) /
                                    heroSlides.length) *
                                100
                            }%`,
                        }}
                    />
                </div>

                {/* Main content */}
                <div className="relative z-20 flex h-full items-center">
                    <div
                        className="
                            mx-auto w-full max-w-[1440px]
                            px-5 sm:px-10
                            lg:px-16 xl:px-24
                        "
                    >
                        <div className="max-w-3xl">
                            <div
                                key={activeSlide}
                                role="group"
                                aria-roledescription="slide"
                                aria-label={`${activeSlide + 1} of ${heroSlides.length}`}
                                aria-live="off"
                                className={
                                    prefersReducedMotion
                                        ? ""
                                        : "home-hero-story"
                                }
                            >
                                {/* Eyebrow */}
                                <div
                                    className="
                                        inline-flex max-w-full
                                        items-center gap-2.5
                                        rounded-full
                                        border border-white/20
                                        bg-[#101020]/45
                                        px-3.5 py-2
                                        backdrop-blur-lg
                                    "
                                >
                                    <span
                                        className="
                                            flex size-7 shrink-0
                                            items-center justify-center
                                            rounded-full
                                            bg-[#c01f53]/30
                                            text-[#f0ea2c]
                                        "
                                    >
                                        <Sparkles size={15} />
                                    </span>

                                    <span
                                        className="
                                            text-[9px] font-extrabold
                                            uppercase tracking-[0.13em]
                                            text-white sm:text-[11px]
                                        "
                                    >
                                        {currentSlide.eyebrow}
                                    </span>
                                </div>

                                {/* Main heading */}
                                <h1
                                    className="
                                        mt-6 max-w-3xl
                                        font-nunito font-bold
                                        text-[clamp(2.45rem,5.5vw,5.2rem)]
                                        leading-[1.08]
                                        tracking-[-0.045em]
                                        text-white
                                    "
                                >
                                    <span className="block">
                                        {currentSlide.title}
                                    </span>

                                    <span
                                        className="
                                            mt-1 block
                                            bg-gradient-to-r
                                            from-[#f0ea2c]
                                            via-[#ffb7cf]
                                            to-[#e74778]
                                            bg-clip-text
                                            text-transparent
                                        "
                                    >
                                        {currentSlide.highlight}
                                    </span>
                                </h1>

                                {/* Description */}
                                <p
                                    className="
                                        mt-5 max-w-lg
                                        text-[13px] leading-6
                                        text-white/90
                                        sm:text-base sm:leading-7
                                        lg:text-[17px]
                                    "
                                >
                                    {currentSlide.description}
                                </p>

                                {/* Accent */}
                                <div
                                    className="
                                        mt-5 flex items-center gap-3
                                        text-[11px] font-bold
                                        tracking-wide text-[#f0ea2c]
                                        sm:text-sm
                                    "
                                >
                                    <span className="h-[2px] w-7 rounded-full bg-[#c01f53]" />
                                    {currentSlide.accent}
                                </div>

                                {/* CTA buttons */}
                                <div
                                    className="
                                        mt-7 flex flex-wrap
                                        items-center gap-3
                                        sm:mt-9 sm:gap-4
                                    "
                                >
                                    <Link
                                        href="/contact-us"
                                        className="
                                            group inline-flex
                                            min-h-12 items-center
                                            justify-center gap-3
                                            rounded-xl
                                            bg-gradient-to-r
                                            from-[#c01f53]
                                            to-[#e74778]
                                            px-5 py-3
                                            text-xs font-extrabold
                                            text-white
                                            shadow-[0_12px_30px_rgba(192,31,83,0.35)]
                                            transition-all duration-300
                                            hover:-translate-y-1
                                            hover:shadow-[0_18px_38px_rgba(192,31,83,0.45)]
                                            focus-visible:outline-none
                                            focus-visible:ring-2
                                            focus-visible:ring-[#f0ea2c]
                                            sm:min-h-14 sm:px-7
                                            sm:text-sm
                                        "
                                    >
                                        Get free counselling

                                        <ArrowUpRight
                                            size={17}
                                            className="
                                                transition-transform
                                                duration-300
                                                group-hover:translate-x-1
                                                group-hover:-translate-y-1
                                            "
                                        />
                                    </Link>

                                    <a
                                        href="#study-abroad-steps"
                                        className="
                                            inline-flex min-h-12
                                            items-center justify-center
                                            gap-2 rounded-xl
                                            border border-white/30
                                            bg-white/10
                                            px-5 py-3
                                            text-xs font-bold
                                            text-white
                                            backdrop-blur-md
                                            transition-all duration-300
                                            hover:border-[#f0ea2c]
                                            hover:bg-white/20
                                            sm:min-h-14 sm:px-6
                                            sm:text-sm
                                        "
                                    >
                                        How we guide you
                                        <ArrowUpRight size={16} />
                                    </a>
                                </div>
                            </div>

                            {/* Bottom navigation */}
                            <div
                                className="
                                    mt-8 flex max-w-3xl
                                    flex-wrap items-center
                                    justify-between gap-4
                                    border-t border-white/20
                                    pt-5 sm:mt-10 sm:pt-6
                                "
                            >
                                {/* Slide indicators */}
                                <div
                                    role="group"
                                    aria-label="Choose a hero slide"
                                    className="flex items-center gap-2.5"
                                >
                                    {heroSlides.map((slide, index) => (
                                        <button
                                            key={slide.title}
                                            type="button"
                                            aria-label={`Go to slide ${index + 1}`}
                                            aria-pressed={
                                                index === activeSlide
                                            }
                                            onClick={() =>
                                                showSlide(index)
                                            }
                                            className="
                                                flex min-h-9
                                                items-center py-2
                                                focus-visible:outline-none
                                                focus-visible:ring-2
                                                focus-visible:ring-[#f0ea2c]
                                            "
                                        >
                                            <span
                                                className={`
                                                    h-1.5 rounded-full
                                                    transition-all duration-500
                                                    ${
                                                        index === activeSlide
                                                            ? "w-10 bg-[#f0ea2c]"
                                                            : "w-5 bg-white/40 hover:bg-white/80"
                                                    }
                                                `}
                                            />
                                        </button>
                                    ))}
                                </div>

                                {/* Previous / next */}
                                <div className="flex items-center gap-2">
                                    <span className="mr-2 text-[11px] font-extrabold tracking-widest text-white/85 sm:text-xs">
                                        {String(activeSlide + 1).padStart(2, "0")}
                                        <span className="mx-1.5 text-white/40">/</span>
                                        {String(heroSlides.length).padStart(2, "0")}
                                    </span>

                                    <button
                                        type="button"
                                        aria-label="Previous slide"
                                        disabled={activeSlide === 0}
                                        onClick={() =>
                                            showSlide(activeSlide - 1)
                                        }
                                        className="
                                            flex size-9 items-center
                                            justify-center rounded-full
                                            border border-white/25
                                            bg-white/10 text-white
                                            transition hover:bg-white/25
                                            hover:border-[#f0ea2c]
                                            disabled:cursor-not-allowed
                                            disabled:opacity-30
                                            sm:size-11
                                        "
                                    >
                                        <ChevronLeft size={19} />
                                    </button>

                                    <button
                                        type="button"
                                        aria-label="Next slide"
                                        disabled={
                                            activeSlide ===
                                            heroSlides.length - 1
                                        }
                                        onClick={() =>
                                            showSlide(activeSlide + 1)
                                        }
                                        className="
                                            flex size-9 items-center
                                            justify-center rounded-full
                                            border border-white/25
                                            bg-white/10 text-white
                                            transition hover:bg-white/25
                                            hover:border-[#f0ea2c]
                                            disabled:cursor-not-allowed
                                            disabled:opacity-30
                                            sm:size-11
                                        "
                                    >
                                        <ChevronRight size={19} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div
                    className="
                        pointer-events-none absolute
                        bottom-5 left-1/2 z-30
                        hidden -translate-x-1/2
                        flex-col items-center gap-2
                        sm:flex
                    "
                >
                    <span
                        className="
                            text-[9px] font-extrabold
                            uppercase tracking-[0.25em]
                            text-white/75
                        "
                    >
                        Scroll to explore
                    </span>

                    <div
                        className="
                            flex h-8 w-5 justify-center
                            rounded-full border border-white/50
                            p-1
                        "
                    >
                        <span className="h-2 w-1 rounded-full bg-[#f0ea2c] animate-bounce" />
                    </div>
                </div>

                <HeroSocialLinks />
            </div>
        </section>
    );
}
