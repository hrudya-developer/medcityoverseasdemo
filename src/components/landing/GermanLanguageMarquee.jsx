import Link from "next/link";
import { ArrowRight } from "lucide-react";

import styles from "./GermanLanguageMarquee.module.css";

const MESSAGES = [
  "The best German language institute in Kerala",
  "Learn German from A1 to B2 with expert guidance",
  "Prepare for study, work, and Ausbildung in Germany",
];

export default function GermanLanguageMarquee() {
  return (
    <section
      aria-label="German language institute in Kerala"
      className="relative isolate overflow-hidden border-y border-white/15 bg-gradient-to-r from-darkPrimary via-primary to-secondary py-5 text-white sm:py-6 lg:py-7"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.65)_1px,transparent_0)] [background-size:22px_22px]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-20 top-1/2 -z-10 h-48 w-48 -translate-y-1/2 rounded-full bg-pink-300/25 blur-3xl sm:h-64 sm:w-64"
      />
      <div
        aria-hidden="true"
        className="absolute -right-20 top-1/2 -z-10 h-48 w-48 -translate-y-1/2 rounded-full bg-sky-300/25 blur-3xl sm:h-64 sm:w-64"
      />

      <div className="relative mx-auto flex max-w-7xl items-center gap-3 px-3 sm:gap-7 sm:px-6 lg:px-8">
        <div className="sr-only">
          {MESSAGES.map((message) => (
            <p key={message}>{message}</p>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="min-w-0 flex-1 overflow-hidden"
        >
          <div className={`flex w-max ${styles.track}`}>
            {[...MESSAGES, ...MESSAGES].map((message, item) => (
              <span
                key={`${item}-${message}`}
                className="flex shrink-0 items-center gap-4 pr-4 text-2xl font-black leading-tight tracking-tight drop-shadow-sm sm:gap-7 sm:pr-7 sm:text-4xl lg:text-5xl"
              >
                {message}
                <span
                  className="h-2.5 w-2.5 rounded-full bg-logoYellow shadow-[0_0_16px_rgba(247,236,34,0.8)] sm:h-3 sm:w-3"
                  aria-hidden="true"
                />
              </span>
            ))}
          </div>
        </div>

        <Link
          href="https://www.medcityacademy.com/best-german-language-institute-kerala/"
          aria-label="Read more about the German language institute in Kerala"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/70 bg-white px-3 py-2 text-xs font-extrabold text-darkPrimary shadow-[0_8px_24px_rgba(15,23,42,0.25)] transition hover:-translate-y-0.5 hover:bg-logoYellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:min-h-12 sm:gap-2 sm:px-5 sm:text-sm"
        >
          Read More
          <ArrowRight aria-hidden="true" size={15} className="sm:h-[18px] sm:w-[18px]" />
        </Link>
      </div>
    </section>
  );
}
