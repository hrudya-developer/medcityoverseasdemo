export default function FooterDecorations() {
    return (
        <>
            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute
                    inset-0
                    bg-[radial-gradient(ellipse_at_top_left,rgba(192,31,83,0.17),transparent_36%),radial-gradient(ellipse_at_bottom_right,rgba(4,102,175,0.12),transparent_34%)]
                "
            />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute
                    -right-40
                    -top-48
                    hidden
                    size-[32rem]
                    rounded-full
                    border
                    border-white/[0.035]

                    lg:block
                "
            >
                <div
                    className="
                        absolute
                        inset-8
                        rounded-full
                        border
                        border-primary/[0.08]
                    "
                />
            </div>
        </>
    );
}
