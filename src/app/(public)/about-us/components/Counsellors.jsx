import Link from "next/link";

import {
  ArrowRight,
  FileCheck2,
  GraduationCap,
  Globe2,
  Heart,
  HeartHandshake,
  Plane,
  Play,
  Sparkles,
  Stamp,
} from "lucide-react";

const SUPPORT_ROLES = [
  {
    title: "Academic Counsellors",
    description:
      "Our academic counsellors assess your goals, suggest suitable universities, and assist you in making a solid plan.",
    icon: GraduationCap,
    action: "Get Guidance",
  },
  {
    title: "Documentation Specialists",
    description:
      "These professionals ensure that each application, SOP, and transcript meets international standards.",
    icon: FileCheck2,
    action: "Get Help",
  },
  {
    title: "Visa & Immigration Consultants",
    description:
      "Get process-focused guidance on student visa requirements, documents, and interview preparation.",
    icon: Stamp,
    action: "Know More",
  },
  {
    title: "Pre-departure Advisors",
    description:
      "With international experience, this group assists you in preparing for living overseas.",
    icon: Plane,
    action: "Be Prepared",
  },
  {
    title: "Student Support Coordinators",
    description:
      "Stay connected with a dedicated team for questions, check-ins, and support through your next steps.",
    icon: HeartHandshake,
    action: "Talk to Us",
    featured: true,
  },
];

const SUPPORT_VALUES = [
  { title: "Expert Guidance", icon: GraduationCap },
  { title: "Global Opportunities", icon: Globe2 },
  { title: "Dedicated Support", icon: Heart },
];

const Counsellors = () => {
  return (
    <section
      aria-labelledby="student-support-heading"
      className="relative overflow-hidden bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
    >
      <div className="relative mx-auto max-w-[1500px] overflow-hidden rounded-[30px] border border-slate-100 bg-gradient-to-br from-white via-[#fffafd] to-[#f3f8ff] shadow-[0_24px_70px_rgba(16,32,74,0.09)] sm:rounded-[36px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/3 h-72 w-72 rounded-full bg-secondary/5 blur-3xl"
        />

        <div className="relative grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="flex flex-col p-5 sm:p-8 lg:p-9 xl:p-12">
            <header>
              <div className="flex items-center gap-3">
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-primary/10 bg-primary/[0.07] px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.13em] text-primary sm:text-[11px]">
                  <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                  Your Journey, Our Expertise
                </span>
                <span
                  aria-hidden="true"
                  className="h-px max-w-24 flex-1 bg-primary/25"
                />
              </div>

              <h2
                id="student-support-heading"
                className="mt-6 font-nunito text-[2.15rem] font-black leading-[1.08] tracking-tight text-[#10204a] sm:text-5xl xl:text-[3.5rem]"
              >
                Big plans abroad.
                <span className="block text-primary">Clear steps ahead.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-7">
                From choosing the right study path to getting ready to leave,
                get practical guidance and support at every stage.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link
                  href="/all-testimonials"
                  className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-2xl bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-darkPrimary hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Read Our Success Stories
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </Link>

                {/* <a
                  href="#support-options"
                  className="group inline-flex min-h-11 items-center gap-2.5 text-sm font-bold text-[#10204a] transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/10 bg-white text-primary shadow-sm transition-all group-hover:border-primary/20 group-hover:bg-primary/5">
                    <Play
                      aria-hidden="true"
                      className="ml-0.5 h-3.5 w-3.5 fill-current"
                    />
                  </span>
                  Learn More
                </a> */}
              </div>
            </header>

            <div className="mt-8 grid grid-cols-1 divide-y divide-slate-200/80 rounded-[18px] border border-slate-100 bg-gradient-to-r from-[#fff7fa] via-white to-[#f4f9ff] p-1.5 sm:mt-auto sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:pt-8">
              {SUPPORT_VALUES.map((value) => {
                const Icon = value.icon;

                return (
                  <div
                    key={value.title}
                    className="flex items-center gap-2.5 px-3 py-3 sm:justify-center sm:px-2 sm:py-2 lg:justify-start lg:px-3"
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-6 w-6 shrink-0 text-primary"
                      strokeWidth={1.8}
                    />
                    <span className="text-[11px] font-extrabold leading-tight text-[#10204a] sm:text-[10px] lg:text-[11px]">
                      {value.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            id="support-options"
            className="border-t border-slate-100/80 bg-white/60 p-4 sm:p-6 lg:border-l lg:border-t-0 lg:p-7 xl:p-8"
          >
            <div className="mb-4 flex items-end justify-between gap-3 px-1">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-primary">
                  Personalised support
                </p>
                <h3 className="mt-1 text-lg font-black text-[#10204a] sm:text-xl">
                  Meet your support team
                </h3>
              </div>
              <span className="shrink-0 rounded-full border border-slate-200 bg-secondary px-3 py-1.5 text-[10px] font-bold text-white">
                5 specialist areas
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
              {SUPPORT_ROLES.map((role) => {
                const Icon = role.icon;

                return (
                  <article
                    key={role.title}
                    className={`group flex flex-col rounded-[20px] border border-slate-200/70 bg-white p-4 shadow-[0_10px_28px_rgba(16,32,74,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_18px_38px_rgba(16,32,74,0.1)] ${
                      role.featured
                        ? "sm:col-span-2 sm:flex-row sm:items-center sm:gap-4 sm:p-5"
                        : ""
                    }`}
                  >
                    <div
                      className={`flex flex-col ${
                        role.featured
                          ? "sm:flex-1 sm:flex-row sm:items-center sm:gap-4"
                          : ""
                      }`}
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/10 bg-primary/[0.07] text-primary transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-white">
                        <Icon
                          aria-hidden="true"
                          className="h-6 w-6"
                          strokeWidth={1.8}
                        />
                      </span>
                      <div
                        className={`${
                          role.featured ? "mt-3 sm:mt-0 sm:min-w-0" : "mt-3"
                        }`}
                      >
                        <h3 className="text-[14px] font-black leading-snug text-[#10204a] sm:text-[15px]">
                          {role.title}
                        </h3>
                        <p className="mt-1.5 text-[11px] leading-[1.55] text-slate-600 sm:text-xs">
                          {role.description}
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/contact-us"
                      className={`mt-3 inline-flex w-fit items-center gap-2 text-[11px] font-extrabold text-primary transition-colors hover:text-darkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                        role.featured
                          ? "sm:mt-0 sm:shrink-0"
                          : ""
                      }`}
                    >
                      {role.action}
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/[0.07] transition-all group-hover:bg-primary group-hover:text-white">
                        <ArrowRight
                          aria-hidden="true"
                          className="h-3 w-3"
                        />
                      </span>
                    </Link>
                  </article>
                );
              })}
            </div>

            <p className="mt-4 px-1 text-[10px] leading-5 text-slate-500">
              Visa guidance supports your application; final decisions are made
              by the relevant government authorities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Counsellors;