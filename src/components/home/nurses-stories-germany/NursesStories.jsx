
import Image from "next/image";
import Link from "next/link";
import MyStar from "./YellowStar";

export default function NursesStories() {
  return (
    <section
      aria-labelledby="nurses-stories-title"
      className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl" data-aos="fade-up">
        <div className="grid overflow-hidden rounded-[28px] shadow-[0_30px_90px_rgba(4,44,63,0.16)] lg:grid-cols-2 lg:rounded-[36px]">

          {/* LEFT CONTENT */}
          <div className="group relative flex flex-col justify-center overflow-hidden bg-[#052c40] px-6 py-12 sm:px-10 sm:py-14 lg:px-12 xl:px-16">

            {/* Ambient background */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#c52d65]/20 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#e6a7b9]/10 blur-[100px]" />

            <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />

            <div className="relative z-10">

              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#f4a8c0]/25 bg-[#f4a8c0]/10 px-4 py-2.5 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-[#f4a8c0] opacity-70" />
                  <span className="relative h-2 w-2 rounded-full bg-[#f4a8c0]" />
                </span>
                <span className="text-[10px] font-bold tracking-[0.22em] text-[#ffd9e5] sm:text-xs">
                  REAL STORIES · REAL SUCCESS
                </span>
              </div>

              {/* Heading */}
              <h2
                id="nurses-stories-title"
                className="mt-8 max-w-xl text-3xl font-extrabold leading-[1.13] tracking-tight text-white sm:text-4xl md:text-4xl lg:text-5xl"
              >
                Every Journey
                <br />
                Begins With a
                <br />
                <span className="relative inline-block text-[#f4a4bd]">
                  Dream.
                  <span className="absolute -bottom-2 left-0 h-1 w-3/4 rounded-full bg-gradient-to-r from-logoYellow to-transparent" />
                </span>
              </h2>

              <p className="mt-8 max-w-md text-sm leading-8 text-[#c5d6df] sm:text-base">
                From ambitious beginnings to successful careers in
                Germany, discover the inspiring journeys of nurses
                who turned their dreams into reality.
                <span className="font-semibold text-white">
                  {" "}Your story could be next.
                </span>
              </p>

              {/* CTA */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/nurses-stories-germany"
                  className="group/button inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-2.5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(216,60,115,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(216,60,115,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a4bd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#052c40]"
                >
                  Explore Their Stories
                  <span className="text-lg transition-transform duration-300 group-hover/button:translate-x-1">
                    →
                  </span>
                </Link>
              </div>

              {/* Trust rating */}
              <div className="mt-11 flex flex-wrap items-center gap-4 border-t border-white/10 pt-7">
                <div className="flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-3">
                  <MyStar />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-extrabold text-white">
                      4.8/5
                    </span>
                    <span className="rounded-full bg-[#e9bd79]/15 px-2 py-1 text-[9px] font-bold tracking-wider text-[#f3ce91]">
                      EXCELLENT
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#a9c0cc]">
                    Trusted by 500+ Nurses
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT IMAGE PANEL */}
          
<div className="group relative flex min-h-[430px] flex-col overflow-hidden bg-[#eaf0f5] sm:min-h-[520px] lg:min-h-[600px]">

  {/* Background gradient */}
  <div className="absolute inset-0 bg-gradient-to-br from-[#f8fafc] via-[#eaf1f7] to-[#d5e3ef]" />

  {/* Decorative light */}
  <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#8bb9dc]/30 blur-[90px]" />
  <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-white/90 blur-[90px]" />

  {/* Pattern */}
  <div className="pointer-events-none absolute inset-0 opacity-[0.20] [background-image:radial-gradient(#6485a2_0.8px,transparent_0.8px)] [background-size:22px_22px]" />

  {/* Top header */}
  <div className="relative z-20 flex items-center justify-between px-6 pt-7 sm:px-9 sm:pt-9">
    <span className="rounded-full border border-white/90 bg-white/75 px-4 py-2 text-[10px] font-extrabold tracking-[0.18em] text-[#315b7c] shadow-sm backdrop-blur-md sm:text-xs">
      NURSE SUCCESS STORIES
    </span>

    <div className="flex items-center gap-2 text-sm font-bold text-primary">
      <span>GERMANY</span>
      <span className="text-secondary">✦</span>
    </div>
  </div>

  {/* Main image */}
  <div className="relative flex flex-1 items-end justify-center px-3 pt-8">

    {/* Outer circle */}
    <div className="absolute bottom-12 left-1/2 aspect-square w-[270px] -translate-x-1/2 rounded-full border border-white/90 bg-gradient-to-br from-white/90 via-[#e9f2f9]/80 to-[#b9d2e5]/60 shadow-[0_20px_70px_rgba(48,91,125,0.12)] sm:w-[370px] lg:w-[390px] xl:w-[420px]" />

    {/* Inner circle */}
    <div className="absolute bottom-16 left-1/2 aspect-square w-[220px] -translate-x-1/2 rounded-full border border-secondary/20 bg-[#dceaf4]/40 sm:w-[310px] lg:w-[330px]" />

    {/* Image glow */}
    <div className="absolute bottom-12 left-1/2 h-52 w-52 -translate-x-1/2 rounded-full bg-[#83b5d9]/30 blur-[65px]" />

    {/* Nurse image */}
    <div className="relative z-10 h-[300px] w-full max-w-[470px] transition-transform duration-700 ease-out group-hover:scale-[1.035] sm:h-[400px] lg:h-[420px] xl:h-[460px]">
      <Image
        src="/assets/nursing-germany.png"
        alt="Smiling nurses in professional blue nursing uniforms"
        fill
        priority
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
        className="pointer-events-none select-none object-contain object-bottom"
      />
    </div>

    {/* Floating success card */}
    <div className="absolute bottom-8 left-4 z-20 rounded-2xl border border-white/90 bg-white/90 p-3.5 shadow-[0_15px_40px_rgba(48,76,103,0.12)] backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-2 sm:bottom-10 sm:left-8 sm:p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#e4eff8] to-[#bfd7e9] text-xl">
          ✨
        </div>

        <div>
          <p className="text-lg font-extrabold text-[#123b58]">
            500+
          </p>
          <p className="text-[10px] font-semibold text-[#647f95] sm:text-xs">
            Dreams & Stories
          </p>
        </div>
      </div>
    </div>

    {/* Floating Germany card */}
    <div className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-xl border border-white/90 bg-white/80 px-3 py-3 shadow-lg backdrop-blur-xl sm:right-8 sm:px-4">
      <div className="flex items-center gap-2">
        <span className="text-xl">🇩🇪</span>
        <div>
          <p className="text-[10px] font-extrabold text-primary">
            Germany
          </p>
          <p className="text-[9px] text-[#71899e]">
            A new beginning
          </p>
        </div>
      </div>
    </div>

  </div>

  {/* Bottom caption */}
  <div className="relative z-20 px-5 pb-7 pt-4 text-center sm:pb-9">
    <div className="mx-auto mb-3 h-px w-14 bg-[#6796b9]/50" />
    <p className="text-xs font-semibold tracking-wide text-[#526f87] sm:text-sm">
      Your journey could be our next inspiration.
    </p>
  </div>

</div>


        </div>
      </div>
    </section>
  );
}
