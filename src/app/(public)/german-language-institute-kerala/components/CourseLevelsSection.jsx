import { SectionHeading } from "./GermanLanguageShared";
import { LEVELS } from "../data";

export default function CourseLevelsSection() {
    return (
        <section id="course-levels" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Find your starting point"
                    title="German learning from A1 to B2"
                    intro="Move through a progressive course pathway, beginning with everyday basics and building toward more confident communication. The time shown is a guide; ask about the current schedule for each batch."
                />

                <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {LEVELS.map(({ level, name, title, description, duration, icon: Icon, color, badge }) => (
                        <article
                            key={level}
                            className={`flex h-full flex-col rounded-[1.6rem] border p-5 shadow-[0_12px_36px_rgba(15,23,42,0.045)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(15,23,42,0.1)] sm:p-6 ${color}`}
                        >
                            <div className="flex items-center justify-between">
                                <span className={`flex size-12 items-center justify-center rounded-2xl text-sm font-black text-white shadow-md ${badge}`}>
                                    {level}
                                </span>
                                <Icon size={21} aria-hidden="true" />
                            </div>
                            <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.14em] opacity-75">
                                {name}
                            </p>
                            <h3 className="mt-2 text-lg font-black leading-snug text-slate-950">
                                {title}
                            </h3>
                            <p className="mt-3 flex-1 text-sm leading-6 text-slate-700">
                                {description}
                            </p>
                            <p className="mt-5 border-t border-current/10 pt-4 text-xs font-bold">
                                Indicative duration: {duration}
                            </p>
                        </article>
                    ))}
                </div>

                <p className="mt-5 text-sm leading-6 text-slate-500">
                    Course length can change with class frequency, format and individual progress.
                    The level required for a Germany pathway is set by the relevant university,
                    employer, programme or authority.
                </p>
            </div>
        </section>
    );
}
