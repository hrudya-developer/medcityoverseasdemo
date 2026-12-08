import {
  ArrowRight,
  GraduationCap,
  Languages,
  MonitorPlay,
} from "lucide-react";
import CourseCard from "./CourseCard";
import { academyCourses } from "./academyCourses";

const learningSteps = [
  {
    step: "01",
    name: "Learn",
    description: "Build language skills.",
    icon: Languages,
    accent: "bg-secondary/10 text-secondary ring-secondary/20",
    surface: "border-secondary/20 from-white to-secondary/[0.06]",
    content: "text-darkPrimary",
    mutedContent: "text-secondary",
  },
  {
    step: "02",
    name: "Prepare",
    description: "Get focused coaching.",
    icon: MonitorPlay,
    accent: "bg-primary/10 text-primary ring-primary/20",
    surface: "border-primary/20 from-white to-primary/[0.05]",
    content: "text-darkPrimary",
    mutedContent: "text-primary",
  },
  {
    step: "03",
    name: "Excel",
    description: "Grow with confidence.",
    icon: GraduationCap,
    accent: "bg-logoYellow/35 text-darkPrimary ring-logoYellow/50",
    surface: "border-logoYellow/50 from-white to-logoYellow/20",
    content: "text-darkPrimary",
    mutedContent: "text-darkPrimary",
  },
];

