import Link from "next/link";

import { SectionHeading } from "./GermanLanguageShared";
import { PATHWAYS } from "../data";

export default function GermanyPathwaysSection() {
    return (
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Connect language with your next step"
                    title="Explore Germany pathways"
                    intro="German can be one part of a larger plan. Requirements vary by route, so review the pathway details and confirm current rules with the relevant institution or authority."
                />
                <div className="mt-9 grid gap-4 md:grid-cols-3">
                    {PATHWAYS.map(({ icon: Icon, title, text, href, linkText, color }) => (
                        <article
                            key={title}
                            className="flex flex-col rounded-[1.5rem] border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-6"
                        >
                            <span className={`flex size-12 items-center justify-center rounded-2xl ${color}`}>
                                <Icon size={21} aria-hidden="true" />
                            </span>
                            <h3 className="mt-5 text-xl font-black text-slate-900">{title}</h3>
                            <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{text}</p>
                            <Link
                                href={href}
                                className="mt-5 inline-flex w-fit items-center rounded-lg py-2 text-sm font-extrabold text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-darkPrimary hover:decoration-darkPrimary"
                            >
                                {linkText}
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
