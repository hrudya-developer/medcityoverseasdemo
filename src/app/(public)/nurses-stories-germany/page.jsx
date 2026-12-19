
import Image from "next/image";
import Link from "next/link";
import MyStar from "@/components/home/nurses-stories-germany/YellowStar";

const testimonials = [
  {
    id: 1,
    name: "Anjali Thomas",
    role: "Registered Nurse",
    location: "Kerala, India",
    image: "/images/testimonials/anjali.jpg",
    initials: "AT",
    cardBg: "bg-[#fff0f5]",
    avatarBg: "bg-[#f8d1e1]",
    accent: "text-[#bd2458]",
    tag: "bg-white/80 text-[#bd2458]",
    quote:
      "Moving to Germany was always a dream for me. The guidance and support throughout my journey made the entire process much easier. Today, I am happy to be building my nursing career in Germany.",
  },
  {
    id: 2,
    name: "Maria Joseph",
    role: "Staff Nurse",
    location: "Kochi, India",
    image: "/images/testimonials/maria.jpg",
    initials: "MJ",
    cardBg: "bg-[#f0edff]",
    avatarBg: "bg-[#dcd4ff]",
    accent: "text-[#6950b7]",
    tag: "bg-white/80 text-[#6950b7]",
    quote:
      "From preparing for the language exams to understanding the documentation process, every step felt more manageable with the right guidance. It has been a wonderful new chapter in my life.",
  },
  {
    id: 3,
    name: "Sneha Mathew",
    role: "Registered Nurse",
    location: "Thrissur, India",
    image: "/images/testimonials/sneha.jpg",
    initials: "SM",
    cardBg: "bg-[#eaf4ff]",
    avatarBg: "bg-[#cfe5ff]",
    accent: "text-[#1766a5]",
    tag: "bg-white/80 text-[#1766a5]",
    quote:
      "Starting a career abroad seemed challenging at first. Having someone guide me through the process gave me more confidence. I am grateful for the support I received along the way.",
  },
  {
    id: 4,
    name: "Divya George",
    role: "Nursing Professional",
    location: "Calicut, India",
    image: "/images/testimonials/divya.jpg",
    initials: "DG",
    cardBg: "bg-[#fff0e8]",
    avatarBg: "bg-[#ffddc9]",
    accent: "text-[#bd6237]",
    tag: "bg-white/80 text-[#bd6237]",
    quote:
      "Learning German and preparing for an international career required patience and dedication. The journey taught me so much, and I am excited about the opportunities ahead.",
  },
  {
    id: 5,
    name: "Reshma Wilson",
    role: "Registered Nurse",
    location: "Kottayam, India",
    image: "/images/testimonials/reshma.jpg",
    initials: "RW",
    cardBg: "bg-[#eaf7f1]",
    avatarBg: "bg-[#ccebdd]",
    accent: "text-[#28785b]",
    tag: "bg-white/80 text-[#28785b]",
    quote:
      "The entire experience helped me understand what it takes to pursue a nursing career in Germany. Every milestone brought me closer to my dream.",
  },
  {
    id: 6,
    name: "Neethu Paul",
    role: "Staff Nurse",
    location: "Kannur, India",
    image: "/images/testimonials/neethu.jpg",
    initials: "NP",
    cardBg: "bg-[#fff5e4]",
    avatarBg: "bg-[#ffe4b8]",
    accent: "text-[#a56a17]",
    tag: "bg-white/80 text-[#a56a17]",
    quote:
      "A new country, a new language and a new professional journey! Looking back, I feel proud of how far I have come. Taking the first step was the best decision for my career.",
  },
];

