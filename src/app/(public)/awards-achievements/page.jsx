
import Image from "next/image";
import Link from "next/link";

const awards = [
  { id: 1, image: "/assets/awards/award1.png" },
  { id: 2, image: "/assets/awards/award2.png" },
  { id: 3, image: "/assets/awards/award3.png" },
  { id: 4, image: "/assets/awards/award4.png" },
  { id: 5, image: "/assets/awards/award5.png" },
  { id: 6, image: "/assets/awards/award6.png" },
  { id: 7, image: "/assets/awards/award7.png" },
];

export default function AwardsAchievementsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">

      {/* ================= HERO SECTION ================= */}

      <section className="relative isolate overflow-hidden bg-[#f7f6f4] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">

        {/* Background decorations */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#c01f53]/[0.06] blur-[100px] sm:h-[550px] sm:w-[550px]" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[350px] w-[350px] rounded-full bg-[#e9a6bd]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex items-center justify-center gap-2 text-xs font-medium text-slate-500 sm:mb-14 lg:justify-start"
          >
            <Link
              href="/"
              className="underline decoration-transparent underline-offset-4 transition-colors hover:text-[#c01f53] hover:decoration-[#c01f53]"
            >
              Home
            </Link>

            <span className="text-slate-300">/</span>

            <span className="font-bold text-[#631a33] underline underline-offset-4">
              Awards & Achievements
            </span>
          </nav>


          {/* HERO GRID */}
          <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 xl:gap-16">

            {/* LEFT CONTENT */}
            <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left">

              {/* Eyebrow */}
              <div className="flex items-center justify-center gap-3 lg:justify-start">
                <span className="h-[2px] w-8 bg-[#c01f53]" />

                <span className="text-[9px] font-extrabold tracking-[0.18em] text-[#c01f53] sm:text-xs">
                  A JOURNEY WORTH CELEBRATING
                </span>

                <span className="h-[2px] w-8 bg-[#c01f53] lg:hidden" />
              </div>


              {/* Heading */}
              <h1 className="mt-6 text-3xl font-black leading-[1.12] tracking-[-0.045em] text-slate-900 min-[400px]:text-3xl sm:mt-7 sm:text-4xl md:text-4xl lg:text-5xl">

                Recognition
                <span className="block">
                  That Reflects
                </span>

                <span className="mt-1 block bg-gradient-to-r from-darkPrimary to via-primary to-secondary bg-clip-text text-transparent">
                  Our Excellence.
                </span>

              </h1>


              {/* Description */}
              <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#716b70] sm:mt-6 sm:text-base sm:leading-8 lg:mx-0">
                Every achievement tells a story of dedication,
                meaningful partnerships and a commitment to making
                international education dreams possible. Explore
                the milestones that make us proud.
              </p>


              {/* Buttons */}
              <div className="mt-7 flex w-full flex-wrap items-center justify-center gap-3 sm:mt-8 lg:justify-start">

                <Link
                  href="#awards-gallery"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-darkPrimary px-5 py-3 text-xs font-bold text-white shadow-[0_8px_22px_rgba(192,31,83,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#a71946] sm:px-6 sm:text-sm"
                >
                  Explore Achievements

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </Link>

                <Link
                  href="/contact-us"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#e2dadd] bg-white px-5 py-3 text-xs font-bold text-[#393139] transition-all duration-300 hover:border-[#c01f53] hover:text-[#c01f53] sm:px-6 sm:text-sm"
                >
                  Get in Touch
                </Link>

              </div>


              {/* Brand statement */}
              <div className="mt-9 flex w-full items-center justify-center gap-3 border-t border-[#e5dfe2] pt-6 sm:mt-12 lg:justify-start">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f2e2e9]">
                  <span className="text-xl text-[#c01f53]">
                    ✦
                  </span>
                </div>

                <div className="text-left">
                  <p className="text-xs font-extrabold text-[#302a31] sm:text-sm">
                    Proud moments. Lasting impact.
                  </p>

                  <p className="mt-1 text-[10px] leading-5 text-[#827b82] sm:text-xs">
                    Built through trust, dedication and excellence.
                  </p>
                </div>

              </div>

            </div>


            {/* RIGHT IMAGE COMPOSITION */}
            <div className="relative mx-auto w-full min-w-0 max-w-[650px]">

              {/* Composition background */}
              <div className="pointer-events-none absolute -inset-2 rounded-[25px] bg-gradient-to-br from-[#f2e3e9] via-white to-[#f8eaf0] sm:-inset-4 sm:rounded-[30px]" />

              <div className="relative grid grid-cols-[minmax(0,1fr)_68px] items-stretch gap-2 min-[400px]:grid-cols-[minmax(0,1fr)_82px] sm:grid-cols-[minmax(0,1fr)_105px] sm:gap-3 md:grid-cols-[minmax(0,1fr)_120px] md:gap-4">

                {/* FEATURED IMAGE */}
                <div className="relative min-w-0 overflow-hidden rounded-xl border-2 border-white bg-white shadow-[0_12px_35px_rgba(55,25,38,0.10)] sm:rounded-2xl sm:border-4">

                  <div className="relative aspect-[4/3] w-full">

                    <Image
                      src={awards[6].image}
                      alt="Medcity Overseas award and recognition"
                      fill
                      priority
                      sizes="(max-width: 640px) 75vw, (max-width: 1024px) 55vw, 500px"
                      className="object-contain rounded-2xl transition-transform duration-700 hover:scale-[1.025] sm:rounded-3xl"
                    />

                  </div>

                </div>


                {/* SMALL AWARD PREVIEWS */}
                <div className="grid min-h-0 grid-rows-3 gap-2 sm:gap-3">

                  {awards.slice(1, 4).map((award) => (
                    <div
                      key={award.id}
                      className="group relative min-h-0 overflow-hidden rounded-lg border border-[#eee5e9] bg-white p-1 shadow-[0_5px_18px_rgba(55,25,38,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c01f53]/40 hover:shadow-lg sm:rounded-xl sm:p-2"
                    >

                      <Image
                        src={award.image}
                        alt="Medcity award recognition"
                        fill
                        sizes="(max-width: 640px) 82px, 120px"
                        className="object-contain p-0.5 transition-transform duration-500 group-hover:scale-105"
                      />

                    </div>
                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ================= AWARDS GALLERY ================= */}

      <section
        id="awards-gallery"
        className="relative scroll-mt-20 overflow-hidden bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >

        {/* Background accents */}
        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#f5a6c4]/10 blur-[100px]" />

        <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-[#c01f53]/[0.06] blur-[100px]" />


        <div className="relative mx-auto max-w-7xl">

          {/* Gallery heading */}
          <div className="mb-9 flex flex-col items-center text-center sm:mb-12 lg:mb-14">

            <span className="text-[10px] font-extrabold tracking-[0.2em] text-[#c01f53] sm:text-xs">
              MOMENTS WORTH CELEBRATING
            </span>

            <h2 className="mt-3 text-2xl font-black tracking-tight text-[#351526] sm:text-3xl md:text-4xl lg:text-5xl">
              Awards & Recognition
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-xs leading-7 text-slate-500 sm:text-sm md:text-base">
              A collection of milestones that reflect our
              commitment, partnerships and achievements.
            </p>

            <div className="mt-5 h-[3px] w-14 rounded-full bg-[#c01f53]" />

          </div>


          {/* Responsive image grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7">

            {awards.map((award) => (
              <div
                key={award.id}
                className="group relative min-w-0 overflow-hidden rounded-xl border border-[#eee5e9] bg-[#fffafd] p-2.5 shadow-[0_5px_25px_rgba(99,26,51,0.045)] transition-all duration-500 hover:-translate-y-1 hover:border-[#c01f53]/25 hover:shadow-[0_15px_35px_rgba(99,26,51,0.10)] sm:rounded-2xl sm:p-3 lg:rounded-3xl lg:p-4"
              >

                {/* Image */}
                <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg bg-white sm:rounded-xl lg:rounded-2xl">

                  <Image
                    src={award.image}
                    alt="Medcity Overseas award and achievement"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-1.5 transition-transform duration-700 group-hover:scale-[1.025] sm:p-2"
                  />

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>


      {/* ================= BOTTOM CTA ================= */}

      <section className="px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#631a33] via-[#8e1745] to-[#c01f53] px-5 py-10 text-center text-white shadow-[0_20px_50px_rgba(128,20,65,0.13)] sm:rounded-3xl sm:px-10 sm:py-14 lg:px-12 lg:py-16">

          {/* Decorations */}
          <div className="pointer-events-none absolute -right-20 -top-28 h-64 w-64 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -bottom-32 -left-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10">

            <span className="text-2xl sm:text-3xl">
              ✦
            </span>

            <h2 className="mt-4 text-xl font-black tracking-tight sm:text-2xl md:text-3xl lg:text-4xl">
              Be Part of Our Next Success Story
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-xs leading-7 text-white/75 sm:mt-4 sm:text-sm md:text-base">
              Your dreams deserve the right guidance. Let&apos;s take
              the next step towards your international future together.
            </p>

            <Link
              href="/contact-us"
              className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-2xl bg-white px-6 py-3 text-xs font-extrabold text-[#a3174b] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#fff0f5] sm:mt-8 sm:px-7 sm:text-sm"
            >
              Get Free Counselling
              <span>↗</span>
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
