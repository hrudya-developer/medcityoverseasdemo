
"use client";

import { useEffect, useRef } from "react";

const YOUTUBE_VIDEO_ID = "eLdVVDgkYmU";

// Share one YouTube API loading process across components
let youtubeApiPromise = null;

function loadYouTubeAPI() {
    if (window.YT?.Player) {
        return Promise.resolve(window.YT);
    }

    if (youtubeApiPromise) {
        return youtubeApiPromise;
    }

    youtubeApiPromise = new Promise((resolve, reject) => {
        const previousCallback =
            window.onYouTubeIframeAPIReady;

        window.onYouTubeIframeAPIReady = () => {
            previousCallback?.();

            if (window.YT?.Player) {
                resolve(window.YT);
            } else {
                reject(new Error("YouTube API failed to initialize."));
            }
        };

        let script = document.querySelector(
            'script[src="https://www.youtube.com/iframe_api"]'
        );

        if (!script) {
            script = document.createElement("script");
            script.src =
                "https://www.youtube.com/iframe_api";
            script.async = true;

            script.onerror = () => {
                youtubeApiPromise = null;
                reject(new Error("Unable to load YouTube API."));
            };

            document.head.appendChild(script);
        }
    });

    return youtubeApiPromise;
}

export default function HeroVideo() {
    const playerContainerRef = useRef(null);
    const playerRef = useRef(null);

    useEffect(() => {
        let cancelled = false;

        const initializePlayer = async () => {
            try {
                // Load YouTube API immediately on component mount
                const YT = await loadYouTubeAPI();

                if (
                    cancelled ||
                    !playerContainerRef.current
                ) {
                    return;
                }

                // Initialize video player
                const player = new YT.Player(
                    playerContainerRef.current,
                    {
                        videoId: YOUTUBE_VIDEO_ID,

                        playerVars: {
                            autoplay: 1,
                            mute: 1,
                            controls: 0,
                            playsinline: 1,
                            rel: 0,
                            modestbranding: 1,
                            disablekb: 1,
                            fs: 0,
                            iv_load_policy: 3,
                            loop: 1,
                            playlist: YOUTUBE_VIDEO_ID,
                            enablejsapi: 1,
                            origin: window.location.origin,
                        },

                        events: {
                            onReady: (event) => {
                                if (cancelled) {
                                    event.target.destroy();
                                    return;
                                }

                                playerRef.current = event.target;

                                // Start muted autoplay immediately
                                event.target.mute();
                                event.target.setVolume(0);
                                event.target.playVideo();
                            },

                            onStateChange: (event) => {
                                if (cancelled) return;

                                // Restart video when it reaches the end
                                if (
                                    event.data ===
                                    YT.PlayerState.ENDED
                                ) {
                                    event.target.playVideo();
                                }
                            },

                            onError: (event) => {
                                console.error(
                                    "YouTube player error:",
                                    event.data
                                );
                            },
                        },
                    }
                );

                playerRef.current = player;

            } catch (error) {
                if (!cancelled) {
                    console.error(
                        "Hero video initialization failed:",
                        error
                    );
                }
            }
        };

        // No scroll event or IntersectionObserver required
        initializePlayer();

        return () => {
            cancelled = true;

            if (playerRef.current?.destroy) {
                playerRef.current.destroy();
            }

            playerRef.current = null;
        };
    }, []);

    return (
        <div
            className="
                pointer-events-none
                absolute inset-0
                z-0 overflow-hidden
                bg-[#080b18]
            "
        >
            {/* YouTube background video */}
            <div
                className="
                    absolute left-1/2 top-1/2
                    h-[56.25vw]
                    min-h-full
                    w-[177.78vh]
                    min-w-full
                    -translate-x-1/2
                    -translate-y-1/2
                "
            >
                <div
                    ref={playerContainerRef}
                    className="
                        absolute inset-0
                        h-full w-full
                    "
                />
            </div>

            {/* Cinematic overlay */}
            <div
                aria-hidden="true"
                className="
                    absolute inset-0
                    bg-gradient-to-r
                    from-[#080b18]/25
                    via-transparent
                    to-[#080b18]/5
                "
            />

            {/* Bottom blending */}
            <div
                aria-hidden="true"
                className="
                    absolute inset-x-0 bottom-0
                    h-28
                    bg-gradient-to-t
                    from-[#080b18]/35
                    to-transparent
                "
            />

            {/* Top blending */}
            <div
                aria-hidden="true"
                className="
                    absolute inset-x-0 top-0
                    h-20
                    bg-gradient-to-b
                    from-[#080b18]/15
                    to-transparent
                "
            />
        </div>
    );
}
