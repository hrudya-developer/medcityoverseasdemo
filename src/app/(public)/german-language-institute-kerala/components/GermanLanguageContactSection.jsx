import { MessageCircle, Phone } from "lucide-react";

import {
    CONTACT_PHONE,
    CONTACT_PHONE_DISPLAY,
    CONTACT_WHATSAPP,
} from "@/lib/seoSchema";

export default function GermanLanguageContactSection() {
    return (
        <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-darkPrimary via-[#26366f] to-secondary px-6 py-9 text-white shadow-[0_24px_70px_rgba(15,23,42,0.18)] sm:rounded-[2.5rem] sm:px-10 sm:py-12 lg:px-14">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full bg-logoYellow/15 blur-[90px]"
                />
                <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-2xl">
                        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-logoYellow">
                            Your Germany plan starts with a conversation
                        </p>
                        <h2 className="mt-3 text-2xl font-black leading-tight sm:text-3xl">
                            Let&apos;s find the right German learning path for you.
                        </h2>
                        <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base">
                            Tell us your current level, preferred class format and goal. We&apos;ll
                            help you explore the next steps.
                        </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-3">
                        <a
                            href={CONTACT_WHATSAPP}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Message Medcity Study Abroad on WhatsApp at ${CONTACT_PHONE_DISPLAY}`}
                            className="inline-flex h-14 min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-logoYellow px-4 text-sm font-extrabold text-darkPrimary shadow-lg transition hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-logoYellow focus-visible:ring-offset-2 focus-visible:ring-offset-secondary sm:px-5"
                        >
                            <MessageCircle size={18} aria-hidden="true" />
                            WhatsApp our team
                        </a>
                        <a
                            href={`tel:${CONTACT_PHONE}`}
                            aria-label={`Call Medcity Study Abroad at ${CONTACT_PHONE_DISPLAY}`}
                            className="inline-flex h-14 min-h-14 items-center justify-center gap-2.5 rounded-2xl border border-white/25 bg-white/10 px-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-secondary sm:px-5"
                        >
                            <Phone size={18} aria-hidden="true" />
                            Call our team
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
