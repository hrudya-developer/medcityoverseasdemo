import { SectionHeading } from "./GermanLanguageShared";
import { LEARNING_STEPS } from "../data";

export default function LearningSystemSection() {
    return (
        <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="A steady study rhythm"
                    title="Learn, practise, get feedback and grow"
                    intro="A consistent routine helps you build on each stage. Ask which class format and study resources are currently available for your preferred level."
                    center
                />
                <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {LEARNING_STEPS.map((step, index) => (
                        <li
                            key={step.number}
                            className={`rounded-[1.5rem] border p-5 shadow-sm sm:p-6 ${
                                index % 2 === 0
                                    ? "border-slate-200 bg-white"
                                    : "border-primary/10 bg-rose-50/60"
                            }`}
                        >
                            <span className="flex size-11 items-center justify-center rounded-2xl bg-darkPrimary text-sm font-black text-white">
                                {step.number}
                            </span>
                            <h3 className="mt-5 text-lg font-extrabold leading-snug text-slate-900">
                                {step.title}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
