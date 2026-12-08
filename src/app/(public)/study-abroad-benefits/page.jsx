
"use client";

import React from "react";
import {
  Globe2,
  BriefcaseBusiness,
  Users,
  Brain,
  Network,
  FlaskConical,
  ArrowUpRight,
  GraduationCap,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    id: 1,
    title: "Globally Recognized Degrees",
    description:
      "Earn internationally recognized qualifications that open doors to exciting academic and professional opportunities worldwide.",
    icon: Globe2,
    number: "01",
    color: "bg-[#fcebf1]",
    iconColor: "text-[#c01f53]",
    span: "lg:col-span-2",
  },
  {
    id: 2,
    title: "Better Career Opportunities",
    description:
      "Explore international job markets, connect with global companies and build a career without borders.",
    icon: BriefcaseBusiness,
    number: "02",
    color: "bg-[#eef2ff]",
    iconColor: "text-indigo-600",
    span: "",
  },
  {
    id: 3,
    title: "Cultural Exposure",
    description:
      "Experience different cultures, meet people from diverse backgrounds and develop a global perspective.",
    icon: Users,
    number: "03",
    color: "bg-[#fff4e8]",
    iconColor: "text-orange-600",
    span: "",
  },
  {
    id: 4,
    title: "Personal Growth & Independence",
    description:
      "Become more confident, independent and responsible while learning to navigate life in a new country.",
    icon: Brain,
    number: "04",
    color: "bg-[#eff8f2]",
    iconColor: "text-emerald-600",
    span: "",
  },
  {
    id: 5,
    title: "Build Global Connections",
    description:
      "Create meaningful relationships with international students, professors and industry professionals.",
    icon: Network,
    number: "05",
    color: "bg-[#f3efff]",
    iconColor: "text-violet-600",
    span: "",
  },
  {
    id: 6,
    title: "Practical Learning Experience",
    description:
      "Gain hands-on experience through industry-oriented education, research and modern learning facilities.",
    icon: FlaskConical,
    number: "06",
    color: "bg-[#eaf6fa]",
    iconColor: "text-sky-600",
    span: "lg:col-span-2",
  },
];

const StudyAbroadBenefits = () => {
  return (
    <section className="relative overflow-hidden bg-[#fafafa] py-16 sm:py-20 lg:py-24">

      {/* Decorative Elements */}
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#c01f53]/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-pink-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c01f53]/15 bg-white px-4 py-2 shadow-sm">
            <Sparkles size={15} className="text-[#c01f53]" />
            <span className="text-xs font-bold uppercase tracking-[1.5px] text-[#c01f53]">
              Beyond Borders, Beyond Limits
            </span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Why Choose to{" "}
            <span className="text-[#c01f53]">Study Abroad?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            An international education is more than a degree. It is an
            opportunity to discover your potential, experience new cultures
            and create a future full of possibilities.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.id}
                className={`group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c01f53]/30 hover:shadow-[0_15px_45px_rgba(192,31,83,0.08)] sm:p-7 ${benefit.span}`}
              >

                {/* Top Row */}
                <div className="mb-8 flex items-start justify-between">

                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${benefit.color} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon
                      size={26}
                      strokeWidth={1.8}
                      className={benefit.iconColor}
                    />
                  </div>

                  <span className="text-sm font-bold tracking-widest text-slate-200">
                    {benefit.number}
                  </span>
                </div>

                {/* Content */}
                <div className="relative z-10 max-w-md">
                  <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-[#c01f53] sm:text-xl">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {benefit.description}
                  </p>
                </div>

                {/* Decorative Bottom Line */}
                <div className="mt-7 h-1 w-10 rounded-full bg-slate-100 transition-all duration-300 group-hover:w-20 group-hover:bg-[#c01f53]" />

                {/* Background Number */}
                <span className="pointer-events-none absolute -bottom-8 -right-2 text-8xl font-black text-slate-50 transition-colors duration-300 group-hover:text-[#c01f53]/[0.035]">
                  {benefit.number}
                </span>

              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="relative mt-12 overflow-hidden rounded-3xl bg-[#171c32] px-6 py-9 sm:px-10 sm:py-11">

          <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-[#c01f53]/25 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">

            <div className="flex flex-col items-center gap-4 md:flex-row">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                <GraduationCap size={30} className="text-white" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  Your Global Journey Starts Here!
                </h3>

                <p className="mt-2 text-sm text-slate-300">
                  Let our experts help you find the right destination.
                </p>
              </div>
            </div>

            <a
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#c01f53] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#c01f53]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#a91946]"
            >
              Get Free Counselling
              <ArrowUpRight size={18} />
            </a>

          </div>
        </div>

      </div>
    </section>
  );
};

export default StudyAbroadBenefits;
