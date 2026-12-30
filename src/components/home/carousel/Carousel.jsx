
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    Sparkles,
} from "lucide-react";

import HeroVideo from "./HeroVideo";
import HeroSocialLinks from "./HeroSocialLinks";
import TrustedUsersBadge from "./TrustedUsersBadge";
import WorldMapSection from "./WorldMapSection";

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
    const activeSlideRef = useRef(0);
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

    // One wheel gesture or swipe moves one slide. The hero only takes over
    // scrolling while it sits fully at the top of the window; anywhere else
    // the page scrolls normally. Past the first or last slide the gesture
    // scrolls the page, except for the tail of the same gesture that just
    // changed slide (trackpad momentum), which is held back so one flick
    // does not change a slide and then fling the page down.
    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const SLIDE_LOCK_MS = 650;
        const NEW_GESTURE_GAP_MS = 180;

        let lockedUntil = 0;
        let lastWheelAt = 0;
        let lastWheelSize = 0;
        let heldGesture = false;
        let touchStartY = null;
        let touchMovedSlide = false;

        const heroAtTop = () =>
            section.getBoundingClientRect().top >= -2;

        const canMove = (direction) => {
            const next = activeSlideRef.current + direction;
            return next >= 0 && next < heroSlides.length;
        };

        const move = (direction) => {
            activeSlideRef.current += direction;
            setActiveSlide(activeSlideRef.current);
            lockedUntil = performance.now() + SLIDE_LOCK_MS;
        };

        const handleWheel = (event) => {
            if (event.ctrlKey || event.deltaY === 0) return;

            const now = performance.now();
            const size = Math.abs(event.deltaY);
            // A pause, or a sudden jump in speed, starts a new gesture;
            // anything else is the same swipe still running (momentum).
            const newGesture =
                now - lastWheelAt > NEW_GESTURE_GAP_MS ||
                size > lastWheelSize * 2 + 4;
            lastWheelAt = now;
            lastWheelSize = size;

            if (newGesture) heldGesture = false;

            if (!heroAtTop()) return;

            if (now < lockedUntil || heldGesture) {
                event.preventDefault();
                return;
            }

            const direction = event.deltaY > 0 ? 1 : -1;
            if (!canMove(direction)) return;

            event.preventDefault();
            heldGesture = true;
            move(direction);
        };

        const handleTouchStart = (event) => {
            touchStartY =
                event.touches.length === 1
                    ? event.touches[0].clientY
                    : null;
            touchMovedSlide = false;
        };

        const handleTouchMove = (event) => {
            if (event.touches.length !== 1 || touchStartY === null) return;

            // A swipe that already changed slide keeps the page still
            // until the finger lifts.
            if (touchMovedSlide) {
                event.preventDefault();
                return;
            }

            if (!heroAtTop()) return;

            const delta = touchStartY - event.touches[0].clientY;
            if (Math.abs(delta) < 8) return;

            const direction = delta > 0 ? 1 : -1;
            if (!canMove(direction)) return;

            event.preventDefault();

            if (
                Math.abs(delta) < 42 ||
                performance.now() < lockedUntil
            ) {
                return;
            }

            touchMovedSlide = true;
            move(direction);
        };

        const handleTouchEnd = () => {
            touchStartY = null;
            touchMovedSlide = false;
        };

        section.addEventListener("wheel", handleWheel, { passive: false });
        section.addEventListener("touchstart", handleTouchStart, {
            passive: true,
        });
        section.addEventListener("touchmove", handleTouchMove, {
            passive: false,
        });
        section.addEventListener("touchend", handleTouchEnd, {
            passive: true,
        });
        section.addEventListener("touchcancel", handleTouchEnd, {
            passive: true,
        });

        return () => {
            section.removeEventListener("wheel", handleWheel);
            section.removeEventListener("touchstart", handleTouchStart);
            section.removeEventListener("touchmove", handleTouchMove);
            section.removeEventListener("touchend", handleTouchEnd);
            section.removeEventListener("touchcancel", handleTouchEnd);
        };
    }, []);

    // Keep slide changes inside the one-viewport hero.
    const showSlide = (index) => {
        const safeIndex = Math.max(
            0,
            Math.min(heroSlides.length - 1, index)
        );
        activeSlideRef.current = safeIndex;
        setActiveSlide(safeIndex);
    };

    const currentSlide = heroSlides[activeSlide];

    return (
        <section
            ref={sectionRef}
            id="hero-section"
            aria-label="Study abroad hero carousel"
            aria-roledescription="carousel"
            className="home-hero-viewport relative bg-[#080b18]"
        >
            <div
                className="
                    relative isolate h-full min-h-0
                    w-full overflow-hidden
                    bg-[#080b18]
                "
            >
                {/* Background video */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <HeroVideo />
                </div>

                {/* Layered contrast keeps the video visible behind the copy. */}
                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute inset-0 z-10
                        bg-gradient-to-r
                        from-[#000000]/71
                        via-[#000000]/75
                        to-[#07111f]/10
                    "
                />

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute inset-0 z-10
                        bg-gradient-to-t
                        from-[#07111f]/55
                        via-transparent
                        to-[#07111f]/15
                    "
                />

                {/* Brand glow */}
                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute
                        -left-40 top-1/4 z-10
                        size-[380px] rounded-full
                        bg-[#c01f53]/25 blur-[120px]
                    "
                />

                {/* Animated destination map on the open side of the hero. */}
                <div className="home-hero-map absolute inset-y-0 right-0 z-[15] hidden w-[54%] items-center justify-center xl:flex">
                    <div className="aspect-[2/1] w-full max-w-[960px] opacity-80">
                        <WorldMapSection />
                    </div>
                </div>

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
                <div className="home-hero-content relative z-20 flex h-full items-center">
                    <div
                        className="
                            mx-auto w-full max-w-[1600px]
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
                                        home-hero-eyebrow inline-flex max-w-full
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
                                        home-hero-title mt-4 max-w-3xl
                                        font-nunito font-bold
                                        text-[clamp(2rem,6.6vw,4.8rem)]
                                        leading-[1.04]
                                        tracking-[-0.045em]
                                        text-white
                                    "
                                >
                                    <span className="block">
                                        {currentSlide.title}
                                    </span>

                                    <span
                                        className="
                                            home-hero-highlight mt-1 block
                                            bg-gradient-to-r
                                            from-[#fff4a3]
                                            via-[#fc3d73]
                                            to-[#f7c96b]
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
                                        home-hero-description mt-3 max-w-lg
                                        text-sm leading-6
                                        text-white/90
                                        sm:mt-5 sm:text-base sm:leading-7
                                        lg:text-[17px]
                                    "
                                >
                                    {currentSlide.description}
                                </p>

                                {/* Accent */}
                                <div
                                    className="
                                        home-hero-accent mt-3 flex items-center gap-3
                                        text-[11px] font-bold
                                        tracking-wide text-[#f0ea2c]
                                        sm:mt-5 sm:text-sm
                                    "
                                >
                                    <span className="h-[2px] w-7 rounded-full bg-[#c01f53]" />
                                    {currentSlide.accent}
                                </div>

                                {/* CTA buttons */}
                                <div
                                    className="
                                        home-hero-actions mt-5 flex flex-col
                                        items-stretch gap-2.5
                                        min-[480px]:flex-row
                                        min-[480px]:items-center
                                        min-[480px]:gap-3
                                        sm:mt-8 sm:gap-4
                                    "
                                >
                                    <Link
                                        href="/contact-us"
                                        className="
                                            group inline-flex
                                            w-full min-h-11 items-center
                                            justify-center gap-3
                                            rounded-xl
                                            bg-gradient-to-r
                                            from-[#c01f53]
                                            to-[#e74778]
                                            px-4 py-2.5
                                            text-xs font-extrabold
                                            text-white
                                            shadow-[0_12px_30px_rgba(192,31,83,0.35)]
                                            transition-all duration-300
                                            hover:-translate-y-1
                                            hover:shadow-[0_18px_38px_rgba(192,31,83,0.45)]
                                            focus-visible:outline-none
                                            focus-visible:ring-2
                                            focus-visible:ring-[#f0ea2c]
                                            min-[480px]:w-auto
                                            sm:min-h-14 sm:px-7
                                            sm:text-sm
                                        "
                                    >
                                        Talk to Our Experts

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
                                            inline-flex w-full min-h-11
                                            items-center justify-center
                                            gap-2 rounded-xl
                                            border border-white/30
                                            bg-white/10
                                            px-4 py-2.5
                                            text-xs font-bold
                                            text-white
                                            backdrop-blur-md
                                            transition-all duration-300
                                            hover:border-[#f0ea2c]
                                            hover:bg-white/20
                                            min-[480px]:w-auto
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
                                    home-hero-navigation mt-5 flex max-w-3xl
                                    flex-wrap items-center
                                    justify-start gap-4
                                    border-t border-white/20
                                    pt-4 sm:mt-8 sm:pt-5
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

                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div
                    className="
                        pointer-events-none absolute
                        home-hero-scroll-indicator bottom-5 left-1/2 z-30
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
                <TrustedUsersBadge />
            </div>
        </section>
    );
}
