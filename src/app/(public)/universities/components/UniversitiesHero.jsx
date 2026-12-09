
import Link from "next/link";

import {
  ArrowRight,
  Building2,
  Globe2,
  GraduationCap,
  MapPin,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function UniversitiesHero() {
  const benefits = [
    {
      icon: Building2,
      title: "Global Universities",
      // description: "Explore world-class institutions",
      color: "text-[#c01f53]",
      iconBg: "bg-[#c01f53]/10",
      cardBg: "from-[#fff0f5] to-white",
      border: "border-[#c01f53]/15",
      glow: "bg-[#c01f53]/10",
    },
    {
      icon: Globe2,
      title: "Study Destinations",
      // description: "Discover opportunities worldwide",
      color: "text-[#0466af]",
      iconBg: "bg-[#0466af]/10",
      cardBg: "from-[#eaf6ff] to-white",
      border: "border-[#0466af]/15",
      glow: "bg-[#0466af]/10",
    },
    {
      icon: ShieldCheck,
      title: "Expert Guidance",
      // description: "Support at every step",
      color: "text-[#a46b13]",
      iconBg: "bg-[#f5d995]/30",
      cardBg: "from-[#fff8e9] to-white",
      border: "border-[#d8aa51]/20",
      glow: "bg-[#e6b94f]/10",
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#fbfcff]">

      {/* BACKGROUND DECORATIONS */}
      <div className="pointer-events-none absolute -left-40 -top-32 h-[400px] w-[400px] rounded-full bg-[#c01f53]/[0.07] blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-[#0466af]/[0.07] blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#f0d88b]/10 blur-[100px]" />

      {/* HERO CONTENT */}
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 sm:px-7 sm:py-16 lg:min-h-[680px] lg:grid-cols-[1.05fr_.95fr] lg:gap-8 lg:px-8 lg:py-16">

        {/* LEFT CONTENT */}
        <div className="relative z-10 text-center lg:text-left">

          {/* BREADCRUMB */}
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex items-center justify-center gap-2 text-xs font-medium text-slate-400 sm:text-sm lg:justify-start"
          >
            <Link href="/" className="transition hover:text-primary">
              Home
            </Link>

            <span>/</span>

            <span className="font-bold text-slate-700">
              Universities
            </span>
          </nav>

          {/* EYEBROW */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c01f53]/15 bg-white px-4 py-2 shadow-sm">
            <span className="grid size-7 place-items-center rounded-full bg-[#c01f53]/10 text-primary">
              <GraduationCap size={17} />
            </span>

            <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-primary sm:text-xs">
              Your Global Education Journey
            </span>

            <Sparkles size={14} className="text-[#d5a42b]" />
          </div>

          {/* HEADING */}
          <h1 className="mx-auto max-w-2xl text-3xl font-black leading-[1.12] tracking-[-1.5px] text-black sm:text-4xl sm:leading-[1.12] md:text-5xl lg:mx-0 lg:text-5xl xl:text-5xl">
            Explore Top
            <span className="relative mx-2 inline-block bg-gradient-to-r from-[#c01f53] via-[#a52a63] to-[#0466af] bg-clip-text text-transparent">
              Universities
            </span>
            <span className="mt-2 block">
              Abroad for Indian Students
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8 lg:mx-0">
            Discover internationally recognized universities across
            leading study destinations. Compare institutions,
            explore courses, and find the right opportunity to
            shape your future.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">

            <a
              href="#study-destinations"
              className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-[#c01f53] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(192,31,83,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#631a33] hover:shadow-lg"
            >
              Explore Destinations

              <span className="grid size-7 place-items-center rounded-full bg-white/20 transition-transform group-hover:translate-x-1">
                <ArrowRight size={17} />
              </span>
            </a>

            <Link
              href="/courses"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-[#0466af]/20 bg-[#0466af]/[0.06] px-6 py-3.5 text-sm font-bold text-[#0466af] transition-all duration-300 hover:-translate-y-1 hover:border-[#0466af] hover:bg-[#0466af] hover:text-white"
            >
              <Search size={17} />
              Find a Course
            </Link>
          </div>

          {/* BENEFIT CARDS */}
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-2.5 text-left sm:gap-4 lg:mx-0">

            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className={`group relative isolate overflow-hidden rounded-2xl border ${item.border} bg-gradient-to-br ${item.cardBg} p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-4`}
                >
                 
                  <div className={`mb-3 grid size-10 place-items-center rounded-xl ${item.iconBg} ${item.color} transition-transform duration-300 group-hover:scale-110 sm:size-11`}>
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-[11px] font-extrabold leading-4 text-[#17243b] sm:text-sm sm:leading-5">
                    {item.title}
                  </h3>

                  <p className="mt-1 hidden text-[11px] leading-4 text-slate-500 sm:block">
                    {item.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>

        {/* RIGHT SIDE VISUAL */}
        <HeroVisual />

      </div>
    </section>
  );
}

/* =====================================================
   HERO VISUAL
===================================================== */

function HeroVisual() {
  return (
    <div className="relative mx-auto hidden h-[540px] w-full max-w-[570px] lg:block">

      {/* ORBIT RINGS */}
      <div className="absolute left-1/2 top-1/2 size-[490px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#0466af]/20" />

      <div className="absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c01f53]/15" />

      <div className="absolute left-1/2 top-1/2 size-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-slate-300/60" />

      {/* FLIGHT PATH */}
      <div className="absolute right-12 top-10 h-28 w-48 rotate-[-18deg] rounded-[50%] border-t-2 border-dashed border-[#c01f53]/40" />

      {/* AIRPLANE */}
      <div className="absolute right-16 top-7 z-20 rotate-[18deg] text-primary">
        <Plane size={34} fill="currentColor" />
      </div>

      {/* MAIN GLOBE */}
      <div className="absolute left-1/2 top-1/2 size-[340px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-white/60 bg-gradient-to-br from-[#d94d7b] via-[#8c315d] to-[#0466af] shadow-[0_35px_90px_rgba(99,26,51,0.25)]">

        {/* GLOBE LIGHTS */}
        <div className="absolute -left-16 -top-16 size-60 rounded-full bg-[#ffabc6]/40 blur-[65px]" />

        <div className="absolute -bottom-16 -right-12 size-64 rounded-full bg-[#2c9edb]/50 blur-[65px]" />

        <div className="absolute bottom-0 left-1/4 size-48 rounded-full bg-[#631a33]/30 blur-[60px]" />

        {/* GLOBE LINES */}
        <div className="absolute left-1/2 top-[5%] h-[90%] w-[35%] -translate-x-1/2 rounded-[50%] border border-white/25" />

        <div className="absolute left-1/2 top-[5%] h-[90%] w-[70%] -translate-x-1/2 rounded-[50%] border border-white/20" />

        <div className="absolute left-[5%] top-[30%] h-[40%] w-[90%] rounded-[50%] border border-white/20" />

        <div className="absolute left-[10%] top-[43%] h-[20%] w-[80%] rounded-[50%] border border-white/15" />

        {/* CONTINENT DOTS */}
        <GlobeDots />

        {/* CENTER CARD */}
        <div className="absolute inset-0 grid place-items-center">
          <div className="rounded-3xl border border-white/30 bg-white/15 px-7 py-6 text-center shadow-xl backdrop-blur-xl">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-white text-primary shadow-lg">
              <GraduationCap size={28} />
            </div>

            <p className="mt-3 text-sm font-black leading-5 text-white">
              Your Future
              <br />
              Starts Here
            </p>

            <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-[#f7ec22]" />
          </div>
        </div>

        {/* NETWORK POINTS */}
        <span className="absolute left-[17%] top-[40%] size-2 rounded-full bg-white shadow-[0_0_15px_white]" />

        <span className="absolute right-[17%] top-[34%] size-2 rounded-full bg-white shadow-[0_0_15px_white]" />

        <span className="absolute bottom-[20%] left-[48%] size-2 rounded-full bg-white shadow-[0_0_15px_white]" />

        <span className="absolute bottom-[30%] right-[22%] size-2 rounded-full bg-white shadow-[0_0_15px_white]" />
      </div>

      {/* FLOATING DESTINATION CARD */}
      <div className="absolute -left-1 top-[24%] z-20 flex items-center gap-3 rounded-2xl border border-white bg-white p-3.5 shadow-[0_15px_40px_rgba(15,23,42,0.10)]">
        <div className="grid size-10 place-items-center rounded-xl bg-[#eaf6ff] text-[#0466af]">
          <MapPin size={21} />
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Discover
          </p>
          <p className="text-sm font-extrabold text-[#17243b]">
            Global Destinations
          </p>
        </div>
      </div>

      {/* FLOATING UNIVERSITY CARD */}
      <div className="absolute -right-1 bottom-[22%] z-20 flex items-center gap-3 rounded-2xl border border-white bg-white p-3.5 shadow-[0_15px_40px_rgba(15,23,42,0.10)]">
        <div className="grid size-10 place-items-center rounded-xl bg-[#fff0f5] text-primary">
          <Building2 size={21} />
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Your Journey
          </p>
          <p className="text-sm font-extrabold text-[#17243b]">
            Starts With Us
          </p>
        </div>
      </div>

      {/* DECORATIVE DOTS */}
      <span className="absolute bottom-[15%] left-[13%] size-2 rounded-full bg-primary/50" />

      <span className="absolute right-[10%] top-[32%] size-2 rounded-full bg-secondary/50" />

      <span className="absolute right-[22%] top-[13%] size-2 rounded-full bg-[#d5a42b]" />

    </div>
  );
}

/* =====================================================
   GLOBE DOTS
===================================================== */

function GlobeDots() {
  const dots = [
    [18, 30], [22, 28], [26, 32], [30, 30], [34, 34],
    [38, 30], [42, 31], [46, 36], [50, 34], [54, 38],
    [58, 36], [62, 39], [66, 42], [70, 41], [74, 45],
    [25, 40], [29, 43], [33, 42], [37, 46], [41, 43],
    [45, 48], [49, 46], [53, 50], [57, 47], [61, 51],
    [65, 49], [69, 53], [32, 54], [36, 57], [40, 55],
    [44, 60], [48, 57], [52, 61], [56, 59], [60, 63],
    [41, 66], [45, 69], [49, 67], [53, 71], [65, 30],
    [68, 32], [72, 34], [75, 36], [78, 38],
  ];

  return (
    <>
      {dots.map(([left, top], index) => (
        <span
          key={index}
          className="absolute size-1.5 rounded-full bg-white/80 shadow-[0_0_7px_rgba(255,255,255,0.45)]"
          style={{
            left: `${left}%`,
            top: `${top}%`,
          }}
        />
      ))}
    </>
  );
}
