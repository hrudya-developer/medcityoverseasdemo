import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Play,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import { cache } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { createSlug } from "@/lib/slug";
import { getGermanProgramsList } from "@/lib/germanPrograms";
import { universitiesPageIndexable } from "@/lib/destinationSummary";

import { callLegacy } from "@/lib/legacy";
import { withSeoOverrides } from "@/lib/pageSeo";
import { germanProgramGuide, GUIDE_UPDATED } from "@/lib/germanProgramGuide";
import FaqList from "@/components/seo/FaqList";
import GuideLinks, { GUIDES } from "@/components/landing/GuideLinks";
import OfficialSources from "@/components/seo/OfficialSources";
import PageSchema from "@/components/seo/PageSchema";
import QuestionAnswer from "@/components/seo/QuestionAnswer";
import QuickAnswer from "@/components/seo/QuickAnswer";

const OG_IMAGE = "/og-images/study-in-germany.webp";

export const dynamic = "force-dynamic";

async function resolveProgramId(slug) {
  if (/^\d+$/.test(slug)) {
    return slug;
  }

  // Throw on failure: an empty list would turn real programs into 404s.
  const result = await getGermanProgramsList(6, {
    throwOnError: true,
  });
  const program = result?.programs?.find((item) =>
    createSlug(
      item?.name ||
      item?.program_name ||
      item?.title ||
      ""
    ) === slug
  );

  return String(
    program?.id ||
    program?.program_id ||
    program?.programId ||
    ""
  );
}

async function pageGenerateMetadata({
  params,
}) {
  const { slug } = await params;

  const programId =
      await resolveProgramId(slug);

  if (!programId) {
      return {
          title: {
              absolute:
                  "German Programs | Medcity Study Abroad",
          },
          robots: {
              index: false,
              follow: false,
          },
      };
  }

  const apiData =
      await getGermanCourseDetails(
          programId
      );

  const course =
      Array.isArray(apiData?.data)
          ? apiData.data[0]
          : null;

  if (!course) {
      return {
          title: {
              absolute:
                  "German Programs | Medcity Study Abroad",
          },
          robots: {
              index: false,
              follow: false,
          },
      };
  }

  const programName =
      course?.name ||
      course?.program_name ||
      course?.title ||
      "German Program";

  // Title and description come from the written guide; the database
  // text ("why") is often a short phrase, too short for a description.
  const guide =
      germanProgramGuide(programName, course?.why);

  const title =
      `${guide.title} | Medcity Study Abroad`;

  const description =
      guide.description;

  // One canonical URL per program, built from its name, so the
  // numeric /study-in-germany/1 and the name URL are not both indexed.
  const programNameSlug =
      createSlug(programName);

  const canonicalSlug =
      programNameSlug &&
      (await resolveProgramId(programNameSlug)) ===
          String(programId)
          ? programNameSlug
          : slug;

  const canonical =
      `https://medcityoverseas.com/study-in-germany/${canonicalSlug}`;

  return {
      title: {
          absolute: title,
      },

      description,

      alternates: {
          canonical,
      },

      openGraph: {
          type: "website",
          locale: "en_IN",
          url: canonical,
          siteName: "Medcity Study Abroad",
          title,
          description,
          images: [
              {
                  url: OG_IMAGE,
                  width: 1200,
                  height: 630,
                  alt: `${guide.name} in Germany with Medcity Study Abroad`,
              },
          ],
      },

      robots: {
          index: true,
          follow: true,
      },
  };
}
/* =========================================================
   FETCH GERMAN PROGRAM DETAILS
========================================================= */

async function fetchGermanCourseDetails(id) {
  // Straight from the database. A failure throws, so the visitor and
  // Google get a temporary server error rather than a "not found".
  return callLegacy("getHomeTileDetails", {
    uid: "0",
    id: String(id),
  });
}

// Memoised per request so metadata and the page share one call.
const getGermanCourseDetails = cache(fetchGermanCourseDetails);

/* =========================================================
   IMAGE HELPER
========================================================= */

function imageUrl(base, image) {
  if (!base || !image) return null;

  const cleanBase = base.endsWith("/")
    ? base
    : `${base}/`;

  const cleanImage = String(image).replace(/^\/+/, "");

  if (
    cleanImage.startsWith("http://") ||
    cleanImage.startsWith("https://")
  ) {
    return cleanImage;
  }

  return `${cleanBase}${cleanImage}`;
}

