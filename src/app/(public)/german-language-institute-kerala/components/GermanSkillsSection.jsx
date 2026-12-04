import { SectionHeading } from "./GermanLanguageShared";
import { SKILLS } from "../data";

export default function GermanSkillsSection() {
    return (
        <section className="border-y border-slate-100 bg-[#f7f9fc] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
                <SectionHeading
                    eyebrow="All-round practice"
                    title="Build the four core language skills"
                    intro="Progress comes from using German in different ways. Lessons can combine skill practice with grammar, useful vocabulary and pronunciation support."
                />
                <div className="grid gap-4 sm:grid-cols-2">
                    {SKILLS.map(({ icon: Icon, title, text, color }) => (
                        <article
                            key={title}
                            className="rounded-[1.4rem] border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg sm:p-6"
                        >
                            <span className={`flex size-11 items-center justify-center rounded-2xl ${color}`}>
                                <Icon size={20} aria-hidden="true" />
                            </span>
                            <h3 className="mt-4 text-lg font-extrabold text-slate-900">{title}</h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
