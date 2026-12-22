export default function FooterHeading({
    children,
}) {
    return (
        <div
            className="
                text-left
            "
        >
            <h3
                className="
                    text-lg
                    font-extrabold
                    tracking-tight
                    text-white
                "
            >
                {children}
            </h3>

            <div
                aria-hidden="true"
                className="
                    mx-0
                    mt-2.5
                    flex
                    items-center
                    md:justify-start
                "
            >
                <span
                    className="
                        h-0.5
                        w-12
                        rounded-full
                        bg-gradient-to-r
                        from-primary
                        via-logoYellow
                        to-transparent
                    "
                />
            </div>
        </div>
    );
}
