import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

import FooterHeading from "./FooterHeading";

const contacts = [
    {
        label: "OUR OFFICE",
        value: "Medcity International Overseas Corporation, Chettipeedika, Kannur 670004, Kerala, India",
        icon: MapPin,
        href: "https://www.google.com/maps/search/?api=1&query=Medcity+International+Overseas+Corporation+Chettipeedika+Kannur+Kerala",
        external: true,
    },
    {
        label: "PHONE NUMBER",
        value: "+91 90729 82555",
        icon: Phone,
        href: "tel:+919072982555",
    },
    {
        label: "EMAIL ADDRESS",
        value: "info@mioc.in",
        icon: Mail,
        href: "mailto:info@mioc.in",
    },
];

export default function FooterContact() {
    return (
        <section aria-label="Contact information" className="w-full">
            {/* Heading */}
           
{/* Heading */}
            <div className="flex w-full flex-col items-center justify-center text-center sm:items-start sm:text-left">
                <div className="mb-3 flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#c01f53]/20 bg-[#c01f53]/10">
                    <MapPin className="size-5 text-[#ed7196]" />
                </div>

                <div className="flex w-full flex-col items-center justify-center text-center sm:items-start sm:text-left">
                    <FooterHeading>Contact Us</FooterHeading>

                    <p className="mt-1.5 w-full text-center text-[11px] leading-4 text-white/40 sm:text-left">
                        We're always happy to help
                    </p>
                </div>
            </div>


            {/* Contact details */}
            <address className="mx-auto mt-6 grid w-full max-w-[420px] grid-cols-1 gap-3 not-italic sm:mx-0 md:max-w-none">
                {contacts.map((contact) => {
                    const Icon = contact.icon;

                    return (
                        <a
                            key={contact.label}
                            href={contact.href}
                            target={contact.external ? "_blank" : undefined}
                            rel={contact.external ? "noopener noreferrer" : undefined}
                            className="group flex min-w-0 flex-col items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 text-center transition-all duration-300 hover:border-[#c01f53]/30 hover:bg-white/[0.055] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c01f53] sm:flex-row sm:items-center sm:gap-4 sm:text-left"
                        >
                            {/* Icon */}
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.05] transition-all duration-300 group-hover:border-[#c01f53]/30 group-hover:bg-[#c01f53]/10">
                                <Icon className="size-[17px] text-[#ed7196] transition-transform duration-300 group-hover:scale-110" />
                            </span>

                            {/* Details */}
                            <span className="min-w-0 flex-1">
                                <span className="block text-[9px] font-bold tracking-[0.16em] text-white/35">
                                    {contact.label}
                                </span>

                                <span className="mt-1 block text-[12px] leading-[1.7] text-white/75 [overflow-wrap:anywhere] transition-colors group-hover:text-white">
                                    {contact.value}
                                </span>
                            </span>

                            <ArrowUpRight className="size-4 shrink-0 text-white/20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ed7196]" />
                        </a>
                    );
                })}
            </address>
        </section>
    );
}