function NurseAvatar({ item, size = "large" }) {
  const dimensions =
    size === "large"
      ? "h-[76px] w-[76px] sm:h-[88px] sm:w-[88px]"
      : "h-10 w-10";

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full border-[4px] border-white ${dimensions} ${item.avatarBg} shadow-md`}
    >
      <Image
        src={item.image}
        alt={`${item.name} profile`}
        fill
        sizes={size === "large" ? "88px" : "40px"}
        className="object-cover"
      />
    </div>
  );
}

function TestimonialCard({ item, index }) {
  return (
    <article
      className={`group relative flex h-full min-h-[390px] flex-col overflow-hidden rounded-[28px] ${item.cardBg} p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(40,20,50,0.12)] sm:p-7`}
    >
      {/* Decorative circles */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border-[25px] border-white/30 transition-transform duration-700 group-hover:scale-125" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-white/30 blur-2xl" />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <MyStar /> <MyStar /> <MyStar /> <MyStar /> <MyStar />
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-[9px] font-extrabold tracking-[0.12em] ${item.tag}`}
        >
          SUCCESS STORY
        </span>
      </div>

      {/* Quote */}
      <div className="relative z-10 mt-8 flex-1">
        <span className={`font-serif text-7xl leading-[0.6] ${item.accent} opacity-30`}>
          “
        </span>

        <p className="mt-2 text-[13px] font-medium leading-[1.95] text-[#514957] sm:text-sm">
          {item.quote}
        </p>
      </div>

      {/* Germany label */}
      <div className="relative z-10 mt-6 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-base">
          🇩🇪
        </span>
        <span className={`text-[11px] font-bold ${item.accent}`}>
          Nursing career in Germany
        </span>
      </div>

      {/* Profile */}
      <div className="relative z-10 mt-6 flex items-center gap-3 border-t border-black/5 pt-5">
        <NurseAvatar item={item} />

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-extrabold text-[#302633]">
            {item.name}
          </h3>
          <p className="mt-1 text-[11px] font-semibold text-[#716775]">
            {item.role}
          </p>
          <p className="mt-1 text-[10px] text-[#918795]">
            {item.location}
          </p>
        </div>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/80 text-base transition-all duration-300 group-hover:bg-[#302633] group-hover:text-white ${item.accent}`}
          aria-hidden="true"
        >
          ↗
        </span>
      </div>
    </article>
  );
}

export default function NursesTestimonialsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fffafd]">
     
      

{/* ================= MODERN HERO ================= */}