/* =========================================================
   HERO
   No background image
========================================================= */
function Hero({ course, apiData }) {
  if (!course) return null;

  return (
    
<section className="relative isolate overflow-hidden bg-darkPrimary text-white">

  {/* Background gradient */}
  <div className="absolute inset-0 -z-20 bg-gradient-to-br from-darkPrimary via-[#171b3d] to-[#8f193f]" />

  {/* Subtle grid pattern */}
  <div
    className="absolute inset-0 -z-10 opacity-[0.045]"
    style={{
      backgroundImage: `
        linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
      `,
      backgroundSize: "50px 50px",
    }}
  />

  {/* Ambient glows */}
  <div className="absolute -left-40 top-0 -z-10 h-72 w-72 rounded-full bg-primary/25 blur-[100px] sm:h-96 sm:w-96" />

  <div className="absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#c01f53]/25 blur-[100px] sm:h-[450px] sm:w-[450px]" />

  <div className="absolute right-[15%] top-0 -z-10 h-64 w-64 rounded-full bg-yellow-400/10 blur-[100px]" />

  {/* Decorative circles */}
  <div className="absolute -right-20 top-12 -z-10 h-56 w-56 rounded-full border border-white/[0.08] sm:right-[5%] sm:top-16 sm:h-72 sm:w-72" />

  <div className="absolute -right-10 top-24 -z-10 h-36 w-36 rounded-full border border-yellow-300/15 sm:right-[9%] sm:top-28 sm:h-48 sm:w-48" />

  <div className="absolute -bottom-20 -left-16 -z-10 h-48 w-48 rounded-full border border-white/[0.07] sm:bottom-10 sm:left-[7%] sm:h-64 sm:w-64" />

  {/* Content */}
  <div className="mx-auto flex min-h-[480px] max-w-7xl flex-col items-center justify-center px-5 py-20 text-center sm:min-h-[540px] sm:px-8 sm:py-24 lg:min-h-[580px] lg:px-12 lg:py-28">

    {/* Program badge */}
    <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-yellow-300/25 bg-yellow-300/[0.08] px-4 py-2 text-xs font-bold tracking-[0.15em] text-yellow-300 shadow-lg shadow-black/5 backdrop-blur-md sm:mb-9 sm:px-5 sm:py-2.5 sm:text-sm">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-300 opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-300" />
      </span>
      GERMANY PROGRAM
    </div>

    {/* Main title */}
    <h1 className="max-w-5xl break-words text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-[76px]">
      {course.name}
    </h1>

    {/* Subtitle */}
    {course.titleWhy && (
      <p className="mt-6 max-w-3xl text-base font-semibold leading-relaxed text-yellow-300 sm:mt-7 sm:text-xl md:text-2xl md:leading-relaxed">
        {course.titleWhy}
      </p>
    )}

    {/* Description */}
    {course.why && (
      <p className="mt-5 max-w-3xl text-sm leading-7 text-white/75 sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
        {course.why}
      </p>
    )}

    {/* Decorative divider */}
    <div className="mt-9 flex items-center gap-3 sm:mt-11">
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-yellow-300/70 sm:w-16" />
      <span className="h-2.5 w-2.5 rotate-45 border border-yellow-300 bg-yellow-300/20" />
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-yellow-300/70 sm:w-16" />
    </div>

  </div>

  {/* Bottom gradient separator */}
  <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-yellow-300/30 to-transparent" />

</section>

  );
}
/* =========================================================
   BENEFITS
========================================================= */

