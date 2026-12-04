import { Phone } from "lucide-react";

import { FAQS } from "../data";
import { PageCTA, SectionHeading } from "./GermanLanguageShared";

export default function GermanCourseFaqSection() {
    return (
        <section className="border-y border-slate-100 bg-[#f7f9fc] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
                <div>
                    <SectionHeading
                        eyebrow="Helpful answers"
                        title="German course FAQs"
                        intro="A few things to consider when choosing your German class and planning for Germany."
                    />
                    <PageCTA
                        href="/contact-us"
                        icon={Phone}
                        variant="secondary"
                        className="mt-7"
                    >
                        Ask our team
                    </PageCTA>
                </div>
                <div className="space-y-3">
                    {FAQS.map((faq, index) => (
                        <details
                            key={faq.question}
                            open={index === 0}
                            className="group rounded-2xl border border-slate-200/80 bg-white shadow-sm transition open:border-primary/20 open:shadow-[0_14px_38px_rgba(15,23,42,0.07)]"
                        >
                            <summary className="flex cursor-pointer list-none items-start gap-4 px-5 py-5 [&::-webkit-details-marker]:hidden sm:px-6">
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xs font-black text-slate-500 transition group-open:bg-primary group-open:text-white">
                                    0{index + 1}
                                </span>
                                <span className="flex-1 text-sm font-extrabold leading-6 text-slate-800 group-open:text-primary sm:text-base">
                                    {faq.question}
                                </span>
                                <span
                                    aria-hidden="true"
                                    className="shrink-0 text-xl leading-none text-secondary transition group-open:rotate-45"
                                >
                                    +
                                </span>
                            </summary>
                            <div className="ml-[3.5rem] border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600 sm:ml-[4.25rem] sm:px-6">
                                {faq.answer}
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
