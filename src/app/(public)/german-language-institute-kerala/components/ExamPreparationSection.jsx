const EXAM_STEPS = [
    ["Understand the task", "Learn what each exam module asks you to do."],
    ["Practise all four skills", "Build familiarity with reading, listening, writing and speaking tasks."],
    ["Review your work", "Use corrections to focus your next round of practice."],
    ["Try timed activities", "Get used to working within exam-style time limits."],
];

export default function ExamPreparationSection() {
    return (
        <section className="bg-darkPrimary px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
                <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-logoYellow">
                        Prepare with a purpose
                    </p>
                    <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
                        Get familiar with German exam formats
                    </h2>
                    <p className="mt-4 text-base leading-7 text-white/75">
                        Practice for Goethe, TELC or ÖSD through activities for reading, listening,
                        writing and speaking. Focused preparation can help you understand task
                        formats and identify skills to strengthen.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                        {["Goethe", "TELC", "ÖSD"].map((exam) => (
                            <span
                                key={exam}
                                className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-extrabold text-white"
                            >
                                {exam}
                            </span>
                        ))}
                    </div>
                    <p className="mt-5 text-sm leading-6 text-white/65">
                        Exams and score requirements depend on your goal. Confirm the accepted
                        exam, level and current rules with the institution or authority you are
                        applying to.
                    </p>
                </div>
                <div className="rounded-[1.7rem] border border-white/15 bg-white/[0.07] p-5 shadow-xl backdrop-blur sm:p-7">
                    <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-sky-200">
                        A practical preparation cycle
                    </p>
                    <div className="mt-5 space-y-3">
                        {EXAM_STEPS.map(([title, text], index) => (
                            <div key={title} className="flex gap-3 rounded-xl bg-white/[0.06] p-4">
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-logoYellow text-xs font-black text-darkPrimary">
                                    0{index + 1}
                                </span>
                                <span>
                                    <span className="block font-bold text-white">{title}</span>
                                    <span className="mt-1 block text-sm leading-5 text-white/65">
                                        {text}
                                    </span>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
