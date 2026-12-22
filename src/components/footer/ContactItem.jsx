export default function ContactItem({
    icon: Icon,
    label,
    children,
}) {
    return (
        <div
            className="
                flex
                w-full
                max-w-sm
                items-start
                gap-2
                text-left
            "
        >
            <div
                aria-hidden="true"
                className="
                    flex
                    size-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    border
                    border-white/10
                    bg-gradient-to-br
                    from-primary/20
                    to-secondary/10
                    text-logoYellow
                "
            >
                <Icon className="size-5" />
            </div>

            <div className="min-w-0">
                <span className="sr-only">
                    {label}:{" "}
                </span>

                <div
                    className="
                        text-sm
                        leading-5
                        text-white/75
                    "
                >
                    {children}
                </div>
            </div>
        </div>
    );
}