export default function CoursesAtMedcity({
  showLearningJourney = true,
  editorialLayout = false,
}) {
  return (
    <section
      id="courses-at-medcity"
      aria-labelledby="courses-at-medcity-heading"
      className={`scroll-mt-10 py-14 sm:py-16 lg:py-16 ${
        editorialLayout ? "bg-[#f7fafc]" : "bg-gray-50"
      }`}
    >
      <div
        className="relative isolate mx-auto max-w-9xl px-4 sm:px-6 lg:px-8"
        data-aos="fade-up"
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            showLearningJourney
              ? "hidden"
              : "[background-image:radial-gradient(rgba(113,137,163,0.14)_1px,transparent_1px)] [background-size:24px_24px]"
          }`}
        />

        <div
          className={`relative z-10 isolate overflow-hidden p-5 sm:p-8 lg:p-10 ${
            editorialLayout
              ? "rounded-[2rem] border border-slate-200/70 bg-gradient-to-br from-white via-[#fcfdff] to-[#f1f7fc] shadow-[0_20px_60px_rgba(16,44,78,0.08)]"
              : showLearningJourney
                ? "rounded-[2rem] border border-slate-200/70 bg-gradient-to-br from-white via-white to-[#f4f8ff] shadow-[0_20px_60px_rgba(16,44,78,0.08)]"
              : "rounded-[2rem] border-2 border-white/90 bg-[#ffe1d642]"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-gradient-to-br from-pink-200/10 to-indigo-300/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 left-[28%] size-72 rounded-full bg-gradient-to-tr from-amber-200/15 to-indigo-200/20 blur-3xl"
          />
          {editorialLayout ? (
            <div className="relative z-10 mb-8 flex flex-col gap-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-secondary">
                  <span
                    aria-hidden="true"
                    className="h-0.5 w-7 rounded-full bg-current"
                  />
                  Courses &amp; career preparation
                </span>

                <h2
                  id="courses-at-medcity-heading"
                  className="mt-4 max-w-4xl bg-gradient-to-r from-primary via-darkPrimary to-secondary bg-clip-text font-nunito text-3xl font-black leading-[1.04] tracking-tight text-transparent sm:text-4xl lg:text-4xl"
                >
                  Courses at Medcity International Academy
                </h2>

                <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                  Build your future with German A1-C2, IELTS, OET and PTE
                  preparation, NCLEX-RN, and Gulf nursing exam courses.
                </p>
              </div>

              <a
                href="https://medcityacademy.com/courses/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-primary hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:self-auto"
              >
                Explore all courses
                <ArrowRight
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                  size={17}
                />
              </a>
            </div>
          ) : (
            showLearningJourney ? (
              <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-gradient-to-r from-pink-50 via-white to-blue-50 px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-primary shadow-sm">
                    <GraduationCap aria-hidden="true" size={16} />
                    Medcity International Academy
                  </span>

                  <h2
                    id="courses-at-medcity-heading"
                    className="mt-5 bg-gradient-to-r from-primary via-darkPrimary to-secondary bg-clip-text font-nunito text-4xl font-black leading-[1.02] tracking-tight text-transparent sm:text-5xl lg:text-[3.25rem]"
                  >
                    Learn. Prepare.
                    <span className="mt-1 block">
                      Excel.
                    </span>
                  </h2>

                  <p className="mt-5 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                    Explore German A1-C2, IELTS, OET, PTE, NCLEX-RN, and Gulf
                    nursing exam preparation for your next career step.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href="https://medcityacademy.com/courses/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-primary to-secondary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      Explore academy courses
                      <ArrowRight
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                        size={17}
                      />
                    </a>
                    <span className="text-xs font-semibold text-slate-500">
                      6 career-focused programs
                    </span>
                  </div>
                </div>

                <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-gradient-to-br from-white via-white to-secondary/[0.06] p-4 text-slate-900 shadow-[0_20px_50px_rgba(16,44,78,0.12)] sm:p-5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-16 size-48 rounded-full bg-secondary/10 blur-3xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-16 -left-10 size-40 rounded-full bg-primary/10 blur-3xl"
                  />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-secondary">
                          Your learning path
                        </p>
                        <p className="mt-1 text-sm font-bold text-darkPrimary">
                          A clear route to your next goal
                        </p>
                      </div>
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-logoYellow/40 text-darkPrimary ring-1 ring-logoYellow/60">
                        <GraduationCap aria-hidden="true" size={20} />
                      </span>
                    </div>

                    <div
                      role="list"
                      aria-label="Learning journey steps"
                      className="mt-4 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1"
                    >
                      {learningSteps.map(
                        ({
                          step,
                          name,
                          description,
                          icon: Icon,
                          accent,
                          surface,
                          content,
                          mutedContent,
                        }) => (
                          <div
                            key={name}
                            role="listitem"
                            className={`flex min-w-0 items-center gap-3 rounded-2xl border bg-gradient-to-r p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:flex-col sm:items-start sm:p-3.5 lg:flex-row lg:items-center lg:p-3.5 ${surface}`}
                          >
                            <span
                              className={`flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ${accent}`}
                            >
                              <Icon aria-hidden="true" size={19} />
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className={`text-[10px] font-extrabold tracking-[0.12em] ${mutedContent} opacity-80`}>
                                  {step}
                                </span>
                                <p className={`text-sm font-extrabold ${content}`}>
                                  {name}
                                </p>
                              </div>
                              <p className="mt-0.5 text-xs leading-5 text-slate-600">
                                {description}
                              </p>
                            </div>
                            <ArrowRight
                              aria-hidden="true"
                              className={`ml-auto hidden size-4 shrink-0 ${mutedContent} lg:block`}
                            />
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative z-10 mx-auto max-w-2xl text-center">
                <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-secondary">
                  <GraduationCap aria-hidden="true" size={17} />
                  Learn <span className="text-blue-600">/</span> Prepare{" "}
                  <span className="text-blue-600">/</span> Excel
                </span>

                <h2
                  id="courses-at-medcity-heading"
                  className="mx-auto mt-6 max-w-2xl font-nunito text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl"
                >
                  Courses at
                  <span className="mt-2 block bg-gradient-to-r from-darkPrimary via-primary to-primary bg-clip-text text-transparent">
                    Medcity International Academy
                  </span>
                </h2>

                <p className="mx-auto mt-6 max-w-xl text-sm leading-6 text-slate-700 sm:text-base sm:leading-6">
                  Build your future with German A1-C2, IELTS, OET and PTE
                  preparation, NCLEX-RN, and Gulf nursing exam courses.
                </p>

                <a
                  href="https://medcityacademy.com/courses/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-primary to-secondary px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  Explore our courses
                  <span className="flex size-7 items-center justify-center rounded-lg bg-white/20">
                    <ArrowRight aria-hidden="true" size={17} />
                  </span>
                </a>
              </div>
            )
          )}

          {editorialLayout ? (
            <div className="relative z-10 mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {academyCourses.map((course) => (
                <CourseCard key={course.name} course={course} />
              ))}
            </div>
          ) : (
            <div className="relative z-10 mt-12 border-t border-slate-200/80 pt-8 sm:mt-14 sm:pt-10">
              <div className="mb-5 flex items-end justify-between gap-4 border-b border-slate-200/80 pb-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
                    Explore the academy
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold text-black sm:text-2xl">
                    Courses to move you forward
                  </h3>
                </div>
                <span className="shrink-0 rounded-full border border-blue-100 bg-secondary px-3 py-1.5 text-xs font-bold tracking-wide text-white shadow-sm">
                  06 COURSES
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {academyCourses.map((course) => (
                  <CourseCard key={course.name} course={course} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
