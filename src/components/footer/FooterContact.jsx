
import {
    Mail,
    MapPin,
    Phone,
    ArrowUpRight,
} from "lucide-react";

import FooterHeading from "./FooterHeading";

const contacts = [
    {
        label: "Visit our office",
        value: "Medcity International Overseas Corporation, Chettipeedika, Kannur 670004, Kerala, India",
        icon: MapPin,
        href: "https://www.google.com/maps/search/?api=1&query=Medcity+International+Overseas+Corporation+Chettipeedika+Kannur+Kerala",
        external: true,
    },
    {
        label: "Call us",
        value: "+91 90729 82555",
        icon: Phone,
        href: "tel:+919072982555",
    },
    {
        label: "Email us",
        value: "info@mioc.in",
        icon: Mail,
        href: "mailto:info@mioc.in",
    },
];

export default function FooterContact() {
    return (
        <section
            aria-label="Contact information"
            className="min-w-0 w-full"
        >
            {/* Heading */}
            <div
                className="
                    flex flex-col items-center gap-2
                    2xl:flex-row 2xl:items-center
                    2xl:gap-3
                "
            >
                <div
                    className="
                        flex size-10 shrink-0 items-center
                        justify-center rounded-xl
                        border border-white/10
                        bg-white/[0.05]
                    "
                >
                    <MapPin className="size-5 text-primary" />
                </div>

                <div className="text-center 2xl:text-left">
                    <FooterHeading>
                        Contact Us
                    </FooterHeading>

                    <p className="mt-1 text-[11px] text-white/35">
                        We'd love to hear from you
                    </p>
                </div>
            </div>

            {/* Contact cards */}
            <address
                className="
                    mx-auto mt-5 grid
                    w-full max-w-4xl
                    grid-cols-1 gap-3
                    not-italic

                    sm:grid-cols-2
                    lg:grid-cols-3
                    2xl:max-w-none
                    2xl:grid-cols-1
                    2xl:gap-2.5
                "
            >
                {contacts.map((contact) => {
                    const Icon = contact.icon;

                    return (
                        <a
                            key={contact.label}
                            href={contact.href}
                            target={
                                contact.external ? "_blank" : undefined
                            }
                            rel={
                                contact.external
                                    ? "noopener noreferrer"
                                    : undefined
                            }
                            className="
                                group flex min-w-0 w-full
                                flex-col items-center gap-3
                                rounded-xl border border-transparent
                                bg-white/[0.035]
                                p-4 text-center

                                transition-all duration-300
                                hover:border-white/10
                                hover:bg-white/[0.07]

                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-primary

                                sm:flex-row sm:items-start
                                sm:text-left

                                2xl:gap-3
                            "
                        >
                            {/* Icon */}
                            <span
                                className="
                                    flex size-9 shrink-0
                                    items-center justify-center
                                    rounded-lg border
                                    border-white/10
                                    bg-white/[0.06]
                                    transition-all duration-300
                                    group-hover:border-primary/40
                                    group-hover:bg-primary/10
                                "
                            >
                                <Icon
                                    className="
                                        size-4 text-primary
                                        transition-transform duration-300
                                        group-hover:scale-110
                                    "
                                />
                            </span>

                            {/* Text */}
                            <span
                                className="
                                    min-w-0 flex-1
                                    w-full text-center
                                    sm:text-left
                                "
                            >
                                <span
                                    className="
                                        block text-[10px]
                                        font-semibold uppercase
                                        tracking-[0.12em]
                                        text-white/35
                                    "
                                >
                                    {contact.label}
                                </span>

                                <span
                                    className="
                                        mt-1 block
                                        text-[12px] leading-5
                                        text-white/75
                                        [overflow-wrap:anywhere]
                                        transition-colors
                                        group-hover:text-white
                                    "
                                >
                                    {contact.value}
                                </span>
                            </span>

                            <ArrowUpRight
                                className="
                                    hidden size-3.5 shrink-0
                                    text-white/25
                                    transition-all duration-200
                                    group-hover:-translate-y-0.5
                                    group-hover:translate-x-0.5
                                    group-hover:text-primary
                                    sm:block
                                "
                            />
                        </a>
                    );
                })}
            </address>
        </section>
    );
}
