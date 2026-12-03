import CoursesAtMedcity from "@/components/home/courses-at-medcity/CoursesAtMedcity";
import GuideLinks, { GUIDES } from "@/components/landing/GuideLinks";
import OfficialSources from "@/components/seo/OfficialSources";
import QuestionAnswer from "@/components/seo/QuestionAnswer";
import { applySeoOverrides, withPageSeoFaqs } from "@/lib/pageSeo";
import { faqPageNode, jsonLdString } from "@/lib/seoSchema";
import CoursesAtMedcityFAQ, {
  COURSE_FAQS,
} from "./CoursesAtMedcityFAQ";
import CoursesAtMedcityPartners from "./CoursesAtMedcityPartners";

const PAGE_PATH = "/courses-at-medcity";

const pageMetadata = {
  title: "Courses at Medcity International Academy",
  description:
    "Explore German A1-C2, IELTS, OET, PTE, NCLEX-RN, and Gulf nursing exam preparation courses at Medcity International Academy.",
  alternates: {
    canonical: PAGE_PATH,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [faqPageNode(PAGE_PATH, COURSE_FAQS, "courses-at-medcity-faq")],
};

const relatedGuides = [
  { href: "/popular-courses", label: "Explore popular study abroad courses" },
  GUIDES.nursingAusbildung,
  GUIDES.nurses,
  { href: "/contact-us", label: "Talk to our counsellors" },
];

const officialSources = [
  {
    label: "Goethe-Institut",
    href: "https://www.goethe.de/en/",
    note: "Official information about German language learning and examinations.",
  },
  {
    label: "IELTS",
    href: "https://ielts.org/take-a-test",
    note: "Check official IELTS test formats and candidate information.",
  },
  {
    label: "OET",
    href: "https://oet.com/",
    note: "Official test information for healthcare professionals.",
  },
  {
    label: "Pearson PTE",
    href: "https://www.pearsonpte.com/",
    note: "Check official PTE test information and requirements.",
  },
  {
    label: "NCLEX",
    href: "https://www.nclex.com/",
    note: "Official NCLEX exam, registration, and candidate information.",
  },
  {
    label: "Dubai Health Authority",
    href: "https://www.dha.gov.ae/",
    note: "Check current healthcare professional licensing guidance for Dubai.",
  },
  {
    label: "UAE Ministry of Health and Prevention",
    href: "https://mohap.gov.ae/en/",
    note: "Official UAE health services and professional licensing information.",
  },
  {
    label: "Department of Health - Abu Dhabi",
    href: "https://www.doh.gov.ae/en/",
    note: "Check current healthcare professional requirements for Abu Dhabi.",
  },
  {
    label: "Prometric",
    href: "https://www.prometric.com/",
    note: "Official information about exams delivered through Prometric.",
  },
];

export async function generateMetadata() {
  return applySeoOverrides(pageMetadata);
}

export default async function CoursesAtMedcityPage() {
  const faqStructuredData = await withPageSeoFaqs(structuredData);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(faqStructuredData),
        }}
      />

      <CoursesAtMedcity />
      <CoursesAtMedcityPartners />

      <QuestionAnswer
        eyebrow="Choosing an academy course"
        question="Which Medcity Academy course fits your goal?"
        answer="Start with the language level or exam you need. Medcity International Academy lists German A1-C2, IELTS, OET, PTE, NCLEX-RN, and Gulf nursing exam preparation. Compare the course with your current level, career plan, and the requirements of the exam or regulator you are preparing for."
        points={[
          {
            title: "Language learning and tests",
            text: "German A1-C2, IELTS, OET, and PTE preparation.",
          },
          {
            title: "Healthcare exams",
            text: "NCLEX-RN and Gulf nursing exam preparation.",
          },
          {
            title: "Check official requirements",
            text: "Exam eligibility and registration rules depend on the exam provider or regulator.",
          },
        ]}
      />

      <CoursesAtMedcityFAQ />

      <GuideLinks
        title="Related study guides"
        links={relatedGuides}
      />

      <OfficialSources
        title="Official exam and regulator information"
        intro="Exam formats, eligibility, and licensing rules can change. Check these official exam-provider and health-regulator websites for current requirements."
        links={officialSources}
        className="mb-12"
      />
    </>
  );
}
