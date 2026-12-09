const YOUTUBE_VIDEO_ID = "eLdVVDgkYmU";
const YOUTUBE_EMBED_URL =
    `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}` +
    `?autoplay=1&mute=1&controls=0&playsinline=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&rel=0&modestbranding=1&iv_load_policy=3`;

export default function HeroVideo() {
    return (
        <div
            aria-hidden="true"
            className="
                pointer-events-none
                absolute inset-0
                z-0 overflow-hidden
                bg-[#080b18]
            "
        >
            {/* Eager iframe starts loading with the initial hero HTML. */}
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
                <iframe
                    src={YOUTUBE_EMBED_URL}
                    title="Medcity Overseas study abroad background video"
                    loading="eager"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    tabIndex={-1}
                    className="absolute inset-0 h-full w-full border-0"
                />
            </div>

            {/* Cinematic overlay */}
            <div
                className="
                    absolute inset-0
                    bg-gradient-to-r
                    from-[#07111f]/25
                    via-transparent
                    to-[#07111f]/5
                "
            />

            {/* Bottom blending */}
            <div
                className="
                    absolute inset-x-0 bottom-0
                    h-28
                    bg-gradient-to-t
                    from-[#07111f]/35
                    to-transparent
                "
            />

            {/* Top blending */}
            <div
                className="
                    absolute inset-x-0 top-0
                    h-20
                    bg-gradient-to-b
                    from-[#07111f]/15
                    to-transparent
                "
            />
        </div>
    );
}
