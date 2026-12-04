import Link from "next/link";

export function PageCTA({
    href,
    children,
    icon: Icon,
    variant = "primary",
    className = "",
}) {
    const variants = {
        primary:
            "bg-primary text-white shadow-[0_12px_28px_rgba(192,31,83,0.22)] hover:bg-darkPrimary focus-visible:ring-primary",
        dark:
            "bg-darkPrimary text-white shadow-[0_12px_28px_rgba(99,26,51,0.2)] hover:bg-primary focus-visible:ring-darkPrimary",
        secondary:
            "bg-secondary text-white shadow-[0_12px_28px_rgba(4,102,175,0.2)] hover:bg-darkPrimary focus-visible:ring-secondary",
        yellow:
            "bg-logoYellow text-darkPrimary shadow-[0_12px_28px_rgba(247,236,34,0.2)] hover:brightness-95 focus-visible:ring-darkPrimary",
    };

    return (
        <Link
            href={href}
            className={`group inline-flex h-14 min-h-14 max-w-full items-center justify-center gap-2.5 rounded-2xl border border-white/20 px-4 text-sm font-extrabold shadow-sm ring-1 ring-black/5 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:px-5 ${variants[variant]} ${className}`}
        >
            <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-xl ${
                    variant === "yellow" ? "bg-darkPrimary/10" : "bg-white/15"
                }`}
            >
                <Icon size={17} aria-hidden="true" />
            </span>
            <span>{children}</span>
        </Link>
    );
}

export function SectionHeading({ eyebrow, title, intro, center = false }) {
    return (
        <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-secondary">
                {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl">
                {title}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">{intro}</p>
        </div>
    );
}
