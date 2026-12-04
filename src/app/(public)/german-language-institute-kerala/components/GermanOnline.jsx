
"use client";

import {
  Monitor,
  Users,
  BookOpen,
  Sun,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Monitor,
    title: "Live trainer-led classes",
    description: "Learn through scheduled interactive sessions.",
  },
  {
    icon: Users,
    title: "Group or individual plans",
    description: "Choose the learning format suited to you.",
  },
  {
    icon: BookOpen,
    title: "Materials and video lessons",
    description: "Revise with plan-specific learning resources.",
  },
  {
    icon: Sun,
    title: "A1–C2 and combo options",
    description: "Select a single level or a longer pathway.",
  },
];

const enrolmentSteps = [
  {
    number: "01",
    title: "Choose your level",
    description:
      "Explore A1, A2, B1, B2 and available combo pathways.",
  },
  {
    number: "02",
    title: "Compare your plans",
    description:
      "Review current fees, duration, training hours and inclusions.",
  },
  {
    number: "03",
    title: "Enrol online",
    description:
      "Select the suitable course plan and complete your enrolment.",
  },
];

export default function GermanOnline() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">

        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.95fr] lg:gap-16">

          {/* LEFT CONTENT */}
          <div className="w-full">

            {/* Status badge */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.12)]" />

              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sky-800">
                Live German Online
              </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-2xl text-3xl font-black leading-[1.08] tracking-[-0.045em] text-slate-800 sm:text-4xl lg:text-5xl">
              Learn <span className="bg-gradient-to-r from-primary via-[#92305e] to-secondary bg-clip-text text-transparent">German</span> live from wherever you are
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
              Join Medcity’s trainer-led online German classes
              from A1 to C2. Compare group, individual and combo
              plans, review current fees and course inclusions,
              and enrol directly through our online course catalogue.
            </p>

            {/* Features grid */}
            <div className="mt-8 grid grid-cols-1 border-y border-slate-200 sm:grid-cols-2">

              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className={`flex items-center gap-4 py-5 ${
                      index % 2 === 0 ? "sm:pr-5" : "sm:border-l sm:border-slate-200 sm:pl-5"
                    } ${
                      index >= 2 ? "sm:border-t sm:border-slate-200" : ""
                    } ${
                      index === 1 ? "sm:pb-5" : ""
                    }`}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                      <Icon size={21} strokeWidth={2.4} />
                    </div>

                    <div>
                      <h3 className="text-sm font-extrabold text-slate-800 sm:text-[15px]">
                        {feature.title}
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-[13px]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <a
                href="https://medcityacademy.com/online-courses/?course_cat=german#mia-course-catalog"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-primary px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-sky-900/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#07558b]"
              >
                View German Course Plans
                <ArrowRight size={19} />
              </a>

              <a
                href="/contact"
                className="inline-flex min-h-14 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-extrabold text-[#0865a5] transition-all duration-300 hover:border-sky-600 hover:bg-sky-50"
              >
                Ask About Online Classes
              </a>

            </div>
          </div>

          {/* RIGHT ENROLMENT PANEL */}
          <div className="relative">

            {/* Decorative glow */}
            <div className="absolute -inset-5 rounded-[40px] bg-sky-200/30 blur-3xl" />

            <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#08294f] via-[#590913c4] to-darkPrimary p-6 text-white shadow-2xl shadow-blue-950/20 sm:p-8 lg:p-7 xl:p-9">

              {/* Decorative circles */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/10" />

              {/* Panel Header */}
              <div className="relative flex items-center justify-between border-b border-white/15 pb-5">

                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-slate-400/60" />
                  <span className="h-2 w-2 rounded-full bg-slate-400/60" />
                  <span className="h-2 w-2 rounded-full bg-slate-400/60" />
                </div>

                <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-cyan-300">
                  Online Enrolment
                </span>

              </div>

              {/* Steps */}
              <div className="relative">

                {enrolmentSteps.map((step, index) => (
                  <div
                    key={step.number}
                    className={`flex gap-5 py-6 ${
                      index !== enrolmentSteps.length - 1
                        ? "border-b border-white/15"
                        : ""
                    }`}
                  >

                    <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-2xl bg-white text-sm font-black text-[#08294f]">
                      {step.number}
                    </div>

                    <div className="pt-0.5">
                      <h3 className="text-lg font-black tracking-tight text-white sm:text-xl">
                        {step.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-6 text-blue-100/85">
                        {step.description}
                      </p>
                    </div>

                  </div>
                ))}

              </div>

              {/* Bottom information box */}
              <div className="relative mt-1 rounded-2xl border border-cyan-200/20 bg-cyan-300/[0.06] p-4 sm:p-5">

                <p className="text-[13px] leading-6 text-blue-100">
                  Need help before enrolling? Our academic team
                  can guide you based on your current German
                  level, goal and preferred class format.
                </p>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