function Benefits({ benefits, iconPath }) {
  if (!benefits?.length) return null;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-9xl px-5 py-16 sm:px-8 lg:px-10">

        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Benefits
          </p>

          <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
            Why Choose This Program?
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item, index) => {
            const icon = imageUrl(iconPath, item.icon);

            return (
              <div
                key={item.id}
                className="group rounded-3xl border border-slate-100 bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:bg-white hover:shadow-xl"
              >
                <div className="flex items-start gap-5">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 p-3 transition group-hover:bg-primary">
                    {icon ? (
                      <img
                        src={icon}
                        alt={item.text}
                        decoding="async"
                        className="h-full w-full object-contain transition group-hover:brightness-0 group-hover:invert"
                      />
                    ) : (
                      <Check className="text-primary group-hover:text-white" />
                    )}
                  </div>

                  <div>
                    <span className="text-xs font-bold text-primary">
                      0{index + 1}
                    </span>

                    <h3 className="mt-1 font-bold leading-7 text-slate-900">
                      {item.text}
                    </h3>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   STIPEND
========================================================= */

function Stipend({ title, stipend }) {
  if (!stipend?.length) return null;

  return (
    <section className="relative overflow-hidden bg-darkPrimary">
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-9xl px-5 py-16 sm:px-8 lg:px-10">

        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">
            Financial Support
          </p>

          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
            {title}
          </h2>
        </div>

        <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
          {stipend.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-white/10 bg-white/10 p-7 backdrop-blur-md"
            >
              <p className="text-xl font-black text-white">
                {item.text}
              </p>

              {item.icon && (
                <div className="mt-5 inline-flex rounded-full bg-yellow-300 px-5 py-2 text-sm font-black text-slate-900">
                  {item.icon}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
/* =========================================================
   ELIGIBILITY
========================================================= */

function Eligibility({ eligibility }) {
  if (!eligibility?.length) return null;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-9xl px-5 py-16 sm:px-8 lg:px-10">

        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Eligibility
            </p>

            <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
              Who Can Apply?
            </h2>

            <p className="mt-5 max-w-md leading-7 text-slate-500">
              Check the requirements provided for this program before
              starting your application.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {eligibility.map((item, index) => (
              <div
                key={item.id}
                className="flex gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:bg-white hover:shadow-md"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <Check size={16} />
                </div>

                <div>
                  <span className="text-xs font-bold text-primary">
                    Requirement {index + 1}
                  </span>

                  <p className="mt-1 font-semibold leading-7 text-slate-700">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

/* =========================================================
   ROADMAP
========================================================= */

function Roadmap({ roadmap, apiData }) {
  if (!Array.isArray(roadmap) || roadmap.length === 0) {
    return null;
  }

  const iconPath = apiData?.icons_image_path;

  const activeRoadmap = [...roadmap]
    .filter((item) => String(item.status) === "1")
    .sort(
      (a, b) =>
        Number(a.id || 0) - Number(b.id || 0)
    );

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-9xl px-5 py-16 sm:px-8 lg:px-10">

        <div className="mb-12 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Roadmap
          </p>

          <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
            Your Journey
          </h2>
        </div>

        <div className="relative">

          {/* Connecting line - desktop */}
          <div className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-primary/20 lg:block" />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {activeRoadmap.map((item, index) => {

              const iconImage = imageUrl(
                iconPath,
                item.icon
              );

              const countImage = imageUrl(
                iconPath,
                item.count
              );

              return (
                <div
                  key={item.id}
                  className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl"
                >

                  {/* TOP */}
                  <div className="relative z-10 mb-6 flex items-center justify-between">

                    {/* ICON */}
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 p-3">
                      {iconImage ? (
                        <img
                          src={iconImage}
                          alt={item.text || "Step icon"}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <GraduationCap
                          size={28}
                          className="text-primary"
                        />
                      )}
                    </div>

                    {/* COUNT */}
                    {countImage ? (
                      <img
                        src={countImage}
                        alt={`Step ${index + 1}`}
                        width={40}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        className="h-10 w-10 object-contain"
                      />
                    ) : (
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-black text-white">
                        {index + 1}
                      </span>
                    )}

                  </div>

                  {/* STEP */}
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">
                    Step {index + 1}
                  </p>

                  {/* TITLE */}
                  <h3 className="mt-3 text-xl font-black leading-7 text-slate-900">
                    {item.text}
                  </h3>

                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   WORK SECTORS
========================================================= */

function WorkSectors({
  title,
  streams,
  iconPath,
  enabled,
}) {
  if (
    !streams?.length ||
    String(enabled) !== "true"
  ) {
    return null;
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-9xl px-5 py-16 sm:px-8 lg:px-10">

        {title && (
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Career Areas
            </p>

            <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
              {title}
            </h2>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {streams.map((item) => {

            const icon = imageUrl(
              iconPath,
              item.icon
            );

            return (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5"
              >
                {icon && (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-2">
                    <img
                      src={icon}
                      alt={item.name || ""}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}

                <p className="font-bold text-slate-800">
                  {item.name}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

/* =========================================================
   DETAILS
========================================================= */

function Details({ details }) {
  if (!details?.length) return null;

  const sorted = [...details]
    .filter(
      (item) =>
        String(item.status) !== "0"
    )
    .sort(
      (a, b) =>
        Number(a.order || 0) -
        Number(b.order || 0)
    );

  const groups = [];

  let currentGroup = null;

  sorted.forEach((item) => {

    if (item.type === "heading") {

      currentGroup = {
        ...item,
        bullets: [],
      };

      groups.push(currentGroup);

    } else if (
      item.type === "bullet" &&
      currentGroup
    ) {

      currentGroup.bullets.push(item);

    }
  });

  if (!groups.length) return null;

  return (
    <section className="bg-blue-50">
      <div className="mx-auto max-w-9xl px-5 py-16 sm:px-8 lg:px-10">

        <div className="mb-12">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Details
          </p>

          <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
            Program Information
          </h2>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <div
              key={group.id}
              className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm"
            >
              <h3 className="text-xl font-black text-slate-900">
                {group.text}
              </h3>

              {group.bullets.length > 0 && (
                <div className="mt-5 space-y-3">
                  {group.bullets.map(
                    (bullet) => (
                      <div
                        key={bullet.id}
                        className="flex items-start gap-3"
                      >
                        <Check
                          size={18}
                          className="mt-1 shrink-0 text-primary"
                        />

                        <p className="leading-7 text-slate-600">
                          {bullet.text}
                        </p>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

/* =========================================================
   VIDEOS
========================================================= */

function Videos({
  videos,
  thumbnailPath,
}) {
  if (!videos?.length) return null;

  return (
    <section className="bg-darkPrimary">
      <div className="mx-auto max-w-9xl px-5 py-16 sm:px-8 lg:px-10">

        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">
            Videos
          </p>

          <h2 className="mt-2 text-3xl font-black text-white sm:text-4xl">
            Learn More
          </h2>
        </div>

        <div className="grid gap-7 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {videos.map((video) => {

            const thumbnail =
              imageUrl(
                thumbnailPath,
                video.thumbnail
              );

            return (
              <a
                key={video.id}
                href={video.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-3xl bg-white"
              >

                <div className="relative overflow-hidden">

                  {thumbnail && (
                    <img
                      src={thumbnail}
                      alt={video.title || ""}
                      loading="lazy"
                      decoding="async"
                      className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  )}

                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-xl">
                      <Play
                        size={24}
                        className="ml-1 text-slate-900"
                        fill="currentColor"
                      />
                    </div>
                  </div>

                </div>

                <div className="p-6">
                  <h3 className="font-bold leading-7 text-slate-900">
                    {video.title}
                  </h3>
                </div>

              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}

/* =========================================================
   RELATED PROGRAMS
========================================================= */

function RelatedPrograms({ apiData }) {
  const relatedPrograms = [
    {
      id: apiData.related1_id,
      name: apiData.related1_name,
      image: apiData.related1_image,
    },
    {
      id: apiData.related2_id,
      name: apiData.related2_name,
      image: apiData.related2_image,
    },
    {
      id: apiData.related3_id,
      name: apiData.related3_name,
      image: apiData.related3_image,
    },
  ].filter(
    (item) =>
      item.id &&
      item.name &&
      item.image
  );

  if (!relatedPrograms.length) {
    return null;
  }

  /*
    Related program images are received from the API.
    Use the API-provided main image path.
  */
  const imagePath =
    apiData.slider_image_path;

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-9xl px-5 py-16 sm:px-8 lg:px-10">

        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Explore More
          </p>

          <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
            Related Programs
          </h2>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {relatedPrograms.map(
            (program) => {

              const image =
                imageUrl(
                  imagePath,
                  program.image
                );

              return (
                <Link
                  key={program.id}
                  href={`/study-in-germany/${createSlug(program.name)}`}
                  className="group overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                  <div className="h-56 overflow-hidden bg-slate-100">

                    {image && (
                      <img
                        src={image}
                        alt={program.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}

                  </div>

                  <div className="flex items-center justify-between p-6">

                    <h3 className="text-lg font-black text-slate-900">
                      {program.name}
                    </h3>

                    <ArrowRight
                      size={20}
                      className="text-primary transition-transform group-hover:translate-x-1"
                    />

                  </div>

                </Link>
              );
            }
          )}
        </div>

      </div>
    </section>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default async function GermanProgramPage({
  params,
}) {
  const { slug: programSlug } = await params;
  const programId = await resolveProgramId(
    programSlug
  );

  if (!programId) {
    notFound();
  }

  const apiData =
    await getGermanCourseDetails(
      programId
    );

  if (!apiData) {
    notFound();
  }

  /*
    API returns:
    data: [...]
  */

  const course =
    Array.isArray(apiData.data)
      ? apiData.data[0]
      : null;

  if (!course) {
    console.error(
      "No German program returned for:",
      programId
    );

    notFound();
  }

  // Old numeric URLs (/study-in-germany/3, also reached from
  // /german-programs/3) move permanently to the name URL.
  const nameSlug = createSlug(
    course?.name ||
    course?.program_name ||
    course?.title ||
    ""
  );

  // Only redirect when the name URL resolves back to this same
  // program, so the redirect can never land on a 404.
  if (
    /^\d+$/.test(programSlug) &&
    nameSlug &&
    (await resolveProgramId(nameSlug)) ===
      String(programId)
  ) {
    permanentRedirect(
      `/study-in-germany/${nameSlug}`
    );
  }

  const guide = germanProgramGuide(
    course?.name || course?.program_name || course?.title,
    course?.why
  );

  const pagePath = `/study-in-germany/${programSlug}`;

  // /universities-in-germany is noindex while it lists no universities,
  // so it is not linked when it is known to list none. Unknown (null,
  // the summaries could not be loaded) keeps the link.
  const linkGermanUniversities = (await universitiesPageIndexable("germany")) !== false;

  return (
    <div className="bg-white">

      <PageSchema
        path={pagePath}
        name={`${guide.title} | Medcity Study Abroad`}
        description={guide.description}
        dateModified={GUIDE_UPDATED}
        image={OG_IMAGE}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Study in Germany", path: "/study-in-germany" },
          { name: guide.name, path: pagePath },
        ]}
        about={{ "@id": `https://medcityoverseas.com${pagePath}#program` }}
        entities={[
          {
            "@type": "EducationalOccupationalProgram",
            "@id": `https://medcityoverseas.com${pagePath}#program`,
            name: `${guide.name} in Germany`,
            description: guide.answer,
            url: `https://medcityoverseas.com${pagePath}`,
          },
        ]}
      />

      {/* HERO */}
      <Hero course={course} />

      {/* IN SHORT */}
      <div className="bg-white pt-10 sm:pt-12">
        <QuickAnswer updated={GUIDE_UPDATED}>
          {guide.summary}
        </QuickAnswer>

        <QuestionAnswer
          className="pt-12"
          eyebrow="Overview"
          question={guide.question}
          answer={guide.answer}
        />

        <QuestionAnswer
          className="pb-4 pt-12"
          eyebrow="Getting started"
          question={guide.start.question}
          answer={guide.start.answer}
          points={guide.start.steps}
          ordered
        />

        <p className="mx-auto max-w-5xl px-4 pb-2 pt-4 text-sm leading-7 text-slate-600 sm:px-6 lg:px-8">
          Compare all{" "}
          <Link href="/study-in-germany" className="font-bold text-primary hover:underline">
            Germany programmes
          </Link>
          {linkGermanUniversities ? (
            <>
              , browse{" "}
              <Link href="/universities-in-germany" className="font-bold text-primary hover:underline">
                universities in Germany
              </Link>{" "}
              or{" "}
            </>
          ) : (
            " or "
          )}
          <Link href="/contact-us" className="font-bold text-primary hover:underline">
            contact a Medcity Study Abroad counsellor
          </Link>
          . German classes are available at{" "}
          <a href="https://medcityacademy.com/" target="_blank" rel="noopener" className="font-bold text-primary hover:underline">
            Medcity International Academy
          </a>
          .
        </p>
      </div>

      {/* BENEFITS */}
      <Benefits
        benefits={apiData.benefit}
        iconPath={
          apiData.icons_image_path
        }
      />

      {/* STIPEND */}
      <Stipend
        title={apiData.stipendtitle}
        stipend={apiData.stipend}
      />

      {/* ELIGIBILITY */}
      <Eligibility
        eligibility={
          apiData.eligibility
        }
      />

      {/* ROADMAP */}
      <Roadmap
        roadmap={apiData.roadmap}
        apiData={apiData}
      />

      {/* WORK SECTORS */}
      <WorkSectors
        title={apiData.streamtitle}
        streams={apiData.streams}
        iconPath={
          apiData.icons_image_path
        }
        enabled={
          apiData.streamstatus
        }
      />

      {/* DETAILS */}
      <Details
        details={apiData.details}
      />

      {/* VIDEOS */}
      <Videos
        videos={apiData.youtube}
        thumbnailPath={
          apiData.thumb_image_path
        }
      />

      {/* FAQS AND OFFICIAL SOURCES */}
      <div className="space-y-14 bg-white py-16">
        <FaqList
          path={pagePath}
          faqs={guide.faqs}
          title={`${guide.name} in Germany: frequently asked questions`}
        />

        <GuideLinks
          title="More Germany guides"
          links={[GUIDES.nursingAusbildung, GUIDES.nursingGermany, GUIDES.after12th, GUIDES.visa]}
        />

        <OfficialSources links={guide.sources} />
      </div>

      {/* RELATED PROGRAMS */}
      <RelatedPrograms
        apiData={apiData}
      />

    </div>
  );
}

// Search details edited in the admin apply on top of the page's own.
export const generateMetadata = withSeoOverrides(pageGenerateMetadata);
