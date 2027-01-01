"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

import styles from "./PreDepartureVideoCarousel.module.css";
import { PREDEPARTURE_VIDEO_IDS } from "./predepartureVideoData";

const CARD_POSITIONS = [-1, 0, 1];

function VideoCard({ videoId, index, position, slideDirection }) {
    const [quality, setQuality] = useState("maxresdefault");
    const number = String(index + 1).padStart(2, "0");

    return (
        <li
            className={styles.card}
            data-position={position}
            data-slide-direction={slideDirection > 0 ? "next" : "previous"}
            aria-label={`Video ${number}`}
        >
            <a
                href={`https://www.youtube.com/shorts/${videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch pre-departure video ${number} on YouTube (opens in a new tab)`}
                className={styles.cardLink}
            >
                <Image
                    src={`https://img.youtube.com/vi/${videoId}/${quality}.jpg`}
                    alt=""
                    fill
                    loading="eager"
                    fetchPriority={position === 0 ? "high" : "auto"}
                    unoptimized
                    onError={() => {
                        if (quality !== "hqdefault") {
                            setQuality("hqdefault");
                        }
                    }}
                    className={styles.thumbnail}
                />
                <span aria-hidden="true" className={styles.cardShade} />
                <span aria-hidden="true" className={styles.cardPlay}>
                    <Play fill="currentColor" />
                </span>
                <span className={styles.cardCaption}>
                    Watch video {number}
                </span>
            </a>
        </li>
    );
}

export default function PreDepartureVideoCarousel() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [slideDirection, setSlideDirection] = useState(1);
    const [isHovered, setIsHovered] = useState(false);
    const [hasFocus, setHasFocus] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        const updatePreference = () => {
            setPrefersReducedMotion(mediaQuery.matches);
        };

        updatePreference();
        mediaQuery.addEventListener("change", updatePreference);

        return () => {
            mediaQuery.removeEventListener("change", updatePreference);
        };
    }, []);

    useEffect(() => {
        if (isHovered || hasFocus || prefersReducedMotion) {
            return undefined;
        }

        const timer = window.setInterval(() => {
            setSlideDirection(1);
            setActiveIndex((index) => (index + 1) % PREDEPARTURE_VIDEO_IDS.length);
        }, 5200);

        return () => {
            window.clearInterval(timer);
        };
    }, [hasFocus, isHovered, prefersReducedMotion]);

    const moveCarousel = (direction) => {
        setSlideDirection(direction);
        setActiveIndex((index) => (
            index + direction + PREDEPARTURE_VIDEO_IDS.length
        ) % PREDEPARTURE_VIDEO_IDS.length);
    };

    return (
        <aside
            aria-labelledby="predeparture-carousel-heading"
            className={styles.carousel}
        >
            <h2 id="predeparture-carousel-heading" className="sr-only">
                Pre-departure video previews
            </h2>
            <div
                className={styles.stage}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onFocusCapture={() => setHasFocus(true)}
                onBlurCapture={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                        setHasFocus(false);
                    }
                }}
            >
                <span aria-hidden="true" className={styles.animatedBorder} />
                <div className={styles.stageHeader} aria-hidden="true">
                    <span className="text-logoYellow">PRE-DEPARTURE VIDEOS</span>
                    <span className={styles.autoLabel}>
                        <span className={styles.autoDot} />
                        <span className={styles.autoDot} />
                        <span className={styles.autoDot} />
                    </span>
                </div>

                <div
                    className={styles.trackViewport}
                    role="region"
                    aria-label="Pre-departure video previews"
                    aria-roledescription="carousel"
                >
                    <ul className={styles.track}>
                        {CARD_POSITIONS.map((position) => {
                            const index = (
                                activeIndex + position + PREDEPARTURE_VIDEO_IDS.length
                            ) % PREDEPARTURE_VIDEO_IDS.length;

                            return (
                                <VideoCard
                                    key={`${position}-${PREDEPARTURE_VIDEO_IDS[index]}`}
                                    videoId={PREDEPARTURE_VIDEO_IDS[index]}
                                    index={index}
                                    position={position}
                                    slideDirection={slideDirection}
                                />
                            );
                        })}
                    </ul>
                </div>

                <button
                    type="button"
                    aria-label="Show previous videos"
                    onClick={() => moveCarousel(-1)}
                    className={`${styles.control} ${styles.previous}`}
                >
                    <ChevronLeft aria-hidden="true" />
                </button>
                <button
                    type="button"
                    aria-label="Show next videos"
                    onClick={() => moveCarousel(1)}
                    className={`${styles.control} ${styles.next}`}
                >
                    <ChevronRight aria-hidden="true" />
                </button>
            </div>
        </aside>
    );
}