<section className="relative isolate overflow-hidden bg-gradient-to-br from-[#fff8fa] via-white to-[#fff0f5] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">

  {/* Background Decorations */}
  <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#f5a6c4]/20 blur-[100px]" />
  <div className="pointer-events-none absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-[#c01f53]/10 blur-[100px]" />

  <div className="relative mx-auto max-w-7xl">

    {/* Breadcrumb */}
    <nav
      aria-label="Breadcrumb"
      className="mb-7 flex items-center gap-2 text-xs font-medium text-slate-500 lg:mb-10 underline"
    >
      <Link href="/" className="transition-colors hover:text-[#c01f53]">
        Home
      </Link>
      <span className="text-slate-300">/</span>
      <span className="font-bold text-[#c01f53]">
        Nurses in Germany
      </span>
    </nav>

    {/* Main Layout */}
    <div className="relative grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-0">

      {/* LEFT CONTENT PANEL */}
      <div className="relative z-10 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#64132f] via-[#202e4e] to-[#1c2b5e] px-6 py-9 text-white shadow-[0_25px_65px_rgba(128,20,65,0.22)] sm:rounded-[36px] sm:px-10 sm:py-12 lg:col-span-6 lg:rounded-[38px] lg:px-12 lg:py-14 xl:mr-[-35px]">

        {/* Decorative Elements */}
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#f9a8d4]/10 blur-3xl" />

        <div className="relative z-10">

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f9d66b] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f9d66b]" />
            </span>
            <span className="text-[9px] font-extrabold tracking-[0.18em] text-white/95 sm:text-[10px]">
              REAL STORIES. REAL INSPIRATION.
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-7 max-w-xl text-[36px] font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-[48px] xl:text-[54px]">
            Dreams don&apos;t stop
            <span className="mt-1 block bg-gradient-to-r from-[#fac94d] via-[#fffddd] to-white bg-clip-text text-transparent">
              at borders.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-md text-sm leading-7 text-white/85 sm:text-[15px] sm:leading-8">
            From Kerala to Germany, discover the journeys of nurses who turned
            their ambitions into new beginnings. Their experiences could inspire
            your next step.
          </p>

          {/* Small Highlight */}
          <div className="mt-7 flex items-center gap-3">
            <div className="flex -space-x-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#8e1745] bg-[#ffe4ec] text-base">
                👩‍⚕️
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#8e1745] bg-[#fce7f3] text-base">
                🏥
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#8e1745] bg-[#fef3c7] text-base text-darkPrimary">
                🇩🇪
              </span>
            </div>
            <div>
              <p className="text-xs font-bold text-white">
                Every journey has a story.
              </p>
              <p className="mt-0.5 text-[10px] text-white/65">
                Yours could be next.
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row">
            <Link
              href="#nurse-stories"
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 text-xs font-extrabold text-[#a3174b] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#fff0f5] sm:text-sm"
            >
              Discover their stories
              <span className="transition-transform duration-300 group-hover:translate-y-1">
                ↓
              </span>
            </Link>

            <Link
              href="/contact-us"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-xs font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 sm:text-sm"
            >
              Start your journey
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>
          </div>

          {/* Bottom Accent */}
          <div className="mt-10 h-px w-full bg-gradient-to-r from-white/40 via-white/15 to-transparent" />
          <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.2em] text-white/55">
            Inspiring journeys • New beginnings • Germany
          </p>

        </div>
      </div>

    
{/* RIGHT IMAGE AREA */}
<div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[28px] bg-gradient-to-br from-[#fff0f5] via-[#fce7ef] to-[#f8d5e3] px-4 py-12 sm:min-h-[460px] sm:rounded-[36px] sm:px-8 lg:col-span-6 lg:min-h-[490px] lg:rounded-[38px]">

  {/* Soft Background Decorations */}
  <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/70 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#c01f53]/10 blur-3xl" />

  
{/* Germany Map - Circular Floating Element */}
<div className="absolute -right-3 -top-3 z-20 flex h-24 w-24 items-center justify-center rounded-full border-[5px] border-white bg-white shadow-[0_12px_35px_rgba(99,19,52,0.16)] sm:-right-1 sm:top-3 sm:h-32 sm:w-32 sm:border-[6px] lg:right-5 lg:top-5 lg:h-36 lg:w-36">

  {/* Inner Circle */}
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#fff0f5] to-[#f8d5e3]">

    <Image
      src="/assets/germany-map.png"
      alt="Map of Germany"
      width={250}
      height={250}
      className="h-[78%] w-[78%] object-contain"
    />

    
  </div>
</div>


  {/* Decorative Circle */}
  <div className="pointer-events-none absolute right-10 top-12 h-52 w-52 rounded-full border border-white/70 sm:right-16 sm:top-10 sm:h-64 sm:w-64" />



  {/* Image Composition */}
  <div className="relative z-10 grid w-full max-w-[490px] grid-cols-2 items-center gap-3 sm:gap-5">

    {/* Nurse Image 1 */}
    <div className="relative">
      <div className="group relative aspect-[4/4.5] overflow-hidden rounded-[24px] border-[6px] border-white bg-white shadow-[0_20px_45px_rgba(99,19,52,0.13)] sm:rounded-[30px] sm:border-[8px]">
        <Image
          src="/assets/nurse-germany1.png"
          alt="Nurse pursuing her career in Germany"
          width={300}
          height={340}
          quality={100}
          priority
          sizes="(max-width: 640px) 42vw, 240px"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-white bg-white/85 px-2 py-2.5 shadow-sm backdrop-blur-md sm:mt-4">
        <span className="text-sm">❤️</span>
        <span className="text-[9px] font-extrabold text-[#8e1745] sm:text-[10px]">
          Dreams in Motion
        </span>
      </div>
    </div>

    {/* Nurse Image 2 */}
    <div className="relative mt-14 sm:mt-20">
      <div className="group relative aspect-[4/4.5] overflow-hidden rounded-[24px] border-[6px] border-white bg-white shadow-[0_20px_45px_rgba(99,19,52,0.13)] sm:rounded-[30px] sm:border-[8px]">
        <Image
          src="/assets/nurse-germany2.png"
          alt="Healthcare professional beginning a new journey"
          width={300}
          height={340}
          quality={100}
          sizes="(max-width: 640px) 42vw, 240px"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-white bg-white/85 px-2 py-2.5 shadow-sm backdrop-blur-md sm:mt-4">
        <span className="text-sm">✨</span>
        <span className="text-[9px] font-extrabold text-[#8e1745] sm:text-[10px]">
          A New Beginning
        </span>
      </div>
    </div>

  </div>

  {/* Bottom Floating Accent */}
  
{/* Airplane Flight Path Decoration */}
<div className="pointer-events-none absolute -bottom-[49px] right-[23px] z-20 h-24 w-32 sm:h-28 sm:w-36">

  {/* Curved Dotted Flight Path */}
  <svg
    viewBox="0 0 140 100"
    fill="none"
    className="absolute inset-0 h-full w-full"
  >
    <path
      d="M 12 85 C 35 15, 85 15, 115 40"
      stroke="#c01f53"
      strokeWidth="2"
      strokeDasharray="4 6"
      strokeLinecap="round"
      opacity="0.5"
    />
  </svg>

  {/* Airplane */}
  <div className="absolute right-0 top-5 rotate-[35deg] text-[#c01f53] drop-shadow-sm">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-8 w-8 sm:h-9 sm:w-9"
    >
      <path d="M21.5 2.5a1.7 1.7 0 0 0-2.4 0L13 8.6 5.2 5.8 3.5 7.5l6.2 5.1-4.1 4.1-3.1-.7-1.2 1.2 4.3 2.1 2.1 4.3 1.2-1.2-.7-3.1 4.1-4.1 5.1 6.2 1.7-1.7-2.8-7.8 6.1-6.1a1.7 1.7 0 0 0 0-2.4Z" />
    </svg>
  </div>
</div>


</div>

    </div>
  </div>
</section>



      {/* ================= TESTIMONIALS ================= */}
      <section
        id="nurse-stories"
        className="relative px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          {/* Section heading */}
          <div className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[10px] font-extrabold tracking-[0.2em] text-[#c01f53] sm:text-xs">
                VOICES THAT MATTER
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#292333] sm:text-4xl lg:text-[42px]">
                Stories That{" "}
                <span className="text-[#c01f53]">Inspire.</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#858092]">
                Every story reflects a dream, a decision and the
                determination to build a better future.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-2xl border border-[#f2dce7] bg-white px-5 py-3.5 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff0f6] text-xl">
              <Image src="/assets/germany-map.png" alt="Germany Flag" width={24} height={24} className="h-6 w-6 object-contain" />
              </span>
              <div>
                <p className="text-[9px] font-bold tracking-wider text-[#a49baa]">
                  DESTINATION
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-[#a52c59]">
                  Germany
                </p>
              </div>
            </div>
          </div>

          {/* Colorful cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {testimonials.map((item, index) => (
              <TestimonialCard
                key={item.id}
                item={item}
                index={index}
              />
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center gap-3 text-center">
            <div className="flex items-center gap-2">
              <span className="h-px w-10 bg-[#efcfdd]" />
              <span className="text-xs text-[#d17a9c]">✦</span>
              <span className="h-px w-10 bg-[#efcfdd]" />
            </div>

            <p className="text-xs font-medium text-[#91899a]">
              Every journey is unique. Every achievement deserves to be celebrated.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-gradient-to-br from-[#a9154b] via-[#c01f53] to-[#8050b7] px-6 py-12 shadow-[0_25px_65px_rgba(192,31,83,0.18)] sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-24 -top-40 h-96 w-96 rounded-full bg-[#ffb6d2]/25 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-[#bca0ff]/25 blur-[100px]" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-extrabold tracking-[0.19em] text-white backdrop-blur-md">
              <span className="text-[#ffe1a9]">✦</span>
              YOUR JOURNEY STARTS HERE
            </span>

            <h2 className="mt-7 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Your Dream.
              <span className="mt-2 block text-[#ffe0ec]">
                Your Future. Germany.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/80 sm:text-base">
              Inspired by their stories? Take the first step towards
              your international nursing career. Let us help you
              make your dream a reality.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact-us"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-[#b31c50] shadow-lg transition-all hover:-translate-y-1 hover:bg-[#fff0f6] sm:w-auto"
              >
                Get Free Counselling
                <span className="text-lg transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="/all-testimonials"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:border-white/60 hover:bg-white/20 sm:w-auto"
              >
                Read More Stories
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
