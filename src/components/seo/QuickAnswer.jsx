
import {
  MessageCircle,
  Plane,
  GraduationCap,
  MapPin,
  Trophy,
  Users,
  CalendarDays,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import QuickAnswerCount from "./QuickAnswerCount";

import { currentPagePath, getPageSeo } from "@/lib/pageSeo";
import { templateShowsQuickAnswer } from "@/lib/quickAnswerPaths";
import {
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  CONTACT_WHATSAPP,
  displayDate,
  isoDate,
} from "@/lib/seoSchema";

export default async function QuickAnswer({
  children,
  updated,
  phone = CONTACT_PHONE,
  phoneDisplay = CONTACT_PHONE_DISPLAY,
  whatsapp = CONTACT_WHATSAPP,
  showContact = true,
  className = "",
}) {
  // Existing SEO and admin functionality
  const path = await currentPagePath();

  const adminSummary =
    path && templateShowsQuickAnswer(path)
      ? (await getPageSeo(path))?.summary
      : "";

  const content = adminSummary || children;
  const updatedText = displayDate(updated);

  const paragraphs =
    typeof content === "string"
      ? content.split(/\n\s*\n/)
      : null;

  const features = [
    {
      icon: GraduationCap,
      value: "10,000+",
      count: 10000,
      suffix: "+",
      label: "Students Guided",
      gradient: "from-[#fff0f5] to-[#fffafd]",
      iconColor: "text-[#e74782]",
      cornerColor: "bg-pink-200/55",
    },
    {
      icon: MapPin,
      value: "35+",
      count: 35,
      suffix: "+",
      label: "Study Destinations",
      gradient: "from-[#edf5ff] to-[#fafdff]",
      iconColor: "text-[#4099f4]",
      cornerColor: "bg-blue-200/60",
    },
    {
      icon: Trophy,
      value: "18",
      count: 18,
      label: "Branches Across Kerala and Mangalore",
      gradient: "from-[#fff7eb] to-[#fffdf8]",
      iconColor: "text-[#f5b83d]",
      cornerColor: "bg-amber-200/60",
    },
    {
      icon: Users,
      value: "Expert",
      label: "Visa & Admission Support",
      gradient: "from-[#f3efff] to-[#fcfaff]",
      iconColor: "text-[#8b6df0]",
      cornerColor: "bg-violet-200/60",
    },
  ];

  return (
    <section
      aria-label="In short"
      className={`mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <div
        className="
          relative isolate overflow-hidden
          rounded-2xl border border-slate-200/70
          bg-gradient-to-br from-[#e7e7e7]/30 via-white to-[#e6e6e6]/40
          shadow-[0_24px_70px_rgba(16,44,78,0.12)]
          sm:rounded-[34px]
        "
      >
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.07) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            maskImage: "linear-gradient(to bottom, black, transparent 96%)",
          }}
        />
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -left-24 -top-28 z-0
            h-64 w-64 rounded-full
            bg-slate-200/10 blur-3xl
            sm:h-80 sm:w-80
          "
        />
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-24 top-1/4 z-0
            h-72 w-72 rounded-full
            bg-slate-200/35 blur-3xl
          "
        />

        {/* Main content */}
        <div
          className="
            relative z-10
            grid grid-cols-1
            gap-8
            p-4 sm:p-8
            lg:grid-cols-12
            lg:gap-10
            lg:p-10
            xl:p-12
          "
        >
          {/* Left summary */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-6">
            <div
              className="
                inline-flex items-center gap-2.5
                rounded-full
                border border-pink-200/80
                bg-white/90
                px-3.5 py-2 sm:px-4
                text-[clamp(0.65rem,0.8vw,0.75rem)] font-extrabold uppercase tracking-[0.16em]
                text-primary shadow-[0_5px_16px_rgba(192,31,83,0.06)]
                transition-all duration-300
                hover:shadow-[0_8px_20px_rgba(192,31,83,0.1)]
                shadow-[0_5px_16px_rgba(192,31,83,0.06)]
              "
              data-aos="fade-down"
              data-aos-delay="80"
            >
              <Plane size={17} fill="currentColor" aria-hidden="true" />
              In Short
            </div>

            <h2
              className="
                mt-4 flex flex-col
                text-[clamp(1.9rem,5vw,3rem)]
                font-black leading-[0.98]
                tracking-[-0.045em]
              "
              data-aos="fade-up"
              data-aos-delay="140"
            >
              <span className="text-[#10234b]">About</span>
              <span className="text-primary">
                Medcity Study Abroad
              </span>
            </h2>

            <div
              aria-hidden="true"
              className="
                mt-3 h-[5px] w-[clamp(5rem,9vw,9rem)]
                -rotate-[2deg] rounded-[100%]
                bg-[#ffc43b]
              "
            />

            <div
              className="
                mt-5 space-y-3
                break-words
                text-[clamp(0.875rem,1.05vw,1.0625rem)]
                leading-[1.55]
                text-[#354158]
              "
              data-aos="fade-up"
              data-aos-delay="220"
            >
              {paragraphs
                ? paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))
                : content}
            </div>

            {showContact && (
              <div
                className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-4"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <a
                  href={`tel:${phone}`}
                  aria-label={`Talk to a counsellor at ${phoneDisplay}`}
                  className="
                    group inline-flex min-h-11 max-w-full items-center gap-2.5
                    rounded-xl bg-gradient-to-r from-primary to-secondary
                    px-3.5 py-2 text-[clamp(0.75rem,0.9vw,0.875rem)] font-extrabold text-white sm:min-h-12 sm:gap-3 sm:px-5 sm:py-2.5
                    shadow-[0_10px_24px_rgba(192,16,88,0.22)]
                    transition-all duration-300 hover:-translate-y-0.5
                    hover:shadow-[0_14px_30px_rgba(192,16,88,0.3)]
                    focus-visible:outline-none focus-visible:ring-2
                    focus-visible:ring-primary focus-visible:ring-offset-2
                  "
                >
                  Talk to a counsellor
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[#c81058] sm:size-8">
                    <ArrowRight size={17} aria-hidden="true" />
                  </span>
                </a>

                {whatsapp && (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex min-h-11 max-w-full items-center gap-2
                      rounded-xl border border-slate-200 bg-blue-50
                      px-4 py-2 text-[clamp(0.75rem,0.9vw,0.875rem)] font-bold text-[#10234b] sm:min-h-12 sm:gap-2.5 sm:px-5 sm:py-2.5
                      shadow-[0_5px_18px_rgba(16,35,75,0.05)]
                      transition-all duration-300 hover:-translate-y-0.5
                      hover:border-green-200 hover:bg-green-50/70
                      focus-visible:outline-none focus-visible:ring-2
                      focus-visible:secondary focus-visible:ring-offset-2
                    "
                  >
                    <MessageCircle
                      size={17}
                      className="text-[#25a85a]"
                      aria-hidden="true"
                    />
                    WhatsApp
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Right feature cards */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-6">
            <div className="relative">
              <div
                className="
                  grid grid-cols-2
                  gap-2.5 min-[420px]:gap-3 sm:gap-4
                "
              >
                {features.map((feature, index) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.label}
                      className={`
                        group relative isolate flex min-h-[132px] min-w-0
                        flex-col items-center
                        justify-center
                        overflow-hidden rounded-[20px] sm:rounded-[28px]
                        border border-white/90
                        bg-gradient-to-br ${feature.gradient}
                        px-2 py-3 sm:px-4 sm:py-5
                        text-center
                        shadow-[0_14px_34px_rgba(16,35,75,0.08)]
                        transition-all duration-300
                        hover:-translate-y-1 hover:shadow-[0_20px_42px_rgba(16,35,75,0.13)]
                        min-[420px]:min-h-[148px] sm:min-h-[178px] sm:p-5
                      `}
                      data-aos="zoom-in"
                      data-aos-delay={120 + index * 100}
                      data-aos-duration="700"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-12 -right-10 z-0 hidden size-32 rounded-full sm:block ${feature.cornerColor}`}
                      />
                      <div
                        className={`
                          relative z-10 mb-2 flex h-10 w-10 items-center justify-center
                          rounded-full border border-white bg-white shadow-[0_6px_18px_rgba(16,35,75,0.08)]
                          sm:mb-3 sm:h-14 sm:w-14 lg:h-16 lg:w-16
                          ${feature.iconColor}
                        `}
                      >
                        <Icon
                          className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>

                      <p
                        className="
                          relative z-10 max-w-full break-words text-[clamp(1.125rem,2.5vw,2.15rem)] font-black leading-tight
                          tracking-[-0.03em] text-[#10234b]
                        "
                      >
                        {feature.count === undefined ? (
                          feature.value
                        ) : (
                          <QuickAnswerCount
                            value={feature.count}
                            suffix={feature.suffix}
                          />
                        )}
                      </p>

                      <p
                        className="
                          relative z-10 mt-1
                          max-w-full text-[clamp(0.625rem,0.9vw,0.875rem)] font-semibold
                          leading-[1.35] text-slate-600
                        "
                      >
                        {feature.label}
                      </p>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        </div>

        {/* Contact footer */}
        {(showContact || updatedText) && (
          <div
            className="
              relative z-10 mx-3 mb-3 flex flex-col gap-4
              overflow-hidden rounded-[26px]
              bg-gradient-to-r from-[#10234b] via-[#142a55] to-[#10234b]
              px-5 py-4 text-white
              shadow-[0_14px_35px_rgba(12,35,66,0.2)]
              sm:mx-6 sm:mb-6 sm:rounded-xl sm:px-7 sm:py-3
              xl:mx-10 xl:mb-8 xl:flex-row xl:items-center xl:justify-between
              xl:px-8
            "
            data-aos="fade-up"
            data-aos-delay="180"
          >
            <span
              aria-hidden="true"
              className="absolute -left-5 top-0 h-full w-7 rounded-full bg-primary"
            />

            <div
              className="
                relative z-10 flex min-w-0 items-center gap-3
                sm:gap-5
              "
            >
              <Users
                className="h-7 w-7 shrink-0 text-white sm:h-8 sm:w-8"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              <p className="text-[clamp(0.875rem,1vw,1.125rem)] font-bold leading-snug">
                Let&apos;s plan your study abroad journey together
              </p>
            </div>

            <div className="relative z-10 flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between xl:contents">
              {updatedText && (
                <div
                  className="
                    flex min-w-0 items-start gap-2 border-t border-white/20
                    pt-3 text-[clamp(0.7rem,0.85vw,0.875rem)] text-white/80 sm:border-l sm:border-t-0
                    sm:pl-5 sm:pt-0
                  "
                >
                  <CalendarDays
                    size={17}
                    className="mt-0.5 shrink-0"
                    aria-hidden="true"
                  />

                  <p>
                    Last updated: {" "}
                    <time dateTime={isoDate(updated)}>{updatedText}</time>
                    {" "}by Medcity Study Abroad
                  </p>
                </div>
              )}

              {showContact && (
                <Link
                  href="/contact-us"
                  className="
                    inline-flex min-h-11 shrink-0 items-center justify-center gap-2
                    rounded-xl bg-white px-3 py-2.5 text-[clamp(0.75rem,0.9vw,0.875rem)] font-extrabold
                    text-[#10234b] shadow-[0_6px_18px_rgba(0,0,0,0.12)]
                    transition-all duration-300 hover:-translate-y-0.5
                    hover:bg-[#fff8dc] focus-visible:outline-none
                    focus-visible:ring-2 focus-visible:ring-white
                    focus-visible:ring-offset-2 focus-visible:ring-offset-[#10234b]
                    sm:px-5 sm:whitespace-nowrap
                  "
                >
                  Get Free Counselling
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
