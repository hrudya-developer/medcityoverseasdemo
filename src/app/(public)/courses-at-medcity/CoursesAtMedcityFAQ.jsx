import { ChevronDown, CircleHelp } from "lucide-react";

export const COURSE_FAQS = [
  {
    question: "Which courses are available at Medcity International Academy?",
    answer:
      "The listed programs include German language courses from A1 to C2, IELTS, OET, PTE, NCLEX-RN, and Gulf nursing exam preparation for DHA, MOH, DOH, and Prometric pathways. Confirm current availability and details with Medcity Academy.",
  },
  {
    question: "Which German course levels are offered?",
    answer:
      "The German Language Course is listed for A1-C2 levels. Contact Medcity Academy to discuss your current level and the course that best fits your goals.",
  },
  {
    question: "Which English test preparation programs are listed?",
    answer:
      "The academy lists preparation for IELTS, OET, and PTE. Test formats and score requirements vary, so check the official exam provider and the institution or regulator you are applying to.",
  },
  {
    question: "Does Medcity Academy offer nursing exam preparation?",
    answer:
      "The course list includes NCLEX-RN and Gulf nursing exam preparation covering DHA, MOH, DOH, and Prometric pathways. Licensing eligibility and exam requirements depend on the relevant regulator.",
  },
  {
    question: "How do I choose the right academy course?",
    answer:
      "Start with your target language level, exam, destination, or professional pathway. Review the official exam or regulator requirements, then contact Medcity Academy to confirm course availability and the most suitable next step.",
  },
  {
    question: "Where can I check course fees, schedules, and enrollment details?",
    answer:
      "Use the Explore our courses button on this page to visit the Medcity Academy course listings. Contact the academy to confirm current fees, schedules, delivery format, and enrollment availability.",
  },
];

export default function CoursesAtMedcityFAQ() {
  return (
    <section
      id="courses-at-medcity-faq"
      aria-labelledby="courses-at-medcity-faq-heading"
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
    >
      <div className="rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white via-white to-rose-50/60 p-4 shadow-sm sm:p-8">
        <header className="mb-6 sm:mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-pink-100 bg-pink-50 px-3 py-1.5 text-xs font-bold tracking-wider text-pink-600">
            <CircleHelp size={15} aria-hidden="true" />
            Academy FAQs
          </div>
          <h2
            id="courses-at-medcity-faq-heading"
            className="text-2xl font-black leading-tight tracking-tight text-secondary sm:text-3xl lg:text-4xl"
          >
            Frequently asked questions
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Find answers about course options, exam preparation, and where to
            confirm current academy details.
          </p>
        </header>

        <div className="space-y-3">
          {COURSE_FAQS.map((faq, index) => (
            <details
              key={faq.question}
              open={index === 0}
              className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm transition hover:border-pink-200 open:border-pink-200 open:shadow-[0_8px_25px_rgba(219,39,119,0.06)]"
            >
              <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-4 sm:gap-4 sm:px-5 sm:py-5 [&::-webkit-details-marker]:hidden">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-xs font-extrabold text-slate-500 transition group-open:bg-primary group-open:text-white sm:h-10 sm:w-10 sm:text-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 text-sm font-bold leading-6 text-slate-800 transition-colors group-open:text-primary sm:text-base sm:leading-7">
                  {faq.question}
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition group-open:rotate-180 group-open:border-primary group-open:bg-primary group-open:text-white">
                  <ChevronDown size={18} aria-hidden="true" />
                </span>
              </summary>
              <div className="px-4 pb-5 sm:px-5 sm:pb-6">
                <p className="ml-[52px] border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600 sm:ml-[60px] sm:text-base sm:leading-8">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
