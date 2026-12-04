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
    position: "left-[36%] top-[10%]",
    gradient: "from-[#4338ca] via-[#6366f1] to-[#a855f7]",
    shadow: "shadow-indigo-700/25",
    accentColor: "bg-[#ddd6fe]",
    textColor: "text-white",
    iconColor: "bg-white/20 text-white ring-1 ring-white/30",
    descriptionColor: "text-white/85",
  },
  {
    step: "02",
    name: "Prepare",
    description: "Get focused coaching.",
    icon: MonitorPlay,
    position: "right-[5%] top-[55%]",
    gradient: "from-[#c2185b] via-[#d81b60] to-[#e94b83]",
    shadow: "shadow-pink-700/25",
    accentColor: "bg-[#fbcfe8]",
    textColor: "text-white",
    iconColor: "bg-white/20 text-white ring-1 ring-white/30",
    descriptionColor: "text-white/85",
  },
  {
    step: "03",
    name: "Excel",
    description: "Grow with confidence.",
    icon: GraduationCap,
    position: "left-[5%] top-[55%]",
    gradient: "from-[#a85a08] via-[#d18818] to-[#f2b84b]",
    shadow: "shadow-amber-700/25",
    accentColor: "bg-[#fde68a]",
    textColor: "text-white",
    iconColor: "bg-white/20 text-white ring-1 ring-white/30",
    descriptionColor: "text-white/85",
  },
];

export default function CoursesAtMedcity() {
  return (
    <section
      id="courses-at-medcity"
      aria-labelledby="courses-at-medcity-heading"
      className="scroll-mt-10 bg-gray-50 py-14 sm:py-16 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" data-aos="fade-up">
        <div className="relative isolate overflow-hidden rounded-[2rem] border-2 border-white/90 bg-[#f7fbff] p-5 shadow-md shadow-slate-900/[0.06] sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-gradient-to-br from-pink-200/10 to-indigo-300/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 left-[28%] size-72 rounded-full bg-gradient-to-tr from-amber-200/15 to-indigo-200/20 blur-3xl"
          />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full opacity-[0.14]"
            viewBox="0 0 640 420"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <pattern
                id="courses-at-medcity-pattern"
                width="160"
                height="160"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M-40 0h80l40 40v40l-40 40h-80M-40 12h74l34 34v28l-34 34h-74M-40 24h68l28 28v16l-28 28h-68"
                  fill="none"
                  stroke="#7189a3"
                  strokeWidth="1.2"
                />
              </pattern>
              <linearGradient id="courses-at-medcity-pattern-fade" x2="1" y2="1">
                <stop stopColor="white" stopOpacity="0.8" />
                <stop offset="0.5" stopColor="white" stopOpacity="0.35" />
                <stop offset="1" stopColor="white" stopOpacity="0.75" />
              </linearGradient>
              <mask id="courses-at-medcity-pattern-mask">
                <rect width="640" height="420" fill="url(#courses-at-medcity-pattern-fade)" />
              </mask>
            </defs>
            <rect
              width="640"
              height="420"
              fill="url(#courses-at-medcity-pattern)"
              mask="url(#courses-at-medcity-pattern-mask)"
            />
          </svg>

          <div className="relative grid items-center gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10">
            <div className="max-w-2xl text-center md:text-left">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-secondary">
                <GraduationCap aria-hidden="true" size={17} />
                Learn <span className="text-blue-600">/</span> Prepare{" "}
                <span className="text-blue-600">/</span> Excel
              </span>

              <h2
                id="courses-at-medcity-heading"
                className="mx-auto mt-6 max-w-2xl font-nunito text-3xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-4xl md:mx-0 lg:text-5xl"
              >
                Courses at
                <span className="mt-2 block bg-gradient-to-r from-darkPrimary via-primary to-primary bg-clip-text text-transparent">
                  Medcity International Academy
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-6 text-slate-700 sm:text-base sm:leading-6 md:mx-0">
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

              {/* <div className="mt-8 flex max-w-3xl items-center justify-center gap-3 border-t border-slate-200/80 pt-5 text-sm font-semibold text-slate-600 lg:justify-start">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-100 to-blue-100 text-primary">
                  <GraduationCap aria-hidden="true" size={19} />
                </span>
                Practical learning. Clear next steps.
              </div> */}
            </div>

            <div
              role="list"
              aria-label="Learning journey steps"
              className="relative mx-auto aspect-[5/4] w-full max-w-[500px]"
            >
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 size-full"
                viewBox="0 0 500 400"
                fill="none"
              >
                <defs>
                  <linearGradient
                    id="learning-journey-path"
                    x1="95"
                    y1="80"
                    x2="405"
                    y2="390"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#f9a8d4" />
                    <stop offset="0.5" stopColor="#c7d2fe" />
                    <stop offset="1" stopColor="#fcd34d" />
                  </linearGradient>
                </defs>
                <path
                  d="M250 180 L335 290 L165 290 Z"
                  className="opacity-35 blur-[3px]"
                  stroke="#a5b4fc"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M250 180 L335 290 L165 290 Z"
                  stroke="url(#learning-journey-path)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="292.5" cy="235" r="5" fill="#fff" stroke="#c7d2fe" strokeWidth="2.5" />
                <circle cx="250" cy="290" r="5" fill="#fff" stroke="#c7d2fe" strokeWidth="2.5" />
                <circle cx="207.5" cy="235" r="5" fill="#fff" stroke="#c7d2fe" strokeWidth="2.5" />
              </svg>

              {learningSteps.map(
                ({
                  name,
                  step,
                  description,
                  icon: Icon,
                  position,
                  gradient,
                  shadow,
                  accentColor,
                  textColor,
                  iconColor,
                  descriptionColor,
                }) => (
                  <div
                    key={name}
                    role="listitem"
                    className={`absolute ${position} flex aspect-square min-h-0 w-[28%] flex-col items-center justify-center rounded-2xl border border-white/70 bg-gradient-to-br p-2 text-center shadow-xl ring-1 ring-white/20 transition duration-200 hover:-translate-y-1 hover:shadow-2xl sm:rounded-3xl sm:p-3 ${gradient} ${shadow} ${textColor}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute right-3 top-3 h-1 w-6 rounded-full opacity-80 ${accentColor}`}
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute right-3 top-3 h-6 w-1 rounded-full opacity-80 ${accentColor}`}
                    />
                    <span className="absolute left-3 top-3 text-[8px] font-extrabold tracking-[0.12em] text-white/75 sm:text-[9px]">
                      {step}
                    </span>
                    <span
                      className={`mb-1 flex size-6 shrink-0 items-center justify-center rounded-xl sm:mb-1.5 sm:size-7 lg:mb-2 lg:size-9 ${iconColor}`}
                    >
                      <Icon aria-hidden="true" size={18} />
                    </span>
                    <p className="px-1 text-[10px] font-extrabold leading-tight sm:text-xs lg:text-base">
                      {name}
                    </p>
                    <p
                      className={`mt-1 hidden max-w-full text-[8px] leading-[10px] min-[360px]:block lg:text-xs lg:leading-4 ${descriptionColor}`}
                    >
                      {description}
                    </p>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="mt-15">
          <div className="mb-5 flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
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
      </div>
    </section>
  );
}
