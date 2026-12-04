
import {
  MessageCircle,
  Headphones,
  BookOpen,
  PenLine,
  ArrowUpRight,
  Sparkles,
  Languages,
} from "lucide-react";

const modules = [
  {
    number: "01",
    title: "Sprechen",
    english: "Speaking",
    description:
      "Build confidence in everyday conversations, role plays, presentations, interviews and exam-oriented speaking activities.",
    icon: MessageCircle,
    accent: "#25618F",
    background: "#EDF3F8",
    tag: "Express yourself",
  },
  {
    number: "02",
    title: "Hören",
    english: "Listening",
    description:
      "Understand real-world German through conversations, announcements, instructions and different spoken language situations.",
    icon: Headphones,
    accent: "#3F78A6",
    background: "#EEF5FB",
    tag: "Understand better",
  },
  {
    number: "03",
    title: "Lesen",
    english: "Reading",
    description:
      "Develop the ability to understand notices, emails, articles, messages and academic or professional German texts.",
    icon: BookOpen,
    accent: "#5D89B3",
    background: "#EFF4F8",
    tag: "Read with confidence",
  },
  {
    number: "04",
    title: "Schreiben",
    english: "Writing",
    description:
      "Improve grammar, sentence construction and written expression through letters, emails, messages and detailed responses.",
    icon: PenLine,
    accent: "#7899B8",
    background: "#F4F8FB",
    tag: "Write accurately",
  },
];

const foundations = [
  {
    letter: "G",
    title: "Grammar accuracy",
    description: "Sentence structure, verbs, cases and correct usage.",
  },
  {
    letter: "V",
    title: "Practical vocabulary",
    description: "Everyday, academic and professional language.",
  },
  {
    letter: "P",
    title: "Pronunciation & fluency",
    description: "Natural rhythm, clear speech and confidence.",
  },
];

export default function GermanSkillsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#eef4fa] via-white to-[#e8f1f9] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#dce9f5]/75 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* INTRODUCTION */}
        <div className="mb-14 grid items-end gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">

          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[3px] w-9 rounded-full bg-gradient-to-r from-[#4c7394] to-[#7c9fbe]" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#406685]">
                German language skills
              </span>
            </div>

            <h2 className="max-w-3xl font-nunito text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-4xl">
              Build the four core{" "}
              <span className="text-[#547c9e]">
                German language skills.
              </span>
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
              Learning German is about communicating with confidence.
              Our structured training develops four essential skills
              alongside the grammar and vocabulary needed at every level.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-bold text-secondary">
              <Languages size={18} />
              <span>Structured learning from A1 to B2</span>
            </div>
          </div>

        </div>

        {/* SKILLS SECTION */}
        <div className="grid gap-7 lg:grid-cols-[0.72fr_1.28fr] lg:gap-10">

          {/* LEFT SIDEBAR */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#103d5f] via-[#103d5f] to-[#103d5f] p-7 text-white shadow-[0_18px_42px_rgba(35,73,106,0.16)] sm:p-9 lg:min-h-[570px]">

            <div className="pointer-events-none absolute -right-16 top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-8 top-28 h-48 w-48 rounded-full border border-white/10" />

            <div className="relative">
              <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-secondary">
                <Sparkles size={22} />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#d3e1ee]">
                Four essential skills
              </span>

              <h3 className="mt-5 font-nunito text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                Every skill.
                <span className="block text-[#c4d9e9]">
                  Every step.
                </span>
              </h3>

              <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
                A balanced approach to language learning that helps
                you understand, express, read and write German with
                growing confidence.
              </p>
            </div>

            <div className="relative mt-12 border-t border-white/15 pt-7">

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-5xl font-black tracking-tighter text-white">
                    04
                  </p>
                  <p className="mt-2 text-xs font-semibold text-slate-300">
                    Core language modules
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-extrabold text-[#c4d9e9]">
                    A1–B2
                  </p>
                  <p className="mt-2 text-xs text-slate-300">
                    Learning pathway
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT SKILL GRID */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <div
                  key={module.number}
                  className="group relative flex min-h-[260px] flex-col overflow-hidden rounded-[1.4rem] border border-[#dce7f0] bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.045)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(44,79,110,0.12)] sm:p-6"
                >

                  {/* Card top */}
                  <div className="flex items-start justify-between">

                    <span
                      className="text-5xl font-black tracking-tighter opacity-20"
                      style={{ color: module.accent }}
                    >
                      {module.number}
                    </span>

                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
                      style={{
                        backgroundColor: module.background,
                        color: module.accent,
                      }}
                    >
                      <Icon size={23} strokeWidth={2} />
                    </div>

                  </div>

                  {/* Title */}
                  <div className="mt-5">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <h3 className="font-nunito text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
                        {module.title}
                      </h3>

                      <span className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-slate-500">
                        {module.english}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {module.description}
                    </p>
                  </div>

                  {/* Bottom tag */}
                  <div className="mt-auto flex items-center justify-between pt-6">

                    <span
                      className="text-[11px] font-bold"
                      style={{ color: module.accent }}
                    >
                      {module.tag}
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="text-slate-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#426e91]"
                    />

                  </div>

                  {/* Bottom accent */}
                  <div
                    className="absolute bottom-0 left-0 h-[3px] w-0 transition-all duration-500 group-hover:w-full"
                    style={{ backgroundColor: module.accent }}
                  />

                </div>
              );
            })}

          </div>

        </div>

        {/* FOUNDATION SECTION */}
        <div className="mt-8 overflow-hidden rounded-[1.6rem] border border-[#dce7f0] bg-[#f0f5f9] shadow-sm">

          <div className="grid lg:grid-cols-[0.8fr_2.2fr]">

            {/* Foundation title */}
            <div className="flex flex-col justify-center bg-gradient-to-br from-[#7c4292] to-[#345b88] px-7 py-8 text-white sm:px-9">

              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/75">
                Beyond the four modules
              </span>

              <h3 className="mt-3 max-w-xs text-2xl font-black leading-tight sm:text-3xl">
                The foundation of fluent German.
              </h3>

            </div>

            {/* Foundation items */}
            <div className="grid grid-cols-1 sm:grid-cols-3">

              {foundations.map((item, index) => (
                <div
                  key={item.letter}
                  className={`flex items-center gap-4 px-6 py-6 sm:px-5 sm:py-8 lg:px-6 ${
                    index !== 0
                    ? "border-t border-slate-200 sm:border-l sm:border-t-0"
                      : ""
                  }`}
                >

                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-white font-black ${
                  index % 2 === 0
                    ? "border-[#d8e5ef] text-[#3d6f91]"
                    : "border-[#dce8f1] text-[#527a9a]"
                  }`}>
                    {item.letter}
                  </div>

                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900">
                      {item.title}
                    </h4>

                    <p className="mt-1.5 text-xs leading-5 text-slate-600">
                      {item.description}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

        {/* BOTTOM NOTE */}
        <div className="mt-6 flex items-start gap-3 px-1">
          <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e6eff6] text-[#486d8c]">
            <span className="text-xs font-black">i</span>
          </div>

          <p className="max-w-4xl text-xs leading-6 text-slate-600">
            Activities and expected language complexity increase
            as learners progress from A1 and A2 to the more
            independent B1 and B2 stages.
          </p>
        </div>

      </div>
    </section>
  );
}
