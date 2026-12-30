import Link from "next/link";

import OurBranches from "@/components/home/branches-section/OurBranches";
import Carousel from "@/components/home/carousel/Carousel";
import DepartureStoriesSection from "@/components/home/departure-videos/DepartureStoriesSection";
import DestinationsSection from "@/components/home/destinations/DestinationsSection";
import FAQ from "@/components/home/FAQ/FAQ";

import {
  faqSchema,
} from "@/components/home/FAQ/faqData";
import CounsellingSection from "@/components/home/free-counselling/CounsellingSection";
import GermanCoursesLayout from "@/components/home/german-courses/GermanCoursesLayout";
import MigrationCTA from "@/components/home/migration-cta/MigrationCTA";

import MobileApp from "@/components/home/mobile-app/MobileApp";
import PlacementAssistanceSection from "@/components/home/placement-assistance/PlacementAssistanceSection";
import SearchSection from "@/components/home/searchSection/SearchSection";
import ProgramsSection from "@/components/home/services/programs/ProgramsSection";
import ServicesSection from "@/components/home/services/ServicesSection";
import EssentialServices from "@/components/home/students-essential-services/EssentialServices";
import SASteps from "@/components/home/study-abroad-steps/SASteps";
import TestimonialSection from "@/components/home/testimonials/TestimonialSection";
import UniversityPartners from "@/components/home/university-partners/UniversityPartners";
import VisaAchievers from "@/components/home/visa-achievers/VisaAchievers";
import { applySeoOverrides, withPageSeoFaqs } from "@/lib/pageSeo";
import { centers } from "@/app/(public)/branches/data/centersData";
import GuideLinks, { GUIDES } from "@/components/landing/GuideLinks";
import OfficialSources from "@/components/seo/OfficialSources";
import QuickAnswer from "@/components/seo/QuickAnswer";
import { STUDY_ABROAD_SOURCES } from "@/lib/officialSources";
import CoursesAtMedcity from "@/components/home/courses-at-medcity/CoursesAtMedcity";
import GermanLanguageMarquee from "@/components/landing/GermanLanguageMarquee";
import DestinationScroll from "@/components/destination-scroll/DestinationScroll";
import NursesStories from "@/components/home/nurses-stories-germany/NursesStories";

// Update when the home page content is reviewed.
const HOME_UPDATED = "2026-10-23";


/* =========================================================
   SITE CONSTANTS
========================================================= */

const SITE_URL = "https://medcityoverseas.com";

const SITE_NAME = "Medcity Study Abroad";

const LEGAL_NAME =
  "Medcity International Overseas Corporation";

const COMPANY_EMAIL = "info@mioc.in";

const COMPANY_PHONE = "+919072982555";

const HOME_OG_IMAGE =
  `${SITE_URL}/og-images/home.webp`;

/* =========================================================
   SEO CONTENT
========================================================= */

const HOME_TITLE =
  "Study Abroad Consultants in Kerala | Medcity Study Abroad";

const HOME_DESCRIPTION =
  "Medcity Study Abroad is a study abroad consultancy in Kerala for university admissions, student visas, scholarships, Ausbildung and other routes to Germany.";

/* =========================================================
   PAGE METADATA
========================================================= */

