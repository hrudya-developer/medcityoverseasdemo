"use client";

import Image from "next/image";
import {
    useEffect,
    useState,
} from "react";
import {
    ChevronDown,
    ChevronUp,
    Play,
} from "lucide-react";
import { PREDEPARTURE_VIDEO_IDS } from "./predepartureVideoData";

const INITIAL_ROWS = 2;

function getColumnCount() {
    if (window.matchMedia("(min-width: 1280px)").matches) {
        return 4;
    }

    if (window.matchMedia("(min-width: 768px)").matches) {
        return 3;
    }

    return window.matchMedia("(min-width: 480px)").matches ? 2 : 1;
}

function VideoThumbnail({ videoId }) {
    const [quality, setQuality] = useState("maxresdefault");

    return (
        <Image
            src={`https://img.youtube.com/vi/${videoId}/${quality}.jpg`}
            alt=""
            fill
            loading="lazy"
            onError={() => {
                if (quality !== "hqdefault") {
                    setQuality("hqdefault");
                }
            }}
            sizes="(max-width: 479px) 90vw, (max-width: 767px) 46vw, (max-width: 1279px) 30vw, 24vw"
            className="
                object-cover
                transition-transform
                duration-500
                group-hover:scale-[1.04]
            "
        />
    );
}

export default function PreDepartureVideoGallery() {
    const [visibleRows, setVisibleRows] = useState(INITIAL_ROWS);
    const [columns, setColumns] = useState(1);

    useEffect(() => {
        const updateColumns = () => {
            setColumns(getColumnCount());
        };

        updateColumns();
        window.addEventListener("resize", updateColumns);

        return () => {
            window.removeEventListener("resize", updateColumns);
        };
    }, []);

    const visibleCount = Math.min(
        visibleRows * columns,
        PREDEPARTURE_VIDEO_IDS.length
    );
    const hasMore = visibleCount < PREDEPARTURE_VIDEO_IDS.length;
    const canShowLess = visibleRows > INITIAL_ROWS;

    return (
        <>
            <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
                {PREDEPARTURE_VIDEO_IDS.slice(0, visibleCount).map((videoId, index) => {
                    const number = String(index + 1).padStart(2, "0");

                    return (
                        <a
                            key={videoId}
                            href={`https://www.youtube.com/shorts/${videoId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Watch pre-departure video ${number} on YouTube (opens in a new tab)`}
                            className="
                                group
                                min-w-0
                                overflow-hidden
                                rounded-2xl
                                border
                                border-rose-100
                                bg-white
                                shadow-[0_8px_24px_rgba(15,23,42,0.06)]
                                transition
                                duration-300
                                hover:-translate-y-1
                                hover:border-rose-200
                                hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)]
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-primary
                                focus-visible:ring-offset-2
                            "
                        >
                            <div className="relative aspect-[3/2] overflow-hidden bg-slate-900">
                                <VideoThumbnail videoId={videoId} />
                                <span
                                    aria-hidden="true"
                                    className="
                                        absolute
                                        inset-0
                                        bg-gradient-to-t
                                        from-slate-950/75
                                        via-transparent
                                        to-slate-950/15
                                    "
                                />
                                <span
                                    aria-hidden="true"
                                    className="
                                        absolute
                                        left-3
                                        top-3
                                        rounded-full
                                        border
                                        border-white/20
                                        bg-slate-950/45
                                        px-2.5
                                        py-1
                                        text-xs
                                        font-bold
                                        text-white
                                        backdrop-blur-sm
                                    "
                                >
                                    {number}
                                </span>
                                <span
                                    aria-hidden="true"
                                    className="
                                        absolute
                                        left-1/2
                                        top-1/2
                                        flex
                                        h-14
                                        w-14
                                        -translate-x-1/2
                                        -translate-y-1/2
                                        items-center
                                        justify-center
                                        rounded-full
                                        bg-white
                                        text-primary
                                        shadow-[0_8px_24px_rgba(0,0,0,0.25)]
                                        transition
                                        duration-300
                                        group-hover:scale-110
                                        group-hover:bg-primary
                                        group-hover:text-white
                                    "
                                >
                                    <Play
                                        fill="currentColor"
                                        className="ml-1 h-5 w-5"
                                    />
                                </span>
                                <span
                                    aria-hidden="true"
                                    className="
                                        absolute
                                        bottom-4
                                        left-4
                                        right-4
                                        text-sm
                                        font-bold
                                        leading-5
                                        text-white
                                    "
                                >
                                    Pre-departure video
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-2 px-4 py-3.5">
                                <span className="text-sm font-bold text-slate-800">
                                    Watch video {number}
                                </span>
                                <span className="text-xs font-semibold text-primary">
                                    YouTube
                                </span>
                            </div>
                        </a>
                    );
                })}
            </div>

            {(hasMore || canShowLess) && (
                <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                    {canShowLess && (
                        <button
                            type="button"
                            onClick={() =>
                                setVisibleRows((rows) =>
                                    Math.max(INITIAL_ROWS, rows - 1)
                                )
                            }
                            className="
                                inline-flex
                                min-h-12
                                items-center
                                justify-center
                                gap-2
                                rounded-xl
                                border
                                border-primary/25
                                bg-white
                                px-6
                                py-3
                                text-sm
                                font-bold
                                text-primary
                                transition
                                hover:border-primary
                                hover:bg-primary/5
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-primary
                                focus-visible:ring-offset-2
                            "
                        >
                            <ChevronUp
                                aria-hidden="true"
                                className="h-4 w-4"
                            />
                            Show less
                        </button>
                    )}

                    {hasMore && (
                        <button
                            type="button"
                            onClick={() =>
                                setVisibleRows((rows) => rows + 1)
                            }
                            className="
                                inline-flex
                                min-h-12
                                items-center
                                justify-center
                                gap-2
                                rounded-xl
                                bg-primary
                                px-6
                                py-3
                                text-sm
                                font-bold
                                text-white
                                shadow-[0_8px_20px_rgba(192,31,83,0.2)]
                                transition
                                hover:-translate-y-0.5
                                hover:bg-darkPrimary
                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-primary
                                focus-visible:ring-offset-2
                            "
                        >
                            View more
                            <ChevronDown
                                aria-hidden="true"
                                className="h-4 w-4"
                            />
                        </button>
                    )}
                </div>
            )}
        </>
    );
}
