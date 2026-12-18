
import MyStar from "@/components/home/nurses-stories-germany/YellowStar";
import Link from "next/link";


const testimonials = [
  {
    id: 1,
    name: "Anjali Thomas",
    role: "Registered Nurse",
    location: "Kerala, India",
    destination: "Germany",
    initials: "AT",
    color: "from-[#f8c9d9] to-[#fce8ef]",
    quote:
      "Moving to Germany was always a dream for me. The guidance and support throughout my journey made the entire process much easier. Today, I am happy to be building my nursing career in Germany.",
  },
  {
    id: 2,
    name: "Maria Joseph",
    role: "Staff Nurse",
    location: "Kochi, India",
    destination: "Germany",
    initials: "MJ",
    color: "from-[#d9e9f0] to-[#edf5f8]",
    quote:
      "From preparing for the language exams to understanding the documentation process, every step felt more manageable with the right guidance. It has been a wonderful new chapter in my life.",
  },
  {
    id: 3,
    name: "Sneha Mathew",
    role: "Registered Nurse",
    location: "Thrissur, India",
    destination: "Germany",
    initials: "SM",
    color: "from-[#f6dfc9] to-[#fcf1e7]",
    quote:
      "Starting a career abroad seemed challenging at first. Having someone guide me through the process gave me more confidence. I am grateful for the support I received along the way.",
  },
  {
    id: 4,
    name: "Divya George",
    role: "Nursing Professional",
    location: "Calicut, India",
    destination: "Germany",
    initials: "DG",
    color: "from-[#e4dcf8] to-[#f3effb]",
    quote:
      "Learning German and preparing for an international career required patience and dedication. The journey taught me so much, and I am excited about the opportunities ahead.",
  },
  {
    id: 5,
    name: "Reshma Wilson",
    role: "Registered Nurse",
    location: "Kottayam, India",
    destination: "Germany",
    initials: "RW",
    color: "from-[#dceee6] to-[#eff8f3]",
    quote:
      "The entire experience helped me understand what it takes to pursue a nursing career in Germany. Every milestone brought me closer to my dream.",
  },
  {
    id: 6,
    name: "Neethu Paul",
    role: "Staff Nurse",
    location: "Kannur, India",
    destination: "Germany",
    initials: "NP",
    color: "from-[#f8e0e7] to-[#fff0f4]",
    quote:
      "A new country, a new language and a new professional journey! Looking back, I feel proud of how far I have come. Taking the first step was the best decision for my career.",
  },
];

function TestimonialCard({ item }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-[#f0e4e9] bg-white p-5 shadow-[0_5px_25px_rgba(4,44,63,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#e9b4c7] hover:shadow-[0_15px_35px_rgba(192,31,83,0.09)] sm:p-6">

      {/* Rating */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <MyStar />
        </div>

        <span className="rounded-full bg-[#fff1f5] px-3 py-1 text-[10px] font-bold tracking-wide text-[#c01f53]">
          NURSE STORY
        </span>
      </div>

      {/* Quote */}
      <div className="relative mt-5 flex-1">
        <span className="absolute -top-5 left-0 text-5xl font-serif leading-none text-[#f3c6d5]">
          “
        </span>

        <p className="relative pt-3 text-sm leading-7 text-[#586875] sm:text-[15px]">
          {item.quote}
        </p>
      </div>

      {/* Destination */}
      <div className="mt-6 flex items-center gap-2 border-t border-[#f2e9ed] pt-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fff1f5] text-sm">
          🇩🇪
        </span>

        <span className="text-xs font-semibold text-[#526574]">
          Nursing journey to Germany
        </span>
      </div>

      {/* Profile */}
      <div className="mt-5 flex items-center gap-3">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.color} text-sm font-extrabold text-[#8c3152] ring-2 ring-white`}
        >
          {item.initials}
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-extrabold text-[#042c3f]">
            {item.name}
          </h3>

          <p className="mt-0.5 text-xs text-[#84919a]">
            {item.role} · {item.location}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function NursesTestimonialsPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* INTRO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fff7fa] via-[#fff0f5] to-[#fce3ec] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

        {/* Decorations */}
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#e9a1ba]/25 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-white/80 blur-[80px]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">

          {/* Breadcrumb */}
          <div className="mb-7 flex items-center justify-center gap-2 text-xs font-medium text-[#8c7180]">
            <Link href="/" className="transition-colors hover:text-[#c01f53]">
              Home
            </Link>
            <span>/</span>
            <span>Nurses in Germany</span>
           
           
          </div>

          {/* Label */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e9b8c9] bg-white/70 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#c01f53]" />
            <span className="text-[10px] font-extrabold tracking-[0.16em] text-[#c01f53] sm:text-xs">
              REAL JOURNEYS. REAL EXPERIENCES.
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#042c3f] sm:text-4xl md:text-5xl lg:text-6xl">
            Their Journey.
            <br />
            <span className="text-[#c01f53]">
              Your Inspiration.
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#667783] sm:text-base sm:leading-8">
            Every journey has a story worth sharing. Hear from nurses
            who have taken steps towards building their professional
            future in Germany. Their experiences could inspire your
            next big move.
          </p>

          {/* Trust indicator */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs font-semibold text-[#526574]">
            <span className="flex items-center gap-2">
              <span className="text-[#c01f53]">✦</span>
              Real experiences
            </span>

            <span className="hidden h-1 w-1 rounded-full bg-[#d6a3b5] sm:block" />

            <span className="flex items-center gap-2">
              <span className="text-[#c01f53]">✦</span>
              Nursing careers abroad
            </span>

            <span className="hidden h-1 w-1 rounded-full bg-[#d6a3b5] sm:block" />

            <span className="flex items-center gap-2">
              <span className="text-[#c01f53]">✦</span>
              Germany experiences
            </span>
          </div>

        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}
          <div className="mb-9 flex flex-col gap-3 sm:mb-11 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <span className="text-[11px] font-extrabold tracking-[0.16em] text-[#c01f53]">
                VOICES OF OUR NURSES
              </span>

              <h2 className="mt-2 text-2xl font-extrabold text-[#042c3f] sm:text-3xl lg:text-4xl">
                Stories That Inspire
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#778590]">
                Discover the experiences, challenges and achievements
                of nurses pursuing their dreams in Germany.
              </p>
            </div>

            <span className="w-fit rounded-full border border-[#f0d5df] bg-[#fff7fa] px-4 py-2 text-xs font-bold text-[#a72a54]">
              Nursing in Germany 🇩🇪
            </span>

          </div>

          {/* Testimonial Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {testimonials.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[26px] bg-gradient-to-br from-[#042c3f] via-[#07394c] to-[#102c46] px-6 py-10 text-center shadow-[0_15px_45px_rgba(4,44,63,0.12)] sm:rounded-[32px] sm:px-10 sm:py-14">

          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#c01f53]/30 blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#e879a0]/20 blur-[80px]" />

          <div className="relative z-10">
            <span className="text-xs font-bold tracking-[0.16em] text-[#f58eae]">
              YOUR STORY STARTS HERE
            </span>

            <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
              Ready to Begin Your Nursing Journey in Germany?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#d0dce2] sm:text-base">
              Take the first step towards your international nursing
              career. Let our team guide you through your journey.
            </p>

            <Link
              href="/contact-us"
              className="mt-7 inline-flex items-center justify-center gap-3 rounded-xl bg-[#c01f53] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#a91847] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58eae] focus-visible:ring-offset-2 focus-visible:ring-offset-[#042c3f]"
            >
              Get Free Counselling
              <span className="text-lg">→</span>
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