const pageMetadata = {
  title: {
    absolute: HOME_TITLE,
  },

  description: HOME_DESCRIPTION,

  keywords: [
    "study abroad consultants in Kerala",
    "study abroad consultancy Kerala",
    "overseas education consultants Kerala",
    "study abroad consultants",
    "overseas education consultants",
    "study abroad counselling Kerala",
    "study abroad counselling",
    "university admission consultants",
    "student visa consultants Kerala",
    "student visa assistance",
    "study abroad scholarships",
    "study in Germany",
    "study in UK",
    "study in Canada",
    "study in Australia",
    "study in Ireland",
    "study in New Zealand",
    "German language courses Kerala",
    "Ausbildung Germany",
    "Ausbildung consultants Kerala",
    "Medcity Study Abroad",
    "Medcity Study Abroad",
  ],

  alternates: {
    canonical: SITE_URL,
  },

  openGraph: {
    type: "website",
    locale: "en_IN",

    url: SITE_URL,

    siteName: SITE_NAME,

    title: HOME_TITLE,

    description: HOME_DESCRIPTION,

    images: [
      {
        url: HOME_OG_IMAGE,
        width: 1200,
        height: 630,
        alt:
          "Medcity Study Abroad consultants in Kerala",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: HOME_TITLE,

    description: HOME_DESCRIPTION,

    images: [HOME_OG_IMAGE],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,

      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

/* =========================================================
   ORGANIZATION SCHEMA

   This is the canonical organization entity used throughout
   the website. Other page schemas should reference:

   https://medcityoverseas.com/#organization
========================================================= */

const organizationJsonLd = {
  "@context": "https://schema.org",

  "@type": "EducationalOrganization",

  "@id": `${SITE_URL}/#organization`,

  name: SITE_NAME,

  legalName: LEGAL_NAME,

  alternateName: ["Medcity Overseas", "Medcity Overseas Corporation"],

  url: SITE_URL,

  email: COMPANY_EMAIL,

  telephone: COMPANY_PHONE,

  logo: {
    "@type": "ImageObject",

    "@id": `${SITE_URL}/#logo`,

    url: `${SITE_URL}/logo.png`,

    contentUrl: `${SITE_URL}/logo.png`,

    width: 7344,

    height: 2080,

    caption: SITE_NAME,
  },

  image: {
    "@type": "ImageObject",

    url: HOME_OG_IMAGE,

    width: 1200,

    height: 630,
  },

  description:
    "Medcity International Overseas Corporation, operating as Medcity Study Abroad, provides study abroad counselling, university admissions guidance, scholarship guidance, student visa assistance and overseas education support.",

  areaServed: {
    "@type": "Country",
    name: "India",
  },

  contactPoint: [
    {
      "@type": "ContactPoint",

      telephone: COMPANY_PHONE,

      email: COMPANY_EMAIL,

      contactType: "customer service",

      areaServed: "IN",

      availableLanguage: [
        "English",
        "Malayalam",
      ],
    },
  ],

  sameAs: [
    "https://play.google.com/store/apps/details?id=com.medcity.overseas",
  ],

  hasOfferCatalog: {
    "@type": "OfferCatalog",

    name: "Study Abroad Services",

    itemListElement: [
      {
        "@type": "Offer",

        itemOffered: {
          "@type": "Service",

          name: "Study Abroad Counselling",

          serviceType:
            "Study Abroad Counselling",

          provider: {
            "@id":
              `${SITE_URL}/#organization`,
          },

          areaServed: {
            "@type": "Country",
            name: "India",
          },
        },
      },

      {
        "@type": "Offer",

        itemOffered: {
          "@type": "Service",

          name:
            "University Admissions Guidance",

          serviceType:
            "University Admissions Guidance",

          provider: {
            "@id":
              `${SITE_URL}/#organization`,
          },
        },
      },

      {
        "@type": "Offer",

        itemOffered: {
          "@type": "Service",

          name:
            "Student Visa Assistance",

          serviceType:
            "Student Visa Assistance",

          provider: {
            "@id":
              `${SITE_URL}/#organization`,
          },
        },
      },

      {
        "@type": "Offer",

        itemOffered: {
          "@type": "Service",

          name:
            "Scholarship Guidance",

          serviceType:
            "Study Abroad Scholarship Guidance",

          provider: {
            "@id":
              `${SITE_URL}/#organization`,
          },
        },
      },

      {
        "@type": "Offer",

        itemOffered: {
          "@type": "Service",

          name:
            "Ausbildung Guidance",

          serviceType:
            "Ausbildung Program Guidance",

          provider: {
            "@id":
              `${SITE_URL}/#organization`,
          },
        },
      },
    ],
  },
};

/* =========================================================
   WEBSITE SCHEMA
========================================================= */

const websiteJsonLd = {
  "@context": "https://schema.org",

  "@type": "WebSite",

  "@id": `${SITE_URL}/#website`,

  url: SITE_URL,

  name: SITE_NAME,

  alternateName: [
    "Medcity Overseas",
    LEGAL_NAME,
  ],

  publisher: {
    "@id": `${SITE_URL}/#organization`,
  },

  inLanguage: "en-IN",
};

/* =========================================================
   HOMEPAGE SCHEMA
========================================================= */

const webPageJsonLd = {
  "@context": "https://schema.org",

  "@type": "WebPage",

  "@id": `${SITE_URL}/#webpage`,

  dateModified: HOME_UPDATED,

  author: {
    "@id": `${SITE_URL}/#organization`,
  },

  breadcrumb: {
    "@id": `${SITE_URL}/#breadcrumb`,
  },

  url: SITE_URL,

  name: HOME_TITLE,

  description: HOME_DESCRIPTION,

  inLanguage: "en-IN",

  isPartOf: {
    "@id": `${SITE_URL}/#website`,
  },

  about: {
    "@id": `${SITE_URL}/#organization`,
  },

  publisher: {
    "@id": `${SITE_URL}/#organization`,
  },

  primaryImageOfPage: {
    "@type": "ImageObject",

    url: HOME_OG_IMAGE,

    width: 1200,

    height: 630,
  },
};

/* =========================================================
   JSON-LD SERIALIZER
========================================================= */

function serializeJsonLd(data) {
  return JSON.stringify(data).replace(
    /</g,
    "\\u003c"
  );
}

/* =========================================================
   HOMEPAGE
========================================================= */

export default async function Home() {
  // FAQs added to the home page in the SEO manager join its FAQPage.
  const homeFaqSchema = await withPageSeoFaqs(faqSchema);

  return (
    <>
      {/* ===================================================
          ORGANIZATION SCHEMA
      =================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            organizationJsonLd
          ),
        }}
      />

      {/* ===================================================
          WEBSITE SCHEMA
      =================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            websiteJsonLd
          ),
        }}
      />

      {/* ===================================================
          HOMEPAGE SCHEMA
      =================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            webPageJsonLd
          ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "@id": `${SITE_URL}/#breadcrumb`,
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: SITE_URL,
              },
            ],
          }),
        }}
      />

      {/* ===================================================
          FAQ SCHEMA
      =================================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            homeFaqSchema
          ),
        }}
      />

      {/* ===================================================
          HOMEPAGE CONTENT
      =================================================== */}

      <Carousel />

      <SearchSection />
      <QuickAnswer updated={HOME_UPDATED} className="mt-10">
        <p>
          {`Medcity Study Abroad (Medcity International Overseas Corporation) is a study abroad consultancy in Kerala with ${centers.length} branches across Kerala and in Mangalore. It helps students choose countries, universities and courses, and supports admissions, scholarships, student visas, Ausbildung and pre-departure preparation. German classes are available at `}
          <a href="https://medcityacademy.com/" target="_blank" rel="noopener" className="font-bold text-primary hover:underline">
            Medcity International Academy
          </a>
          .
        </p>
      </QuickAnswer>
      <DestinationScroll />

      <ServicesSection />

      

      <ProgramsSection />

      <VisaAchievers />

      <DestinationsSection />

      <DepartureStoriesSection />

      <UniversityPartners />

      <MobileApp />

      <GermanCoursesLayout />
      <GermanLanguageMarquee />

      <GuideLinks
        className="py-8 my-10"
        title="Germany, language and visa guides"
        links={[
          GUIDES.nursingAusbildung,
          GUIDES.nurses,
          GUIDES.after12th,
          {
            href: "/german-language-institute-kerala",
            label: "German language courses",
          },
          GUIDES.visa,
        ]}
      />
<NursesStories />
      <section
        aria-labelledby="parent-information-centre-title"
        className="mx-auto my-8 max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-sky-100 bg-gradient-to-r from-sky-50 via-white to-rose-50 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-secondary">
              For parents and families
            </p>
            <h2
              id="parent-information-centre-title"
              className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl"
            >
              Planning a study abroad journey together?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Explore practical guidance on student wellbeing, budgeting, and preparing for departure.
            </p>
          </div>
          <Link
            href="/parent-information-centre"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-secondary px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-darkPrimary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
          >
            Visit the Parent Information Centre
          </Link>
        </div>
      </section>

      <EssentialServices />

      <SASteps />

      <TestimonialSection />

      <PlacementAssistanceSection />

      <CounsellingSection />
        <MigrationCTA />
        <CoursesAtMedcity
          showLearningJourney={false}
          editorialLayout
        />

      <OurBranches />

      
    
      <FAQ />

      <OfficialSources
        className="py-14 my-10"
        title="Official visa information"
        links={STUDY_ABROAD_SOURCES}
      />
    </>
  );
}

// Search details edited in the admin apply on top of these.
export async function generateMetadata() {
  return applySeoOverrides(pageMetadata);
}
