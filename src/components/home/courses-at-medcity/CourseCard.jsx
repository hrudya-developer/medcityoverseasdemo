import { ArrowRight } from "lucide-react";

const COURSES_URL = "https://medcityacademy.com/courses/";

export default function CourseCard({ course }) {
  const {
    name,
    description,
    label,
    mark,
    icon: Icon,
    banner,
    href = COURSES_URL,
  } = course;

  return (
    <article className="group flex h-full min-h-[19rem] flex-col overflow-hidden rounded-3xl border border-white bg-white shadow-sm ring-1 ring-slate-200/70 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10" data-aos="fade-left">
      <div
        className={`relative flex h-28 items-center justify-between overflow-hidden bg-gradient-to-br px-4 text-white ${banner}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-7 -top-12 size-36 rounded-full border-[18px] border-white/15"
        />
        <div className="relative flex min-w-0 items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30">
            <Icon aria-hidden="true" size={23} strokeWidth={1.8} />
          </span>
          <span className="truncate text-[11px] font-extrabold tracking-[0.16em] text-white/90">
            {label}
          </span>
        </div>
        <span className="relative ml-2 max-w-[42%] text-right font-nunito text-2xl font-extrabold leading-tight text-white/45">
          {mark}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h4 className="text-base font-extrabold leading-snug text-darkPrimary sm:text-lg">
          {name}
        </h4>
        <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-secondary transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Explore course
          <ArrowRight
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
            size={17}
          />
        </a>
      </div>
    </article>
  );
}
